import path from "node:path";
import { createMatcher } from "../glob";
import type { DomainsSource } from "../check";
import type { AdapterContext, LanguageAdapter, TestRoot } from "./adapter";
import { createOwnerOf, readSelectDomains, type SelectDomain } from "./domains";

/** 配置 `tests`（`.done-coding/harness/governance/config.json`） */
export interface TestsConfig {
  /** 指定语言适配器，缺省探测 */
  language?: string;
  /** 契约文件模式（领域表 `public` 列之外再补充的） */
  contracts?: string[];
  /** 额外的「改了就跑全量」文件模式（仓根相对） */
  global?: string[];
  /** 改了不影响任何测试的文件模式（如生成物、工具配置），不触发全量 */
  ignore?: string[];
  /** 测试命令的额外参数，如 `["--maxWorkers=1"]` */
  runnerArgs?: string[];
}

export enum SelectModeEnum {
  /** 没有要跑的测试 */
  NONE = "none",
  /** 按改动选出的测试 */
  SELECTED = "selected",
  /** 全量 */
  FULL = "full",
}

export interface SelectRun {
  /** 测试根（仓根相对，`""` 为仓根） */
  root: string;
  /** 为 null 即该测试根全量，或由框架在执行时按 `related` 选 */
  tests: string[] | null;
  /** 为 true = 框架版本不能列出受影响的测试，命令是「跑与改动文件相关的测试」 */
  related?: boolean;
  /** 整条命令，给人看 */
  command: string;
  cwd: string;
  argv: string[];
}

export interface SelectPlan {
  mode: SelectModeEnum;
  /** 为什么是这个模式 */
  reason: string;
  /** 本次改动文件 */
  files: string[];
  /** 影响到的领域（含共享骨架）及其改动文件 */
  domains: {
    name: string;
    skeleton: boolean;
    files: string[];
    verify: string[];
  }[];
  /** 无主的改动文件 */
  unowned: string[];
  contract: {
    /** 是否碰到契约 */
    touched: boolean;
    files: string[];
    /** 被扩大到的使用方领域 */
    dependents: string[];
  };
  runs: SelectRun[];
  /** 选出的测试数 / 全部测试数（`stats` 时才算） */
  counts?: { selected: number; total: number };
  warnings: string[];
}

export interface SelectInput {
  projectRoot: string;
  /** 治理目录绝对路径；不存在时传 undefined（只靠测试框架选） */
  governanceRoot?: string;
  domainsSource: DomainsSource;
  config: TestsConfig;
  /** 命令行补充的契约模式 */
  contractGlobs: string[];
  adapter: LanguageAdapter;
  /** 本次改动文件（仓根相对） */
  changed: string[];
  /** 比较基准（git 提交） */
  since: string;
  full: boolean;
  /** 同时算全部测试数（多一轮列举） */
  stats: boolean;
  /** 仓内文件清单（跟踪 + 未跟踪） */
  repoFiles: string[];
}

const DOC_FILE = /\.(md|mdx|txt)$/i;
const DOC_NAME = /(^|\/)(LICENSE|CHANGELOG)[^/]*$/;

/** 文档类文件：改了不影响测试 */
const isDoc = (file: string): boolean =>
  DOC_FILE.test(file) || DOC_NAME.test(file);

const nearestRoot = (roots: TestRoot[], file: string): TestRoot | undefined =>
  roots
    .filter(
      (r) => r.dir === "" || file === r.dir || file.startsWith(`${r.dir}/`),
    )
    .sort((a, b) => b.dir.length - a.dir.length)[0];

/** 选择过程中各步骤共用的上下文 */
interface State {
  input: SelectInput;
  ctx: AdapterContext;
  roots: TestRoot[];
  domains: SelectDomain[];
  ownerOf: (file: string) => SelectDomain | undefined;
  changed: string[];
  plan: SelectPlan;
  allIn: (root: TestRoot) => string[];
}

/** 步骤要求直接给全量时返回 */
interface FullRequest {
  full: string;
}

const isFullRequest = (x: unknown): x is FullRequest =>
  typeof x === "object" && x !== null && "full" in x;

const toFull = (st: State, reason: string): SelectPlan => {
  const { plan, roots, input, ctx } = st;
  plan.mode = SelectModeEnum.FULL;
  plan.reason = reason;
  plan.runs = roots.map((root) => ({
    root: root.dir,
    tests: null,
    ...input.adapter.command(ctx, root, { tests: null }),
  }));
  if (input.stats) {
    const n = roots.reduce((s, r) => s + st.allIn(r).length, 0);
    plan.counts = { selected: n, total: n };
  }
  return plan;
};

