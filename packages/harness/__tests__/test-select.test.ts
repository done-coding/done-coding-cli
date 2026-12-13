import fs from "node:fs";
import path from "node:path";
import { afterEach, describe, expect, it } from "vitest";
import { DEFAULT_DOMAINS_SOURCE } from "@/core/check";
import { listWorkingFiles } from "@/core/git-files";
import {
  dailyCommands,
  jsAdapter,
  pickAdapter,
  readSelectDomains,
  selectTests,
  SelectModeEnum,
  type LanguageAdapter,
  type SelectInput,
} from "@/core/test-select";
import { cleanup, makeRepo } from "./helpers";

const MODULES = `# MODULES

| 领域 | 状态 | paths | 验证命令 | 依赖 | public |
|---|---|---|---|---|---|
| \`web\` | active | \`web/src/\`、\`web/test/\` | \`pnpm vitest run web\` | \`core\` | |
| \`api\` | active | \`api/src/\`、\`api/test/\`、\`api/fixtures/\` | \`pnpm vitest run api\`；\`pnpm test:db\`（需连库） | \`core\` | |
| \`core\` | active | \`core/src/\`、\`core/test/\` | \`pnpm vitest run core\` | 无 | \`core/src/schema.ts\` |

| 共享骨架 | 管什么 | paths |
|---|---|---|
| \`shell\` | 装配 | \`app.ts\`、\`vitest.config.ts\` |
`;

/** 假适配器：依赖图由各用例直接给出，不依赖任何测试框架 */
const fake = (): LanguageAdapter => ({
  id: "fake",
  detect: () => true,
  isCode: (f) => /\.ts$/.test(f),
  globalPatterns: ["package.json", "vitest.config.*"],
  rootConfigPatterns: ["package.json"],
  findRoots: () => [{ dir: "" }],
  relatedTests: () => [],
  allTests: (ctx) => ctx.files.filter((f) => /\/test\/.*\.test\.ts$/.test(f)),
  command: (_c, root, { tests }) => ({
    command: `run ${(tests ?? ["ALL"]).join(" ")}`,
    cwd: root.dir,
    argv: ["run", ...(tests ?? [])],
  }),
});

const FILES: Record<string, string> = {
  "docs/governance/MODULES.md": MODULES,
  "package.json": "{}",
  "vitest.config.ts": "export default {}",
  "app.ts": "",
  "web/src/a.ts": "",
  "web/test/a.test.ts": "",
  "api/src/b.ts": "",
  "api/test/b.test.ts": "",
  "api/fixtures/data.json": "{}",
  "core/src/util.ts": "",
  "core/src/schema.ts": "",
  "core/test/c.test.ts": "",
  "tools/gen.sh": "",
  "README.md": "",
};

let repo = "";
afterEach(() => {
  if (repo) cleanup(repo);
  repo = "";
});

const plan = (
  changed: string[],
  over: Partial<SelectInput> = {},
  related: string[] = [],
) => {
  repo ||= makeRepo(FILES);
  const adapter = { ...fake(), relatedTests: () => related };
  return selectTests({
    projectRoot: repo,
    governanceRoot: path.join(repo, "docs/governance"),
    domainsSource: DEFAULT_DOMAINS_SOURCE,
    config: {},
    contractGlobs: [],
    adapter,
    changed,
    since: "HEAD",
    full: false,
    stats: false,
    repoFiles: listWorkingFiles(repo).files,
    ...over,
  });
};

describe("领域表读取", () => {
  it("读出路径、契约、验证命令、依赖，需连库的命令不算日常命令", () => {
    repo = makeRepo(FILES);
    const domains = readSelectDomains(
      path.join(repo, "docs/governance"),
      DEFAULT_DOMAINS_SOURCE,
    );
    const api = domains.find((d) => d.name === "api")!;
    expect(api.verify).toEqual(["pnpm vitest run api"]);
    expect(api.deps).toEqual(["core"]);
    expect(domains.find((d) => d.name === "core")!.contracts).toEqual([
      "core/src/schema.ts",
    ]);
    expect(domains.find((d) => d.name === "shell")!.skeleton).toBe(true);
  });

  it("dailyCommands：全角括号里的反引号是解释，不算命令", () => {
    expect(
      dailyCommands("`a`（`check` 只做静态校验）；`b`（需起服务）"),
    ).toEqual(["a"]);
  });
});

