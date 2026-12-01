import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { afterEach, describe, expect, it, vi } from "vitest";
import { getConfigPath } from "@/core/config";
import { writeLists } from "@/core/lists";
import {
  checkStateDoc,
  listStateDocs,
  readBatchIds,
  resolveStateDocs,
  runStateDocs,
} from "@/core/state-docs";
import { handler as check } from "@/handlers/check";
import { cleanup } from "./helpers";

/** check 不带参数时的 argv */
const NO_ARGS: Parameters<typeof check>[0] = { _: [], $0: "dc-harness" };

/** 四项全开（版本号一项缺省关，这里显式打开） */
const ALL_ON = resolveStateDocs({ versions: true });
const IDS = new Set(["k3x9q2", "ab12cd"]);
/** 只返回各条违规的规则名 */
const rules = (text: string, config = ALL_ON, ids = IDS) =>
  checkStateDoc({ file: "X.md", text, config, batchIds: ids }).map(
    (e) => /\[(.+?)\]/.exec(e)![1],
  );

let dirs: string[] = [];
afterEach(() => {
  vi.restoreAllMocks();
  cleanup(...dirs);
  dirs = [];
});

describe("checkStateDoc：四条规则各自命中与放行", () => {
  it("单行长度：超过上限报，等于上限放行；按字符（码点）计", () => {
    expect(rules("中".repeat(241))).toEqual(["单行长度"]);
    expect(rules("中".repeat(240))).toEqual([]);
    expect(rules("😀".repeat(240))).toEqual([]);
    const [error] = checkStateDoc({
      file: "a/SNAPSHOT.md",
      text: `x\n${"y".repeat(300)}`,
      config: ALL_ON,
      batchIds: IDS,
    });
    expect(error).toBe(
      "现状文档：a/SNAPSHOT.md:2 [单行长度] 一行 300 字，超过 240；拆成短句，一行只说一件事（表格与代码块不计）",
    );
  });

  it("版本号：一行两个及以上不同的三段式版本号才报", () => {
    expect(rules("当前 0.5.0，上一版 0.4.2")).toEqual(["版本号"]);
    expect(rules("依赖 vite 5.0.10 与 vitest v1.6.1")).toEqual(["版本号"]);
    expect(rules("当前 0.5.0")).toEqual([]);
    expect(rules("0.5.0 起与 0.5.0 一致")).toEqual([]);
    // 两段式、四段式（如地址）不算
    expect(rules("node 18.19 与 127.0.0.1")).toEqual([]);
  });

  it("批次号：只认本治理目录的批次号，整词匹配", () => {
    expect(rules("由 k3x9q2 引入")).toEqual(["批次号"]);
    expect(rules("见 archive/ab12cd-foo")).toEqual(["批次号"]);
    expect(rules("x9q2k3 不是本目录的批次")).toEqual([]);
    expect(rules("xk3x9q2y 不是整词")).toEqual([]);
    expect(rules("由 k3x9q2 引入", ALL_ON, new Set())).toEqual([]);
  });

  it("十六进制串：7 位以上且含数字与字母，或省略中段写法", () => {
    expect(rules("交付于 6eff7f1")).toEqual(["十六进制串"]);
    expect(rules("sha256 为 9f86d081884c7d659a2feaa0c55ad015")).toEqual([
      "十六进制串",
    ]);
    expect(rules("校验和 3fa9c2…e1")).toEqual(["十六进制串"]);
    expect(rules("计数 1234567、单词 deadbeef、facade")).toEqual([]);
    expect(rules("颜色 #abc123")).toEqual([]);
  });

  it("讲变化的句子不误报", () => {
    expect(rules("未完成的排在前面，各自保持原来的先后")).toEqual([]);
    expect(rules("读取时两种格式都认，写入一律写成新格式")).toEqual([]);
  });

  it("表格行不计长度、代码块整块不查；其余规则照查表格", () => {
    const longCell = "x".repeat(300);
    const table = `| a | b |\n| --- | :-: |\n| ${longCell} | 1 |\n| y | 2 |\n\n${"z".repeat(241)}`;
    expect(
      checkStateDoc({
        file: "X.md",
        text: table,
        config: ALL_ON,
        batchIds: IDS,
      }).map((e) => e.split(" ")[0]),
    ).toEqual(["现状文档：X.md:6"]);
    expect(
      rules("| 版本 | 说明 |\n| --- | --- |\n| 0.5.0 | 由 k3x9q2 引入 |"),
    ).toEqual(["批次号"]);
    const code = [
      "```bash",
      `echo ${"x".repeat(300)} 0.1.0 0.2.0 6eff7f1 k3x9q2`,
      "~~~",
      "```",
      "~~~~",
      "```",
      "~~~~",
      "after",
    ].join("\n");
    expect(rules(code)).toEqual([]);
    // 竖线但没有分隔行的不算表格
    expect(rules(`a | b ${"x".repeat(240)}`)).toEqual(["单行长度"]);
  });

  it("行内代码照查；嵌在列表里的代码块、缩进代码块不查；行内注释关不掉检查", () => {
    expect(rules("- 交付于 `6eff7f1`")).toEqual(["十六进制串"]);
    expect(
      rules(["- 列表项", "", "  ```", "  6eff7f1 k3x9q2", "  ```"].join("\n")),
    ).toEqual([]);
    expect(rules(["段落", "", "    6eff7f1 k3x9q2"].join("\n"))).toEqual([]);
    expect(rules("<!-- markdownlint-disable -->\n交付于 6eff7f1")).toEqual([
      "十六进制串",
    ]);
    // 文件开头的 front matter 也查
    expect(rules("---\nsha: 6eff7f1\n---\n# 标题")).toEqual(["十六进制串"]);
  });
});