/** 改动的分类结果 */
interface Classified {
  /** 领域内的非代码文件所属领域：扩大到该领域全部测试 */
  domainWide: Set<string>;
  /** 子目录里的包清单 / 配置所在测试根：该测试根全量 */
  rootWide: Map<string, TestRoot>;
}

/** 逐个改动文件归属、分类；遇到须全量的文件即返回 FullRequest */
const classify = (st: State): Classified | FullRequest => {
  const { input, roots, plan, ownerOf } = st;
  const { adapter, config } = input;
  const byDomain = new Map<string, SelectDomain & { files: string[] }>();
  const out: Classified = { domainWide: new Set(), rootWide: new Map() };
  const globalMatch = createMatcher([
    ...adapter.globalPatterns,
    ...(config.global ?? []),
  ]);
  const rootConfigMatch = createMatcher(adapter.rootConfigPatterns);
  for (const file of st.changed) {
    if (globalMatch(file)) return { full: `改了全局文件 ${file}` };
    const owner = ownerOf(file);
    if (owner) {
      const entry = byDomain.get(owner.name) ?? { ...owner, files: [] };
      entry.files.push(file);
      byDomain.set(owner.name, entry);
    }
    if (isDoc(file)) continue;
    if (adapter.isCode(file)) {
      if (!owner) plan.unowned.push(file);
      continue;
    }
    const root = nearestRoot(roots, file);
    if (root && rootConfigMatch(path.posix.basename(file))) {
      out.rootWide.set(root.dir, root);
    } else if (owner) out.domainWide.add(owner.name);
    else
      return {
        full: `改了不属于任何领域的非代码文件 ${file}（可能被测试运行时读取）`,
      };
  }
  plan.domains = [...byDomain.values()].map((d) => ({
    name: d.name,
    skeleton: d.skeleton,
    files: d.files,
    verify: d.verify,
  }));
  if (plan.unowned.length)
    plan.warnings.push(
      `有 ${plan.unowned.length} 个代码文件不属于任何领域，只按依赖图选`,
    );
  return out;
};

/** 认出契约文件，返回要扩大到的使用方领域；契约文件无主时返回 FullRequest */
const findDependents = (st: State): Set<string> | FullRequest => {
  const { input, domains, ownerOf, plan } = st;
  const viaTable = new Map(
    domains.map((d) => [d.name, createMatcher(d.contracts)]),
  );
  const extra = createMatcher([
    ...(input.config.contracts ?? []),
    ...input.contractGlobs,
  ]);
  const dependents = new Set<string>();
  for (const file of st.changed) {
    if (isDoc(file)) continue;
    const owner = ownerOf(file);
    const declared = (owner && viaTable.get(owner.name)?.(file)) || extra(file);
    if (!declared) continue;
    plan.contract.touched = true;
    plan.contract.files.push(file);
    if (!owner)
      return { full: `契约文件 ${file} 不属于任何领域，无法定使用方` };
    for (const d of domains)
      if (!d.skeleton && d.name !== owner.name && d.deps.includes(owner.name))
        dependents.add(d.name);
  }
  plan.contract.dependents = [...dependents].sort();
  return dependents;
};

/** 汇总要跑的测试，生成各测试根的命令 */
const pickTests = (
  st: State,
  { domainWide, rootWide }: Classified,
  dependents: Set<string>,
): { selected: number; relatedRoots: TestRoot[] } => {
  const { input, ctx, roots, plan, domains, allIn } = st;
  const { adapter } = input;
  const picked = new Map<string, Set<string>>();
  const add = (root: TestRoot, tests: string[]) => {
    const set = picked.get(root.dir) ?? new Set<string>();
    tests.forEach((t) => set.add(t));
    picked.set(root.dir, set);
  };
  // 非文档的改动都可能被测试 import（含 json 等），交给框架的依赖图判断
  const relatedFiles = st.changed.filter((f) => !isDoc(f));
  const relatedRoots: TestRoot[] = [];
  if (relatedFiles.length) {
    for (const root of roots) {
      const tests = adapter.relatedTests(ctx, root, input.since);
      if (tests) add(root, tests);
      else relatedRoots.push(root);
    }
  }
  for (const root of rootWide.values()) add(root, allIn(root));
  const whole = new Set([...domainWide, ...dependents]);
  if (whole.size) {
    const matchers = domains
      .filter((d) => whole.has(d.name))
      .map((d) => createMatcher(d.paths));
    for (const root of roots)
      add(
        root,
        allIn(root).filter((t) => matchers.some((m) => m(t))),
      );
  }
  plan.runs = roots
    .filter((r) => picked.get(r.dir)?.size)
    .map((root) => {
      const tests = [...picked.get(root.dir)!].sort();
      return {
        root: root.dir,
        tests,
        ...adapter.command(ctx, root, { tests }),
      };
    });
  const selected = plan.runs.reduce((s, r) => s + (r.tests?.length ?? 0), 0);
  for (const root of relatedRoots) {
    plan.runs.push({
      root: root.dir,
      tests: null,
      related: true,
      ...adapter.command(ctx, root, { tests: null, relatedFiles }),
    });
  }
  return { selected, relatedRoots };
};

