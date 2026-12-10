# SNAPSHOT — utils

> 文档定位：快照型 · 覆盖更新、只写当前状态；包依赖与架构见 `docs/TECH_SNAPSHOT.md`。

## 技术快照

- 当前版本以 `packages/utils/package.json` 为准。命令失败统一经 `failHandler` 输出到 stderr 并写日志。
- `CliUserError`：面向使用者的预期错误（缺配置、参数冲突、非交互缺输入），失败时只输出 message；按 `isCliUserError` 字段识别，兼容各包各带一份 utils 副本。其余 Error 仍附调用栈。
- `assertNodeVersion({ name, range })`：Node 版本不满足 `range`（取包的 `engines.node`，semver 判断）时写 stderr 并退出 1。`done-coding`、`dex` 的 bin 入口最先调用它，再动态加载其余模块。
- `CliInfo.epilog`：在 `--help` 末尾追加说明，独立 bin 与主命令子命令都生效。
- `getGitLastCommitInfo` 的 `lastCommitterPinYin` / `userNamePinYin` 用 pinyin@4（不分词、无原生构建依赖，具名导入 `{ pinyin }`）；输出与 pinyin 2.11.2 实测一致，由 `commit-resolve.test.ts` 锁定。
- 输出：`outputConsole.<级别>()` 用 chalk 按级别上色写 stdout，表格走 `console.table`；debug 与 `consoleLog` 不放行的级别改写日志文件（被劫持的进程全部放行）。`OutputConsoleTypeEnum` 数值 31–38 随 `consoleLog` 跨进程传递，不改值。
- 日志文件：pino 同步写 JSON 行到 `<系统临时目录>/.done-coding/<series>/output/log/<时间>_<pid>.log`，首次写入才建文件；写失败只丢该条，不中断命令。选型见 `docs/decisions/0001-output-uses-pino-and-chalk-directly.md`。

## 业务快照

- 各包抛使用者可自行修正的错误时用 `CliUserError`；既有 `throw new Error` 未批量迁移。

## UX 快照

无 UI 面。
