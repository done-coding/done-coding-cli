# 0001 控制台与日志文件输出直接用 pino 和 chalk，不再经 @done-coding/output-node

日期：2026-12-10

## 背景

`cli-utils` 的 `outputConsole`（控制台输出）与 `logger`（日志文件）原先由 `@done-coding/output-node@0.1.2`（及其 `@done-coding/output-core`）创建。它是 pino、chalk、signal-exit 外面的一层薄封装。全仓只有 `packages/utils/src/env-config.ts` 一处接入，其余各包都经 `cli-utils` 导出的 `outputConsole.<级别>()` 使用。

它校验日志路径时把 `<>:"|?*` 都当非法字符，Windows 的绝对路径带盘符冒号（`C:\Users\…\Temp\…`），于是 `logger` 在模块加载时就抛 `DriverInitializationError`：Windows 上任何依赖 `cli-utils` 的命令一启动就失败。npm 上的最新版仍是 0.1.2。

比较过的做法：

- 修上游 `output-node`：能修好，但仍要多维护一层封装，以及它自写的退出 flush、空文件清理；这些 pino 本身就有对应能力。
- consola：控制台输出的成熟库，但它给每行加图标前缀，warn / error 改写 stderr，级别也不同（没有 stage、skip）。现有输出的样子和流向都会变，影响靠 stdout 的调用方（MCP stdio、hijack 捕获子进程输出、各包测试）。
- winston：控制台、文件各一个 transport，体量大，控制台格式要重配；pino 已经在依赖里。

## 决定

1. 日志文件直接用 pino（MIT）：`pino.destination({ dest, sync: true, mkdir: true })`，首次写入时才建文件。路径由 `path.resolve` 得出，不做字符校验。
2. 控制台上色直接用 chalk（MIT），经 `console.log` 写 stdout；表格类型用 `console.table`。输出样子与原先一致。
3. 「哪种类型上控制台、哪种改写日志文件」是本仓的规则，留在 `env-config.ts`：debug 只进日志；`consoleLog` 不放行的类型改写日志；被劫持的进程全部放行。
4. `OutputConsoleTypeEnum` 改由 `cli-utils` 定义并导出，数值保持 31–38，因为它随 `consoleLog` 经环境变量传给子进程，新旧版本的包可能混跑。
5. 移除 `@done-coding/output-node`、`signal-exit`、`@types/signal-exit` 三个依赖。

## 后果

- Windows 上加载 `cli-utils` 不再因盘符冒号失败。
- 日志首次写入才建文件，不再在进程退出时删空文件；子进程没写日志时不再留下只有「父进程日志文件」一行的文件。
- 同步写入：每条日志一次写盘。CLI 的日志量小，可以接受。以后若日志写入变得频繁（如 MCP 并发处理请求），改成 `sync: false`，pino 自带进程退出时的 flush。
- `logger` 只保留 trace、debug、info、warn、error、fatal 六个方法，不再支持 `logger(类型, …)` 的调用形式；`outputConsole` 的用法不变。`cli-utils` 的类型声明不再引用 `@done-coding/output-*`。
- 表格类型改写日志时，参数原样交给 pino 序列化，不再先转成缩进的 JSON 字符串。
- 收回办法：改动集中在 `env-config.ts` 与 `packages/utils/package.json`，换回旧依赖或换别的库都只动这两处。
