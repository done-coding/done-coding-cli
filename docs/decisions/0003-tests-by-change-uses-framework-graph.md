# 0003 dc-harness 新增 `tests`：测试按改动触发，依赖关系取自测试框架自带的模块图

日期：2026-12-13

## 背景

用 harness 治理的仓提交时通常跑全量测试，或靠各仓自写的脚本挑测试。要的是通用做法：提交只跑受改动影响的测试，碰到对外契约时扩大到使用方，合并与节点上跑全量。第一轮只做 TS / JS，第二轮要加 Python，所以语言相关的部分要能替换。

先问这项功能该不该放进 harness 包：harness 领域的职责是「harness-workspace 治理工具化」，领域表（`paths`、`验证命令`、`依赖`、`public` 列）本来就由它读，归属闸与引用闸已经在用 `paths` 与 `public`；「改动属于哪个领域、碰没碰领域的公开入口」是同一份数据的另一种用法，故并入 harness，不新建领域与包。

「依赖关系怎么取」比较过的做法：

- 测试框架自带的按改动找测试：vitest 的 `list --filesOnly --changed <基准>`（与 `vitest related` / `--changed` 同源，按 vite 的解析走：别名、tsconfig paths、workspace 链接）；jest 有 `--listTests --findRelatedTests`，同类。
- 依赖图库（dependency-cruiser、madge）：不绑测试框架，但要另配一遍路径解析（别名、tsconfig、workspace），解析结果可能与测试实际加载的不一致；要作为随产物交付的依赖引入，再自己把图映射到测试文件。
- 本包 `imports.ts` 已有的 TS / JS 引用扫描：是正则扫描，只服务引用闸的边界检查，不认 vite 别名；拿它选测试等于自写一套依赖解析。
- 包级工具（Nx affected、Turborepo `--filter`）：粒度是包，不到测试文件；要整体采用它们的任务编排。

## 决定

1. 新增子命令 `dc-harness tests`，代码在 `packages/harness/src/core/test-select/`。选择逻辑（领域归属、契约扩大、全量判断）只依赖 `LanguageAdapter` 接口（测试根、受影响的测试、全部测试、执行命令）；`js.ts` 是 TS / JS + vitest 的实现，`adapters.ts` 登记。第二轮加 Python = 新增一个实现并登记。
2. 依赖关系用测试框架自己的：调用目标仓自己的 `node_modules/.bin/vitest list --filesOnly --changed <基准>`。本包不依赖 vitest，也不新增任何依赖。vitest 2.1.0 以前没有 `list --filesOnly`（本仓 vitest 1.6.1 即是；2.0.x 的 `list` 不认该参数，已对照 npm 上 2.0.5 与 2.1.0 的发布包核实），此时改为输出 `vitest related --run <改动文件>` 命令，在执行时由框架选，选出数未知并提示。
3. 领域与路径的对应读领域表（沿用归属闸的 `paths` 列，兼容 `路径`、`落点`）；验证命令的拆句规则（句号、分号断句，全角括号内的反引号不算命令，标了「需连库」「需起服务」的整句不算日常命令）移植自 harness-workspace skill 的 `verify-scope.mjs`，该脚本在仓外无法直接引用，故按同一规则在本包实现一份。
4. 契约文件由仓声明，不写死路径：领域表 `public` 列（与引用闸共用）、配置 `tests.contracts`、命令行 `--contract`。使用方 = 领域表 `依赖` 列里写了契约所属领域的领域，扩大时取使用方领域路径下的全部测试。契约文件不属于任何领域时无法定使用方，按全量。
5. 保守优先：仓根的依赖清单、锁文件、`tsconfig*`、vite 与 vitest 配置，以及配置 `tests.global`，改了即全量；既不是代码也不是文档、又不属于任何领域的文件（可能被测试运行时读取）改了即全量，不影响测试的文件用 `tests.ignore` 或 `--ignore` 声明；子目录的包清单与配置只扩大到所在测试根；领域内的非代码文件扩大到该领域全部测试。
6. pre-commit 入口：`dc-harness tests --staged --run`；合并与节点：`dc-harness tests --full --run`。

## 后果

- 依赖图的覆盖面等于测试框架的：只含静态 import。运行时才读取的文件、跨进程的约定不在图里，靠上面第 4、5 条兜底；没有声明契约的仓不做使用方扩大。
- 受影响的测试由目标仓的 vitest 现算，每个测试根起一次 vite，比纯文件匹配慢；目标仓须已安装依赖。
- 回放验收：在 live-avatar 的历史提交上，对每次提交里的改动注入错误后跑全量，挂掉的测试文件都在工具选出的集合里（漏报 0）；数字见提交说明。回放的做法（临时 worktree、只读）不随仓保存。
- 收回办法：删除 `test-select/` 目录、`handlers/tests.ts` 及其在 `handlers/index.ts`、`types/index.ts`、`config.ts` 里的登记；没有数据格式变化，使用方仓的领域表与配置不受影响（`tests` 配置段会被忽略）。
