import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import type { AdapterContext, LanguageAdapter, TestRoot } from "./adapter";

const CODE_EXT = /\.(?:[cm]?[jt]sx?|vue|svelte)$/;
const VITEST_CONFIG = /(?:^|\/)vitest\.(?:config|workspace)\.[cm]?[jt]s$/;

/** 找可执行的 vitest：从测试根往上逐级找 `node_modules/.bin/vitest`，止于仓根 */
const findVitestBin = (
  ctx: AdapterContext,
  root: TestRoot,
): string | undefined => {
  let dir = path.join(ctx.projectRoot, root.dir);
  for (;;) {
    const bin = path.join(dir, "node_modules", ".bin", "vitest");
    if (fs.existsSync(bin)) return bin;
    if (path.resolve(dir) === path.resolve(ctx.projectRoot)) return undefined;
    const parent = path.dirname(dir);
    if (parent === dir) return undefined;
    dir = parent;
  }
};

const hasVitestDep = (file: string): boolean => {
  try {
    const pkg = JSON.parse(fs.readFileSync(file, "utf-8"));
    return Boolean(
      pkg.dependencies?.vitest ||
      pkg.devDependencies?.vitest ||
      pkg.peerDependencies?.vitest,
    );
  } catch {
    return false;
  }
};

/**
 * 能否用 `vitest list --filesOnly` 列出测试文件：该参数自 vitest 2.1.0 起才有
 * （2.0.x 的 `list` 不认它，会报未知参数或只列用例名）。找不到 vitest 视为不能；
 * 探不出版本号按新版处理。同一测试根只探一次。
 */
const canListFiles = (() => {
  const cache = new Map<string, boolean>();
  return (ctx: AdapterContext, root: TestRoot): boolean => {
    const cwd = path.join(ctx.projectRoot, root.dir);
    const hit = cache.get(cwd);
    if (hit !== undefined) return hit;
    let ok = false;
    const bin = findVitestBin(ctx, root);
    if (bin) {
      try {
        const out = execFileSync(bin, ["--version"], {
          cwd,
          encoding: "utf-8",
          stdio: ["ignore", "pipe", "ignore"],
        });
        const m = out.match(/(\d+)\.(\d+)\.\d+/);
        ok =
          !m || Number(m[1]) > 2 || (Number(m[1]) === 2 && Number(m[2]) >= 1);
      } catch {
        ok = true;
      }
    }
    cache.set(cwd, ok);
    return ok;
  };
})();

/** vitest 缺省 include 的近似（任意目录下的 .test / .spec 文件），旧版不能列出时用它 */
const DEFAULT_TEST_FILE = /\.(?:test|spec)\.[cm]?[jt]sx?$/;

/** `vitest list --filesOnly` 的输出：每行一个相对测试根的路径，只留真实存在的文件 */
const parseList = (
  ctx: AdapterContext,
  root: TestRoot,
  stdout: string,
): string[] => {
  const out = new Set<string>();
  for (const raw of stdout.split("\n")) {
    const line = raw.trim();
    if (!line || /\s/.test(line)) continue;
    const rel = path.posix.join(root.dir, line);
    if (fs.existsSync(path.join(ctx.projectRoot, rel))) out.add(rel);
  }
  return [...out].sort();
};

const runVitestList = (
  ctx: AdapterContext,
  root: TestRoot,
  extra: string[],
): string[] => {
  const bin = findVitestBin(ctx, root);
  if (!bin) {
    throw new Error(
      `测试根 ${root.dir || "."} 找不到 vitest（node_modules/.bin/vitest），先安装依赖`,
    );
  }
  const stdout = execFileSync(bin, ["list", "--filesOnly", ...extra], {
    cwd: path.join(ctx.projectRoot, root.dir),
    encoding: "utf-8",
    stdio: ["ignore", "pipe", "pipe"],
    maxBuffer: 64 * 1024 * 1024,
  });
  return parseList(ctx, root, stdout);
};

/** 包管理器前缀（只用于展示整条命令） */
const execPrefix = (ctx: AdapterContext): string[] =>
  fs.existsSync(path.join(ctx.projectRoot, "pnpm-lock.yaml"))
    ? ["pnpm", "exec"]
    : ["npx"];

/**
 * TS / JS 适配器，测试框架 vitest。
 * ---
 * 依赖关系交给 vitest 自己的模块图：`vitest list --filesOnly --changed <基准>`
 * 按 vite 的解析（别名、tsconfig paths、workspace 链接）列出受改动影响的测试文件，
 * 与 `vitest related` / `--changed` 同源，不另起一套 import 解析。
 */
export const jsAdapter: LanguageAdapter = {
  id: "js",
  detect: (ctx) =>
    ctx.files.some(
      (f) =>
        VITEST_CONFIG.test(f) ||
        (path.posix.basename(f) === "package.json" &&
          hasVitestDep(path.join(ctx.projectRoot, f))),
    ),
  isCode: (file) => CODE_EXT.test(file),
  globalPatterns: [
    "package.json",
    "pnpm-lock.yaml",
    "package-lock.json",
    "yarn.lock",
    "bun.lockb",
    "pnpm-workspace.yaml",
    ".npmrc",
    "tsconfig*.json",
    "vite.config.*",
    "vitest.config.*",
    "vitest.workspace.*",
  ],
  rootConfigPatterns: [
    "package.json",
    "tsconfig*.json",
    "vite.config.*",
    "vitest.config.*",
    "vitest.workspace.*",
  ],
  findRoots: (ctx) => {
    const dirs = new Set<string>();
    for (const f of ctx.files) {
      const dir = path.posix.dirname(f) === "." ? "" : path.posix.dirname(f);
      if (VITEST_CONFIG.test(f)) dirs.add(dir);
      else if (
        path.posix.basename(f) === "package.json" &&
        hasVitestDep(path.join(ctx.projectRoot, f))
      )
        dirs.add(dir);
    }
    return [...dirs].sort().map((dir) => ({ dir }));
  },
  relatedTests: (ctx, root, since) =>
    !canListFiles(ctx, root)
      ? undefined
      : runVitestList(ctx, root, ["--changed", since]),
  allTests: (ctx, root) =>
    !canListFiles(ctx, root)
      ? ctx.files.filter(
          (f) =>
            DEFAULT_TEST_FILE.test(f) &&
            (root.dir === "" || f.startsWith(`${root.dir}/`)),
        )
      : runVitestList(ctx, root, []),
  command: (ctx, root, { tests, relatedFiles }) => {
    const cwd = path.join(ctx.projectRoot, root.dir);
    const bin = findVitestBin(ctx, root) ?? "vitest";
    const rel = (f: string) =>
      root.dir ? path.posix.relative(root.dir, f) : f;
    const args = relatedFiles
      ? [
          "related",
          "--run",
          "--passWithNoTests",
          ...ctx.runnerArgs,
          ...relatedFiles.map(rel),
        ]
      : ["run", ...ctx.runnerArgs, ...(tests ?? []).map(rel)];
    return {
      command: [...execPrefix(ctx), "vitest", ...args].join(" "),
      cwd,
      argv: [bin, ...args],
    };
  },
};
