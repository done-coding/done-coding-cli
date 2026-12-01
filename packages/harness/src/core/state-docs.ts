import fs from "node:fs";
import path from "node:path";
import type {
  LintError,
  MicromarkToken,
  Rule,
  RuleParams,
} from "markdownlint/lib/markdownlint.mjs";
import { lint } from "markdownlint/sync";
import { listSubdirs } from "./fs-entries";

/**
 * 现状文档形状检查：仓根 `README.md` 与治理目录 `modules/<领域>/SNAPSHOT.md` 只写现在，
 * 按形状查（行长、多个版本号、批次号、十六进制串），不按用词查。
 * ---
 * 解析、单行长度（含表格与代码块的豁免）、规则执行与报行号交给 markdownlint；
 * 本模块只定「哪些模式不许出现」（`forbiddenPatterns` 表）与从治理目录取批次号。
 */

/** 单行长度上限缺省值（字符数） */
export const DEFAULT_STATE_DOC_LINE_LENGTH = 240;

/** 四条规则的配置键 */
export type StateDocRule = "lineLength" | "batchIds" | "hashes" | "versions";
const RULES: StateDocRule[] = ["lineLength", "versions", "batchIds", "hashes"];

/** 治理配置 `stateDocs` 段 */
export interface StateDocsConfig {
  /** 单行长度上限；false = 不查 */
  lineLength?: number | false;
  /** 一行里两个及以上不同的三段式版本号；缺省 false（会误伤并列写出几个依赖版本范围的行） */
  versions?: boolean;
  /** 本治理目录批次号 */
  batchIds?: boolean;
  /** 校验和 / 提交号样的十六进制串 */
  hashes?: boolean;
  /** 改为拦截（让 `check` 失败）的规则；缺省都只提示 */
  block?: StateDocRule[];
}

/** 已解析的配置（全部有值） */
export interface ResolvedStateDocs {
  lineLength: number | false;
  versions: boolean;
  batchIds: boolean;
  hashes: boolean;
  block: StateDocRule[];
}

const enabled = (r: ResolvedStateDocs, rule: StateDocRule): boolean =>
  rule === "lineLength" ? r.lineLength !== false : r[rule];

/** 校验并补全配置；非法即抛错 */
export const resolveStateDocs = (config: unknown = {}): ResolvedStateDocs => {
  if (typeof config !== "object" || config === null || Array.isArray(config)) {
    throw new Error("stateDocs 须为对象");
  }
  const c = config as Record<string, unknown>;
  const known = [...RULES, "block"];
  const unknown = Object.keys(c).filter((k) => !known.includes(k));
  if (unknown.length) {
    throw new Error(
      `stateDocs 有未知字段：${unknown.join("、")}（可用 ${known.join(" / ")}）`,
    );
  }
  const { lineLength } = c;
  if (
    lineLength !== undefined &&
    lineLength !== false &&
    !(Number.isInteger(lineLength) && (lineLength as number) > 0)
  ) {
    throw new Error("stateDocs.lineLength 须为正整数或 false");
  }
  for (const key of ["versions", "batchIds", "hashes"]) {
    if (c[key] !== undefined && typeof c[key] !== "boolean") {
      throw new Error(`stateDocs.${key} 须为布尔值`);
    }
  }
  const resolved: ResolvedStateDocs = {
    lineLength:
      lineLength === undefined
        ? DEFAULT_STATE_DOC_LINE_LENGTH
        : (lineLength as number | false),
    versions: c.versions === true,
    batchIds: c.batchIds !== false,
    hashes: c.hashes !== false,
    block: [],
  };
  if (c.block !== undefined) {
    if (
      !Array.isArray(c.block) ||
      c.block.some((r) => !RULES.includes(r as StateDocRule))
    ) {
      throw new Error(`stateDocs.block 须为数组，元素取 ${RULES.join(" / ")}`);
    }
    const off = (c.block as StateDocRule[]).filter(
      (r) => !enabled(resolved, r),
    );
    if (off.length) {
      throw new Error(
        `stateDocs.block 里的 ${off.join("、")} 未开启，先开启再设为拦截`,
      );
    }
    resolved.block = [...new Set(c.block as StateDocRule[])];
  }
  return resolved;
};

/** 是否四项全关 */
export const stateDocsAllOff = (r: ResolvedStateDocs): boolean =>
  RULES.every((rule) => !enabled(r, rule));

