/**
 * 语言适配层：「按改动找受影响的测试」里唯一与语言、测试框架相关的部分。
 * ---
 * 选择逻辑（领域归属、契约扩大、全量判断）只依赖本接口；加一门语言（如 Python）= 加一个实现，
 * 在 `adapters.ts` 登记即可，不动选择逻辑。
 */

/** 一个测试根：一套测试配置所在的目录 */
export interface TestRoot {
  /** 仓根相对目录，`""` 为仓根 */
  dir: string;
}

export interface AdapterContext {
  /** 仓根绝对路径 */
  projectRoot: string;
  /** 仓内跟踪文件 + 未跟踪未忽略文件（仓根相对、`/` 分隔） */
  files: string[];
  /** 额外传给测试命令的参数（配置 `tests.runnerArgs`，如 `--maxWorkers=1`） */
  runnerArgs: string[];
}

/** 执行命令的目标：给定测试文件（null = 该测试根全部），或「与这些文件相关的测试」由框架在执行时选 */
export interface CommandTarget {
  tests: string[] | null;
  /** 仓根相对；给出时忽略 `tests` */
  relatedFiles?: string[];
}

export interface LanguageAdapter {
  /** 适配器标识（配置 `tests.language` 可指定） */
  id: string;
  /** 改了就须整仓全量的文件（仓根相对模式：依赖清单、锁文件、测试与构建配置） */
  globalPatterns: string[];
  /** 嵌套目录里改了就须该测试根全量的文件（仅文件名模式，如子包的 package.json） */
  rootConfigPatterns: string[];
  /** 这个仓是否属于该语言 / 框架 */
  detect: (ctx: AdapterContext) => boolean;
  /** 是源码（改了它可能让测试挂）；不是源码也不是文档的文件按「未知文件」保守处理 */
  isCode: (file: string) => boolean;
  /** 发现测试根 */
  findRoots: (ctx: AdapterContext) => TestRoot[];
  /**
   * 受改动影响的测试文件（仓根相对）：用测试框架自带的依赖图，不自己解析 import。
   * `since` 为比较基准（git 提交）；框架比较「基准 → 工作区」的改动。
   * 框架版本不能列出时返回 undefined，改由 `command` 的 `relatedFiles` 形式在执行时选。
   */
  relatedTests: (
    ctx: AdapterContext,
    root: TestRoot,
    since: string,
  ) => string[] | undefined;
  /** 测试根下的全部测试文件（仓根相对） */
  allTests: (ctx: AdapterContext, root: TestRoot) => string[];
  /** 生成执行命令：给人看的整条命令（command）与可直接执行的 argv */
  command: (
    ctx: AdapterContext,
    root: TestRoot,
    target: CommandTarget,
  ) => { command: string; cwd: string; argv: string[] };
}
