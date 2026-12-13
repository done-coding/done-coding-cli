import { execFileSync, spawnSync } from "node:child_process";
import {
  outputConsole,
  safeCwd,
  type CliHandlerArgv,
  type SubCliInfo,
  type YargsOptionsRecord,
} from "@done-coding/cli-utils";
import { DEFAULT_DOMAINS_SOURCE } from "@/core/check";
import { readConfig, resolveGovernance } from "@/core/config";
import { assertGitRoot, listWorkingFiles } from "@/core/git-files";
import {
  pickAdapter,
  selectTests,
  SelectModeEnum,
  type SelectPlan,
} from "@/core/test-select";
import { SubcommandEnum, type TestsOptions } from "@/types";
import { dirOption } from "./lists";

const getOptions = (): YargsOptionsRecord<TestsOptions> => ({
  ...dirOption,
  staged: {
    type: "boolean",
    describe: "以暂存区的改动为准（放进 pre-commit）",
    default: false,
  },
  base: {
    type: "string",
    describe: "与此提交比较：改动 = 该提交到当前工作区（如 origin/master）",
  },
  full: {
    type: "boolean",
    describe: "全量（合并、节点流水线用），忽略改动",
    default: false,
  },
  run: {
    type: "boolean",
    describe: "选好后直接执行测试命令，退出码随测试",
    default: false,
  },
  contract: {
    type: "string",
    array: true,
    describe: "额外的契约文件模式（可多次），领域表 public 列与配置之外再补充",
  },
  ignore: {
    type: "string",
    array: true,
    describe:
      "额外声明不影响任何测试的文件模式（可多次），与配置 tests.ignore 合并",
  },
  stats: {
    type: "boolean",
    describe: "同时给出选出数 / 全部测试数（多一轮列举）",
    default: false,
  },
  json: { type: "boolean", describe: "输出 JSON", default: false },
});

const git = (cwd: string, args: string[]): string =>
  execFileSync("git", args, {
    cwd,
    encoding: "utf-8",
    maxBuffer: 256 * 1024 * 1024,
  });

const nulList = (out: string): string[] => out.split("\0").filter(Boolean);

/** 本次改动的文件与比较基准 */
const readChanges = (
  cwd: string,
  argv: TestsOptions,
): { files: string[]; since: string } => {
  if (argv.staged) {
    return {
      since: "HEAD",
      files: nulList(
        git(cwd, ["diff", "--cached", "--name-only", "--no-renames", "-z"]),
      ),
    };
  }
  const since = argv.base ?? "HEAD";
  const tracked = nulList(
    git(cwd, ["diff", "--name-only", "--no-renames", "-z", since]),
  );
  const untracked = nulList(
    git(cwd, ["ls-files", "--others", "--exclude-standard", "-z"]),
  );
  return { since, files: [...new Set([...tracked, ...untracked])].sort() };
};

const MODE_LABEL: Record<SelectModeEnum, string> = {
  [SelectModeEnum.NONE]: "不跑测试",
  [SelectModeEnum.SELECTED]: "按改动选测试",
  [SelectModeEnum.FULL]: "全量",
};

const print = (plan: SelectPlan): void => {
  const out = (line = "") => process.stdout.write(`${line}\n`);
  out(
    `改动 ${plan.files.length} 个文件 → ${MODE_LABEL[plan.mode]}：${plan.reason}`,
  );
  if (plan.domains.length) {
    out(`影响的领域：${plan.domains.map((d) => d.name).join("、")}`);
  }
  out(
    plan.contract.touched
      ? `契约：碰到（${plan.contract.files.join("、")}）；使用方：${plan.contract.dependents.join("、") || "无"}`
      : "契约：未碰到",
  );
  if (plan.counts)
    out(`选出 ${plan.counts.selected} / 全部 ${plan.counts.total} 个测试文件`);
  for (const run of plan.runs)
    out(`测试命令：${run.command}${run.root ? `  （在 ${run.root}）` : ""}`);
  plan.warnings.forEach((w) => outputConsole.warn(`⚠️ ${w}`));
};

/** 按改动选测试；`--run` 时直接执行。返回退出码 */
export const handler = async (argv: CliHandlerArgv<TestsOptions>) => {
  const cwd = safeCwd();
  assertGitRoot(cwd);
  const config = readConfig(cwd);
  let governanceRoot: string | undefined;
  let domainsSource = DEFAULT_DOMAINS_SOURCE;
  try {
    const gov = resolveGovernance(cwd, argv.dir);
    governanceRoot = gov.root;
    domainsSource = gov.domains;
  } catch (e) {
    if (argv.dir) throw e; // 显式指定的目录不存在要报错；缺省没有治理目录就只靠测试框架
  }
  const repoFiles = listWorkingFiles(cwd).files;
  const ctxProbe = {
    projectRoot: cwd,
    files: repoFiles,
    runnerArgs: config.tests?.runnerArgs ?? [],
  };
  const adapter = pickAdapter(ctxProbe, config.tests?.language);
  if (!adapter) {
    outputConsole.error(
      "❌ 没有适配这个仓的语言（目前只支持 TS / JS + vitest）",
    );
    return 2;
  }
  const { files, since } = argv.full
    ? { files: [], since: "HEAD" }
    : readChanges(cwd, argv);
  const plan = selectTests({
    projectRoot: cwd,
    governanceRoot,
    domainsSource,
    config: {
      ...config.tests,
      ignore: [
        ...(config.tests?.ignore ?? []),
        ...(argv.ignore ?? []).map(String),
      ],
    },
    contractGlobs: (argv.contract ?? []).map(String),
    adapter,
    changed: files,
    since,
    full: Boolean(argv.full),
    stats: Boolean(argv.stats),
    repoFiles,
  });
  if (argv.json) {
    process.stdout.write(
      `${JSON.stringify({ ...plan, runs: plan.runs.map((r) => ({ root: r.root, tests: r.tests, related: r.related, command: r.command })) }, null, 2)}\n`,
    );
  } else print(plan);
  if (!argv.run) return 0;
  for (const run of plan.runs) {
    const [bin, ...args] = run.argv;
    const result = spawnSync(bin, args, { cwd: run.cwd, stdio: "inherit" });
    if (result.error) {
      outputConsole.error(
        `❌ 无法执行 ${run.command}（${run.root || "."}）：${result.error.message}；先安装依赖`,
      );
      return 1;
    }
    if (result.status !== 0) return result.status ?? 1;
  }
  return 0;
};

export const commandCliInfo: SubCliInfo = {
  command: SubcommandEnum.TESTS,
  describe:
    "测试按改动触发：给出改动影响的领域、是否碰到契约、该跑的测试命令；--staged --run 可放进 pre-commit，--full 用于合并与节点",
  options: getOptions(),
  handler: (async (argv: CliHandlerArgv<TestsOptions>) => {
    process.exitCode = await handler(argv);
  }) as SubCliInfo["handler"],
};
