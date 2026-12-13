import fs from "node:fs";
import path from "node:path";
import { readKnownDomains, type DomainsSource } from "../check";
import { createMatcher } from "../glob";
import { codeSpans, findColumn, parseTables } from "../md-table";
import { parsePublicEntry, SKELETON_HEADER } from "../ownership";

/** 领域表列名（按表头精确匹配）：路径列沿用归属闸的 `paths`，并兼容中文写法 */
const PATH_COLUMNS = ["paths", "路径", "落点"];
const PUBLIC_COLUMNS = ["public"];
const VERIFY_COLUMNS = ["验证命令"];
const DEPS_COLUMNS = ["依赖", "deps"];

const DOMAIN_CELL = /^`([\p{L}\p{N}_-]+)`$/u;

/** 测试选择用的领域 / 共享骨架一行 */
export interface SelectDomain {
  name: string;
  /** 共享骨架行：只参与归属，不参与「依赖」扩大 */
  skeleton: boolean;
  paths: string[];
  /** 契约（`public` 列）文件模式，已去掉使用方前缀 */
  contracts: string[];
  /** 日常验证命令（标了「需连库」「需起服务」的不算） */
  verify: string[];
  /** 依赖的领域名（只留领域表里登记过的名字） */
  deps: string[];
}

/**
 * 把「验证命令」一格拆成句，取括号外反引号里的命令。
 * 与 harness-workspace 的 `verify-scope.mjs` 同一规则：句号 / 分号 / `<br>` 断句；
 * 全角括号内的反引号是解释，不算命令；句里写了「需连库」「需起服务」的整句不算日常命令。
 */
export const dailyCommands = (cell: string): string[] => {
  const daily: string[] = [];
  let text = "";
  let cmds: string[] = [];
  let cur: string | null = null;
  let depth = 0;
  const flush = () => {
    if (text.trim() && !/需连库|需起服务/.test(text)) daily.push(...cmds);
    text = "";
    cmds = [];
  };
  for (const ch of cell.replace(/<br\s*\/?>/g, "。")) {
    if (ch === "`") {
      if (cur === null) cur = "";
      else {
        if (depth === 0 && cur) cmds.push(cur);
        cur = null;
      }
      text += ch;
    } else if (cur !== null) {
      cur += ch;
      text += ch;
    } else if ("。；;".includes(ch) && depth === 0) flush();
    else {
      if (ch === "（") depth++;
      else if (ch === "）" && depth > 0) depth--;
      text += ch;
    }
  }
  flush();
  return daily;
};

/** 读领域表与共享骨架表（缺文件返回空数组） */
export const readSelectDomains = (
  governanceRoot: string,
  source: DomainsSource,
): SelectDomain[] => {
  const file = path.join(governanceRoot, source.file);
  if (!fs.existsSync(file)) return [];
  const full = fs.readFileSync(file, "utf-8");
  let text = full;
  if (source.section) {
    const at = full.indexOf(source.section);
    text =
      at < 0 ? "" : full.slice(at + source.section.length).split("\n## ")[0];
  }
  const known = readKnownDomains(governanceRoot, source);
  const out: SelectDomain[] = [];
  const rowsOf = (tableText: string, skeleton: boolean) => {
    for (const table of parseTables(tableText)) {
      const pathsAt = findColumn(table.header, PATH_COLUMNS);
      if (pathsAt < 0) continue;
      const publicAt = findColumn(table.header, PUBLIC_COLUMNS);
      const verifyAt = findColumn(table.header, VERIFY_COLUMNS);
      const depsAt = findColumn(table.header, DEPS_COLUMNS);
      const isSkeleton =
        table.header[0]?.replace(/`/g, "").trim() === SKELETON_HEADER;
      if (isSkeleton !== skeleton) continue;
      for (const { cells } of table.rows) {
        const name = skeleton
          ? cells[0].replace(/`/g, "").trim()
          : cells[0].match(DOMAIN_CELL)?.[1];
        if (!name) continue;
        out.push({
          name,
          skeleton,
          paths: codeSpans(cells[pathsAt]),
          contracts:
            publicAt < 0
              ? []
              : codeSpans(cells[publicAt]).map(
                  (s) => parsePublicEntry(s).pattern,
                ),
          verify: verifyAt < 0 ? [] : dailyCommands(cells[verifyAt]),
          deps:
            depsAt < 0
              ? []
              : codeSpans(cells[depsAt]).filter((d) => known.has(d)),
        });
      }
    }
  };
  rowsOf(text, false);
  rowsOf(full, true);
  return out;
};

/** 文件归属：领域优先，其次共享骨架；同层取最长（最具体）的路径模式 */
export const createOwnerOf = (
  domains: SelectDomain[],
): ((file: string) => SelectDomain | undefined) => {
  const matchers = domains.map((d) => ({
    d,
    specs: d.paths.map((p) => ({ len: p.length, match: createMatcher([p]) })),
  }));
  return (file) => {
    let best: { d: SelectDomain; score: number } | undefined;
    for (const { d, specs } of matchers) {
      for (const s of specs) {
        if (!s.match(file)) continue;
        const score = s.len + (d.skeleton ? 0 : 100000);
        if (!best || score > best.score) best = { d, score };
      }
    }
    return best?.d;
  };
};