describe("配置：逐项开关或调上限", () => {
  it("缺省：单行长度、批次号、十六进制串开，版本号关；可逐项开关、调上限", () => {
    const text = `${"x".repeat(250)} 0.1.0 0.2.0 6eff7f1 k3x9q2`;
    const byDefault = resolveStateDocs();
    expect(byDefault).toEqual({
      lineLength: 240,
      versions: false,
      batchIds: true,
      hashes: true,
      block: [],
    });
    expect(rules(text, byDefault)).toEqual([
      "单行长度",
      "批次号",
      "十六进制串",
    ]);
    // 并列写出几个依赖的版本范围，缺省不报
    expect(
      rules("peer：vue ^3.4.0、vue-router ^4.3.0、pinia ^2.1.0", byDefault),
    ).toEqual([]);
    expect(rules(text, resolveStateDocs({ versions: true }))).toEqual([
      "单行长度",
      "版本号",
      "批次号",
      "十六进制串",
    ]);
    expect(
      rules(
        text,
        resolveStateDocs({
          lineLength: false,
          versions: false,
          batchIds: false,
          hashes: false,
        }),
      ),
    ).toEqual([]);
    expect(rules(text, resolveStateDocs({ lineLength: 400 }))).toEqual([
      "批次号",
      "十六进制串",
    ]);
    expect(rules(text, resolveStateDocs({ hashes: false }))).toEqual([
      "单行长度",
      "批次号",
    ]);
    expect(rules(text, resolveStateDocs({ batchIds: false }))).toEqual([
      "单行长度",
      "十六进制串",
    ]);
  });

  it("非法配置即报错", () => {
    expect(() => resolveStateDocs({ lineLength: 0 })).toThrow("正整数或 false");
    expect(() => resolveStateDocs({ versions: "no" })).toThrow("布尔值");
    expect(() => resolveStateDocs({ maxLine: 10 })).toThrow("未知字段");
    expect(() => resolveStateDocs([])).toThrow("须为对象");
    expect(() => resolveStateDocs({ block: ["hash"] })).toThrow(
      "stateDocs.block 须为数组",
    );
    expect(() => resolveStateDocs({ block: ["versions"] })).toThrow("未开启");
    expect(
      resolveStateDocs({ versions: true, block: ["versions", "versions"] })
        .block,
    ).toEqual(["versions"]);
  });
});

/** 临时 git 仓 + 合规治理目录 */
const setupRepo = (files: Record<string, string>): string => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "harness-state-docs-"));
  dirs.push(root);
  const all: Record<string, string> = {
    "docs/governance/MODULES.md": "| `alpha` | x |\n",
    "docs/governance/archive/k3x9q2-first/PROGRESS.md":
      '---\nid: k3x9q2\ntitle: t\nmodules: [alpha]\ncreated: 2026-01-01\nsource: s\nafter: ""\n---\n',
    ...files,
  };
  for (const [rel, text] of Object.entries(all)) {
    fs.mkdirSync(path.dirname(path.join(root, rel)), { recursive: true });
    fs.writeFileSync(path.join(root, rel), text);
  }
  for (const dir of ["backlog", "dropped", "schedule"]) {
    fs.mkdirSync(path.join(root, "docs/governance", dir), { recursive: true });
  }
  writeLists(path.join(root, "docs/governance"));
  execFileSync("git", ["init", "-q"], { cwd: root });
  execFileSync("git", ["add", "-A"], { cwd: root });
  return root;
};