/** 一条不许出现的模式：命中即报（`minDistinct` 指一行里至少多少个不同命中才报） */
interface ForbiddenPattern {
  rule: Exclude<StateDocRule, "lineLength">;
  label: string;
  patterns: RegExp[];
  minDistinct?: number;
  problem: (hits: string[]) => string;
  fix: string;
}

/** 不许出现的模式（批次号的模式由治理目录现取） */
const forbiddenPatterns = (batchIds: Set<string>): ForbiddenPattern[] => [
  {
    rule: "versions",
    label: "版本号",
    // 三段式；四段的（如地址）不算
    patterns: [/(?<![\d.])\d+\.\d+\.\d+(?!\d|\.\d)/g],
    minDistinct: 2,
    problem: (hits) => `一行里有 ${hits.length} 个版本号（${hits.join("、")}）`,
    fix: "现状只写当前版本，版本演变记在批次进度单或变更日志",
  },
  {
    rule: "batchIds",
    label: "批次号",
    patterns: batchIds.size
      ? [
          new RegExp(
            `(?<![0-9A-Za-z])(?:${[...batchIds].join("|")})(?![0-9A-Za-z])`,
            "g",
          ),
        ]
      : [],
    problem: (hits) => `出现批次号 ${hits.join("、")}`,
    fix: "现状文档不写批次号，经过记在批次进度单",
  },
  {
    rule: "hashes",
    label: "十六进制串",
    patterns: [
      // 7 位及以上，须同时含数字与字母
      /(?<![0-9A-Za-z])(?=[0-9a-fA-F]*\d)(?=[0-9a-fA-F]*[a-fA-F])[0-9a-fA-F]{7,}(?![0-9A-Za-z])/g,
      // 省略中段的写法
      /(?<![0-9A-Za-z])[0-9a-f]{4,}(?:…|\.{3})[0-9a-f]{2,}(?![0-9A-Za-z])/g,
    ],
    problem: (hits) => `出现校验和或提交号样的串 ${hits.join("、")}`,
    fix: "校验和、提交号记在批次进度单，现状文档不写",
  },
];

/** 围栏 / 缩进代码块所占行号（1 起） */
const codeBlockLines = (tokens: MicromarkToken[]): Set<number> => {
  const lines = new Set<number>();
  const walk = (list: MicromarkToken[]) => {
    for (const token of list) {
      if (token.type === "codeFenced" || token.type === "codeIndented") {
        for (let n = token.startLine; n <= token.endLine; n++) lines.add(n);
      } else walk(token.children);
    }
  };
  walk(tokens);
  return lines;
};

const FORBIDDEN_RULE = "dc-state-docs-forbidden";

/** markdownlint 自定义规则：逐行执行不许出现的模式，代码块不查；detail 带规则键与命中 */
const forbiddenRule = (patterns: ForbiddenPattern[]): Rule => ({
  names: [FORBIDDEN_RULE],
  description: "现状文档不许出现的模式",
  tags: ["state-docs"],
  parser: "micromark",
  function: (params: RuleParams, onError) => {
    const code = codeBlockLines(params.parsers.micromark.tokens);
    params.lines.forEach((line, index) => {
      if (code.has(index + 1)) return;
      for (const p of patterns) {
        const hits = [
          ...new Set(p.patterns.flatMap((re) => line.match(re) ?? [])),
        ];
        if (hits.length && hits.length >= (p.minDistinct ?? 1)) {
          onError({
            lineNumber: index + 1,
            detail: JSON.stringify({ rule: p.rule, hits }),
          });
        }
      }
    });
  },
});

/** 一条发现 */
export interface StateDocFinding {
  rule: StateDocRule;
  /** `现状文档：<文件>:<行号> [<规则>] <问题>；<怎么改>` */
  message: string;
}

const LINE_LENGTH_DETAIL = /Expected: (\d+); Actual: (\d+)/;