describe("selectTests", () => {
  it("没有改动、只改文档：不跑", () => {
    expect(plan([]).mode).toBe(SelectModeEnum.NONE);
    const p = plan(["README.md"]);
    expect(p.mode).toBe(SelectModeEnum.NONE);
    expect(p.reason).toBe("只改了文档");
  });

  it("改了全局文件或要求全量：全量", () => {
    expect(plan(["package.json"]).mode).toBe(SelectModeEnum.FULL);
    expect(plan(["vitest.config.ts"]).reason).toContain("全局文件");
    const p = plan(["web/src/a.ts"], { full: true });
    expect(p.mode).toBe(SelectModeEnum.FULL);
    expect(p.runs[0].tests).toBeNull();
  });

  it("改领域内代码：按依赖图选出的测试，并给出影响的领域", () => {
    const p = plan(["web/src/a.ts"], {}, ["web/test/a.test.ts"]);
    expect(p.mode).toBe(SelectModeEnum.SELECTED);
    expect(p.domains.map((d) => d.name)).toEqual(["web"]);
    expect(p.contract.touched).toBe(false);
    expect(p.runs[0].tests).toEqual(["web/test/a.test.ts"]);
  });

  it("依赖图里没有受影响的测试：不跑", () => {
    expect(plan(["web/src/a.ts"]).mode).toBe(SelectModeEnum.NONE);
  });

  it("碰到契约：扩大到依赖它的领域的全部测试，不含无关领域", () => {
    const p = plan(["core/src/schema.ts"], {}, ["core/test/c.test.ts"]);
    expect(p.contract.touched).toBe(true);
    expect(p.contract.dependents).toEqual(["api", "web"]);
    expect(p.runs[0].tests).toEqual([
      "api/test/b.test.ts",
      "core/test/c.test.ts",
      "web/test/a.test.ts",
    ]);
  });

  it("改契约所在领域的非契约文件：不扩大", () => {
    const p = plan(["core/src/util.ts"], {}, ["core/test/c.test.ts"]);
    expect(p.contract.touched).toBe(false);
    expect(p.runs[0].tests).toEqual(["core/test/c.test.ts"]);
  });

  it("契约也可由配置或命令行声明", () => {
    const viaConfig = plan(["core/src/util.ts"], {
      config: { contracts: ["core/src/util.ts"] },
    });
    expect(viaConfig.contract.dependents).toEqual(["api", "web"]);
    const viaCli = plan(["core/src/util.ts"], {
      contractGlobs: ["core/src/*.ts"],
    });
    expect(viaCli.contract.touched).toBe(true);
  });

  it("契约文件不属于任何领域：无法定使用方，全量", () => {
    const p = plan(["tools/x.ts"], { contractGlobs: ["tools/**"] });
    expect(p.mode).toBe(SelectModeEnum.FULL);
  });

  it("领域内的非代码文件（夹具）：该领域全部测试", () => {
    const p = plan(["api/fixtures/data.json"]);
    expect(p.runs[0].tests).toEqual(["api/test/b.test.ts"]);
  });

  it("不属于任何领域的非代码文件：保守全量；ignore 可声明无关", () => {
    expect(plan(["tools/gen.sh"]).mode).toBe(SelectModeEnum.FULL);
    const p = plan(["tools/gen.sh"], { config: { ignore: ["tools/**"] } });
    expect(p.mode).toBe(SelectModeEnum.NONE);
  });

  it("无主代码文件：只按依赖图选并给出提示", () => {
    const p = plan(["tools/x.ts"], {}, ["web/test/a.test.ts"]);
    expect(p.unowned).toEqual(["tools/x.ts"]);
    expect(p.warnings.join()).toContain("不属于任何领域");
    expect(p.runs[0].tests).toEqual(["web/test/a.test.ts"]);
  });

  it("没有领域表：只靠依赖图，给出提示", () => {
    const p = plan(["web/src/a.ts"], { governanceRoot: undefined }, [
      "web/test/a.test.ts",
    ]);
    expect(p.warnings.join()).toContain("没读到领域表");
    expect(p.runs[0].tests).toEqual(["web/test/a.test.ts"]);
  });

  it("框架版本不能列出受影响的测试：给出「相关测试」命令并提示", () => {
    repo ||= makeRepo(FILES);
    const adapter: LanguageAdapter = {
      ...fake(),
      relatedTests: () => undefined,
      command: (_c, root, { relatedFiles }) => ({
        command: relatedFiles ? `related ${relatedFiles.join(" ")}` : "run",
        cwd: root.dir,
        argv: [],
      }),
    };
    const p = plan(["web/src/a.ts"], { adapter });
    expect(p.mode).toBe(SelectModeEnum.SELECTED);
    expect(p.runs).toHaveLength(1);
    expect(p.runs[0].related).toBe(true);
    expect(p.runs[0].command).toBe("related web/src/a.ts");
    expect(p.warnings.join()).toContain("不能列出");
  });

  it("stats：给出选出数与全部测试数", () => {
    const p = plan(["web/src/a.ts"], { stats: true }, ["web/test/a.test.ts"]);
    expect(p.counts).toEqual({ selected: 1, total: 3 });
  });
});