describe("runStateDocs 与 dc-harness check", () => {
  it("只查仓根 README 与 modules/<领域>/SNAPSHOT.md；批次号取自 schedule / archive", () => {
    const root = setupRepo({
      "README.md": "# 产品\n\n当前 1.0.0\n",
      "docs/governance/modules/alpha/SNAPSHOT.md": "- 由 k3x9q2 引入\n",
      "docs/governance/modules/alpha/README.md": "- 由 k3x9q2 引入\n",
      "docs/governance/SNAPSHOT.md": "- 由 k3x9q2 引入\n",
      "packages/a/README.md": "0.1.0 0.2.0\n",
    });
    const gov = path.join(root, "docs/governance");
    expect(listStateDocs(root, gov)).toEqual([
      "README.md",
      "docs/governance/modules/alpha/SNAPSHOT.md",
    ]);
    expect(readBatchIds(gov)).toEqual(new Set(["k3x9q2"]));
    expect(
      runStateDocs({ projectRoot: root, governanceRoot: gov, config: ALL_ON }),
    ).toEqual([
      "现状文档：docs/governance/modules/alpha/SNAPSHOT.md:1 [批次号] 出现批次号 k3x9q2；现状文档不写批次号，经过记在批次进度单",
    ]);
  });

  /** 截获 check 的输出 */
  const captureOutput = async () => {
    const out = { errors: [] as string[], warns: [] as string[] };
    const { outputConsole } = await import("@done-coding/cli-utils");
    vi.spyOn(outputConsole, "error").mockImplementation((m: unknown) => {
      out.errors.push(String(m));
    });
    vi.spyOn(outputConsole, "warn").mockImplementation((m: unknown) => {
      out.warns.push(String(m));
    });
    vi.spyOn(outputConsole, "success").mockImplementation(() => {});
    return out;
  };
  const HASH_LINE =
    "现状文档：README.md:3 [十六进制串] 出现校验和或提交号样的串 6eff7f1；校验和、提交号记在批次进度单，现状文档不写";

  it("check 缺省：有不合格内容只打印提示，退出码 0", async () => {
    const root = setupRepo({ "README.md": "# 产品\n\n交付于 6eff7f1\n" });
    vi.spyOn(process, "cwd").mockReturnValue(root);
    const out = await captureOutput();
    expect(await check(NO_ARGS)).toBe(0);
    expect(out.errors).toEqual([]);
    expect(out.warns).toContain(`⚠️ ${HASH_LINE}`);
    expect(out.warns).toContain(
      "⚠️ 现状文档闸：1 处提示，不影响退出码（配置 stateDocs.block 可逐项改为拦截）",
    );
  });

  it("check：配置成拦截后退出码 1；关掉该项后通过，各项均关时提示已关闭", async () => {
    const root = setupRepo({
      "README.md": `# 产品\n\n交付于 6eff7f1\n\n${"长".repeat(241)}\n`,
    });
    vi.spyOn(process, "cwd").mockReturnValue(root);
    const out = await captureOutput();
    const config = getConfigPath(root);
    fs.mkdirSync(path.dirname(config), { recursive: true });
    fs.writeFileSync(
      config,
      JSON.stringify({ stateDocs: { block: ["hashes"] } }),
    );
    expect(await check(NO_ARGS)).toBe(1);
    expect(out.errors).toContain(`❌ ${HASH_LINE}`);
    expect(out.errors.at(-1)).toContain("现状文档闸（1）");
    // 没设为拦截的单行长度仍只提示
    expect(out.warns.some((w) => w.includes("[单行长度]"))).toBe(true);

    fs.writeFileSync(
      config,
      JSON.stringify({ stateDocs: { hashes: false, block: ["lineLength"] } }),
    );
    out.errors.length = 0;
    expect(await check(NO_ARGS)).toBe(1);
    expect(out.errors[0]).toContain("[单行长度]");

    fs.writeFileSync(config, JSON.stringify({ stateDocs: { hashes: false } }));
    expect(await check(NO_ARGS)).toBe(0);

    fs.writeFileSync(
      config,
      JSON.stringify({
        stateDocs: {
          lineLength: false,
          batchIds: false,
          hashes: false,
        },
      }),
    );
    expect(await check(NO_ARGS)).toBe(0);
    expect(out.warns).toContain(
      "⚠️ 现状文档闸已关闭：配置 stateDocs 各项均为关闭",
    );
  });
});