/** 单份文档的发现（`file` 只用于报错文案），按行号、规则顺序排列 */
export const findStateDocIssues = ({
  file,
  text,
  config,
  batchIds,
}: {
  file: string;
  text: string;
  config: ResolvedStateDocs;
  batchIds: Set<string>;
}): StateDocFinding[] => {
  const patterns = forbiddenPatterns(batchIds).filter(
    (p) => config[p.rule] && p.patterns.length,
  );
  const results = lint({
    // markdownlint 按 UTF-16 码元计行长：BMP 外的字符先换成单个占位，保持按字符计
    strings: { [file]: text.replace(/[\u{10000}-\u{10FFFF}]/gu, "�") },
    config: {
      default: false,
      MD013: config.lineLength
        ? {
            // eslint-disable-next-line @typescript-eslint/naming-convention -- markdownlint 配置键
            line_length: config.lineLength,
            strict: true,
            // eslint-disable-next-line @typescript-eslint/naming-convention -- markdownlint 配置键
            code_blocks: false,
            tables: false,
          }
        : false,
      [FORBIDDEN_RULE]: patterns.length > 0,
    },
    customRules: [forbiddenRule(patterns)],
    frontMatter: null,
    noInlineConfig: true,
  })[file];
  const labelOf = new Map(patterns.map((p) => [p.rule, p]));
  const findings = results.map((e: LintError) => {
    const at = `现状文档：${file}:${e.lineNumber}`;
    if (e.ruleNames.includes("MD013")) {
      const [, max, actual] = LINE_LENGTH_DETAIL.exec(e.errorDetail) ?? [];
      return {
        line: e.lineNumber,
        rule: "lineLength" as const,
        message: `${at} [单行长度] 一行 ${actual} 字，超过 ${max}；拆成短句，一行只说一件事（表格与代码块不计）`,
      };
    }
    const { rule, hits } = JSON.parse(e.errorDetail) as {
      rule: ForbiddenPattern["rule"];
      hits: string[];
    };
    const p = labelOf.get(rule)!;
    return {
      line: e.lineNumber,
      rule,
      message: `${at} [${p.label}] ${p.problem(hits)}；${p.fix}`,
    };
  });
  return findings
    .sort(
      (a, b) =>
        a.line - b.line || RULES.indexOf(a.rule) - RULES.indexOf(b.rule),
    )
    .map(({ rule, message }) => ({ rule, message }));
};

/** 单份文档的违规文案（一行一条） */
export const checkStateDoc = (
  input: Parameters<typeof findStateDocIssues>[0],
): string[] => findStateDocIssues(input).map((f) => f.message);

/** 本治理目录 `schedule/`、`archive/` 下批次目录名的前六位 */
export const readBatchIds = (governanceRoot: string): Set<string> => {
  const ids = new Set<string>();
  for (const sub of ["schedule", "archive"]) {
    for (const name of listSubdirs(path.join(governanceRoot, sub))) {
      const m = /^([0-9a-z]{6})-/.exec(name);
      if (m) ids.add(m[1]);
    }
  }
  return ids;
};

/** 要查的现状文档（仓根相对、`/` 分隔）：仓根 README.md + 治理目录 modules/<领域>/SNAPSHOT.md */
export const listStateDocs = (
  projectRoot: string,
  governanceRoot: string,
): string[] => {
  const files: string[] = [];
  if (fs.existsSync(path.join(projectRoot, "README.md"))) {
    files.push("README.md");
  }
  const modules = path.join(governanceRoot, "modules");
  for (const domain of listSubdirs(modules)) {
    const abs = path.join(modules, domain, "SNAPSHOT.md");
    if (fs.existsSync(abs)) {
      files.push(path.relative(projectRoot, abs).split(path.sep).join("/"));
    }
  }
  return files;
};

interface RunInput {
  projectRoot: string;
  governanceRoot: string;
  config: ResolvedStateDocs;
}

/** 全部现状文档的发现（文件顺序 → 行号 → 规则） */
const collectStateDocs = ({
  projectRoot,
  governanceRoot,
  config,
}: RunInput): StateDocFinding[] => {
  const batchIds = readBatchIds(governanceRoot);
  return listStateDocs(projectRoot, governanceRoot).flatMap((file) =>
    findStateDocIssues({
      file,
      text: fs.readFileSync(path.join(projectRoot, file), "utf-8"),
      config,
      batchIds,
    }),
  );
};

/** 跑现状文档检查：按配置 `block` 分成拦截与提示 */
export const reportStateDocs = (
  input: RunInput,
): { blocking: string[]; warnings: string[] } => {
  const findings = collectStateDocs(input);
  const block = new Set(input.config.block);
  return {
    blocking: findings.filter((f) => block.has(f.rule)).map((f) => f.message),
    warnings: findings.filter((f) => !block.has(f.rule)).map((f) => f.message),
  };
};

/** 跑现状文档检查，返回全部发现（不分拦截与提示，一行一条） */
export const runStateDocs = (input: RunInput): string[] =>
  collectStateDocs(input).map((f) => f.message);