describe("TS/JS 适配器", () => {
  it("按 vitest 配置探测，生成显式文件的执行命令", () => {
    repo = makeRepo({
      "vitest.config.ts": "export default {}",
      "pnpm-lock.yaml": "",
      "a.test.ts": "",
    });
    const ctx = {
      projectRoot: repo,
      files: listWorkingFiles(repo).files,
      runnerArgs: ["--maxWorkers=1"],
    };
    expect(pickAdapter(ctx)?.id).toBe("js");
    expect(pickAdapter(ctx, "python")).toBeUndefined();
    const [root] = jsAdapter.findRoots(ctx);
    expect(jsAdapter.command(ctx, root, { tests: ["a.test.ts"] }).command).toBe(
      "pnpm exec vitest run --maxWorkers=1 a.test.ts",
    );
  });

  it.runIf(process.platform !== "win32")(
    "vitest 2.1 以前（含 2.0.x）不用 list --filesOnly，2.1 起用",
    () => {
      // 假 vitest：--version 报版本，list --filesOnly 列出 a.test.ts
      const fakeBin = (version: string) =>
        `#!/bin/sh\nif [ "$1" = "--version" ]; then echo "vitest/${version}"; exit 0; fi\n` +
        `if [ "$1" = "list" ] && [ "$2" = "--filesOnly" ]; then echo "a.test.ts"; exit 0; fi\nexit 9\n`;
      for (const [version, listed] of [
        ["2.0.5", undefined],
        ["2.1.0", ["a.test.ts"]],
        ["3.2.4", ["a.test.ts"]],
      ] as const) {
        repo = makeRepo({ "vitest.config.ts": "", "a.test.ts": "" });
        const bin = path.join(repo, "node_modules", ".bin", "vitest");
        fs.mkdirSync(path.dirname(bin), { recursive: true });
        fs.writeFileSync(bin, fakeBin(version), { mode: 0o755 });
        const ctx = {
          projectRoot: repo,
          files: ["vitest.config.ts", "a.test.ts"],
          runnerArgs: [],
        };
        const [root] = jsAdapter.findRoots(ctx);
        expect(jsAdapter.relatedTests(ctx, root, "HEAD"), version).toEqual(
          listed,
        );
        cleanup(repo);
        repo = "";
      }
    },
  );
});