/** 写 reason、模式与选出数 */
const summarize = (
  st: State,
  { domainWide, rootWide }: Classified,
  picked: { selected: number; relatedRoots: TestRoot[] },
): void => {
  const { plan, roots, input, allIn } = st;
  const { selected, relatedRoots } = picked;
  if (relatedRoots.length)
    plan.warnings.push(
      "测试框架版本不能列出受影响的测试：相关测试在执行时由框架选，选出数未知（升级 vitest 到 2.1 以上可列出）",
    );
  else if (input.stats)
    plan.counts = {
      selected,
      total: roots.reduce((s, r) => s + allIn(r).length, 0),
    };
  const parts = [
    relatedRoots.length
      ? `显式选出 ${selected} 个测试文件，另按改动文件在执行时选相关测试`
      : `测试框架依赖图选出 ${selected} 个测试文件`,
  ];
  if (plan.contract.touched)
    parts.push(
      `碰到契约，扩大到使用方 ${plan.contract.dependents.join("、") || "（无）"}`,
    );
  if (rootWide.size) parts.push("子包配置改动，整个测试根全量");
  if (domainWide.size)
    parts.push(
      `领域内非代码文件改动，扩大到 ${[...domainWide].join("、")} 全部测试`,
    );
  if (!plan.runs.length) {
    plan.mode = SelectModeEnum.NONE;
    parts[0] = st.changed.every(isDoc) ? "只改了文档" : "没有受影响的测试";
  }
  plan.reason = parts.join("；");
};

/**
 * 按改动选测试。规则（保守优先：宁可多跑，不漏）：
 * 1. `full` 或改了全局文件（依赖清单、锁文件、测试 / 构建配置、`tests.global`）→ 全量；
 * 2. 只改文档 → 不跑；
 * 3. 既不是代码也不是文档、又不属于任何领域的文件（未知文件，可能被测试在运行时读取）→ 全量；
 * 4. 子目录里的包清单 / 配置 → 该测试根全量；属于某领域的非代码文件 → 该领域全部测试；
 * 5. 其余按测试框架的依赖图选；碰到契约文件时再加上依赖该领域的使用方领域的全部测试。
 */
export const selectTests = (input: SelectInput): SelectPlan => {
  const { adapter, config, projectRoot } = input;
  const ctx: AdapterContext = {
    projectRoot,
    files: input.repoFiles,
    runnerArgs: config.runnerArgs ?? [],
  };
  const roots = adapter.findRoots(ctx);
  if (!roots.length) throw new Error("没找到测试配置，无从选测试");
  const domains = input.governanceRoot
    ? readSelectDomains(input.governanceRoot, input.domainsSource)
    : [];
  const warnings: string[] = [];
  if (!domains.length)
    warnings.push(
      "没读到领域表：不做领域归属与契约扩大，只按测试框架的依赖图选",
    );
  const ignore = createMatcher(config.ignore ?? []);
  const changed = input.changed.filter((f) => !ignore(f));
  const total = new Map<string, string[]>();
  const st: State = {
    input,
    ctx,
    roots,
    domains,
    ownerOf: createOwnerOf(domains),
    changed,
    allIn: (root) => {
      if (!total.has(root.dir))
        total.set(root.dir, adapter.allTests(ctx, root));
      return total.get(root.dir)!;
    },
    plan: {
      mode: SelectModeEnum.SELECTED,
      reason: "",
      files: changed,
      domains: [],
      unowned: [],
      contract: { touched: false, files: [], dependents: [] },
      runs: [],
      warnings,
    },
  };
  if (input.full) return toFull(st, "按要求跑全量");
  if (!changed.length) {
    st.plan.mode = SelectModeEnum.NONE;
    st.plan.reason = "没有改动";
    return st.plan;
  }
  const classified = classify(st);
  if (isFullRequest(classified)) return toFull(st, classified.full);
  const dependents = findDependents(st);
  if (isFullRequest(dependents)) return toFull(st, dependents.full);
  const picked = pickTests(st, classified, dependents);
  summarize(st, classified, picked);
  return st.plan;
};
