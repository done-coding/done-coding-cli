---
id: zrhbfz
title: 现状文档闸改用 markdownlint 且缺省只提示；两条功能分支合一；新增 Check 工作流
modules: [harness]
created: 2026-12-01
source: 用户 2026-12-01 交代的三件事（无人值守）
after: ""
---

# 现状文档闸改用 markdownlint 且缺省只提示；两条功能分支合一；新增 Check 工作流

独占：共享骨架 `pnpm-lock.yaml`（第一件，在分支上）与 `.github/workflows/`（第三件，在 master 上）。

## 任务

| 项 | 达标标准 | 状态 | 交付 sha |
| --- | --- | --- | --- |
| 1. 现状文档闸的通用部分交给成熟 Markdown 检查库；缺省只提示（分支 `feat/harness-state-docs-check`） | 上一轮用例继续通过、自写行分类删除；新增「缺省退 0 并提示、配置拦截后退 1」用例；两个仓外治理目录只读运行：甲 0 处、乙与上一轮 74 处相近，两者缺省退 0；`pnpm check` 退 0 | 已完成 | 990d2aa（上一轮那笔改说明后为 ef4e7bd） |
| 2. 两条功能分支合到一个新分支，`pnpm check` 通过，不合进 master | 新分支上 `pnpm check` 退 0 | 已完成（分支 `feat/harness-catalog-state-docs`） | b96a895、a409d87、b28e394 |
| 3. 新增自动跑测试的工作流（master） | 全新克隆的临时目录里照工作流命令逐条执行都成功；工作流文件能被解析；`git diff --stat` 无发版工作流；已提交 | 已完成 | b13d756 |

## 进度

- 第一件，改前：用当时的分支构建对两个仓外治理目录只读运行 `dc-harness check`。甲退 0、0 处；乙退 1、74 处（单行长度 36、批次号 35、十六进制串 3）——「缺省退 0」不成立。
- 第一件，改后：
  - 依赖 `markdownlint@^0.37.4`（MIT）。锁文件用发版工作流同版本的 pnpm 10.33.0 以 `--lockfile-only` 生成再按仓里的 prettier 格式化；新增的只有 markdownlint 及其传递依赖，另少一行 pnpm 10 不写的弃用说明。本机 node_modules 由 pnpm 12 按锁文件冻结安装链接，锁文件未被改动。
  - 自写的行分类删除；MD013 管单行长度（`strict`，表格与代码块豁免），禁止模式表以一条 markdownlint 自定义规则执行。
  - 缺省只提示：每处 `⚠️`，末尾汇总条数，不影响退出码；`stateDocs.block` 列出的规则改为拦截。
  - 上一轮的用例：删掉直接断言 `classifyLines` 的两处、默认配置的断言补 `block: []` 之后，10 条里 9 条原样通过；唯一不过的就是「缺省违规即退 1」，按本次要求改为两条（缺省退 0 并提示 / 配置拦截后退 1）。另加行内代码照查、列表内与缩进代码块不查、行内注释关不掉、front matter 照查、`block` 配置校验。harness 90 例全过。
  - 两个仓外目录只读运行：甲退 0、0 处；乙退 0、74 处提示，与上一轮 74 条报错逐字一致（规则与模式未变，换库只换了解析与执行方式）。运行前后两仓 HEAD 与工作区状态不变。
  - 构建发现 `markdownlint/sync` 这类子路径没被当成外部依赖而整个打进产物（主文件约 440KB），改了 harness 的 vite 配置，依赖及其子路径都外部引用（主文件约 79KB）。
  - eslint 无错误、无新增警告；`tsc --noEmit` 只有改动前就有的 `handlers/issue.ts:75`；`pnpm check` 退 0、971 条。
  - 上一轮那笔提交原标不兼容（`feat(harness)!` + `BREAKING CHANGE`），按要求去掉：只改说明、未推送，树与原提交逐位相同（48c465e → ef4e7bd）。
- 第二件：从 master 拉 `feat/harness-catalog-state-docs`，依次挑入两条分支的三笔提交。冲突两处：harness README 命令表两行、harness 快照 catalog 段与测试条数，合并两边改动。分支上 `pnpm check` 退 0、974 条；按非公共系列名 grep `packages`、`apps` 为空。
- 第三件：新增 `.github/workflows/check.yml`。官方动作取最新大版本并核对运行时：checkout@v7、setup-node@v7、pnpm/action-setup@v6 均为 Node 24（三者 v4 为 Node 20，会出弃用提示）。js-yaml 解析通过。全新浅克隆（`--depth 1`）里用 Node 22.23.5、pnpm 10.33.0、`CI=true`、屏蔽全局与系统 git 配置（模拟运行器没有 git 身份）逐条执行：`pnpm install --frozen-lockfile` 退 0 且锁文件不变；`pnpm licenses list --prod` 退 0；`pnpm check` 退 0、959 条，约 3 分钟，跑完工作区干净。提交里只有新工作流文件。`docs/TECH_SNAPSHOT.md` 里「CI 不跑测试」改为现状，质量门禁表补一行。

## 自定事项

- 选 markdownlint 本体、不用它的「搜索替换」规则包：那个包只能把行内代码与代码块一起跳过或都不跳，现状文档里的提交号多写在行内代码里；且每处命中报一条，与「一行一条」的报错不合。比较与许可证见分支上 `docs/TECH_SNAPSHOT.md` 的 ADR-15。
- 取 markdownlint 0.37 线而非最新 0.42：0.38 起要求 Node 20、0.42 要求 Node 22，harness 仍声明支持 Node 18，换最新版等于悄悄抬高使用者的 Node 下限。
- MD013 按 UTF-16 码元计长度，送检前把 BMP 外的字符换成单个占位，保持「按字符计」（上一轮的 emoji 用例因此照样通过）。
- 打开 markdownlint 的 `noInlineConfig`、关掉 front matter 剥离：文档里写注释关不掉本闸，front matter 照查，与上一轮一致。
- 行为上的细微差别：缩进代码块与列表里的代码块现在也算代码块（以前只认顶格围栏）；引用式链接定义行不计单行长度（MD013 的规则）。
- 新增配置项 `stateDocs.block`（规则名数组，须是已开启的项），其余配置项不变。
- 本机 node_modules 由 pnpm 12 链接，锁文件只用 pnpm 10.33.0 写，冻结安装时锁文件未变。
- 下载 actionlint 做工作流语义检查被权限拒绝，改为 js-yaml 解析加逐项核对动作的输入项；另一处想做的对照实验上一轮也被拒，均未再尝试。

## 总结

### 做成的

- 第一件（分支 `feat/harness-state-docs-check`，990d2aa）：现状文档闸改用 markdownlint，缺省只提示、可逐项设为拦截；仓外甲 0 处、乙 74 处，两者缺省退 0；`pnpm check` 退 0、971 条。
- 第二件（分支 `feat/harness-catalog-state-docs`）：相对 master 三笔提交 b96a895（能力目录额外来源、去掉非公共系列名）、a409d87（现状文档闸）、b28e394（改用 markdownlint、缺省只提示）。`pnpm check` 退 0、974 条。
  - 对使用者的变化：`dc-harness catalog` 新增 `--config`、环境变量 `DC_HARNESS_CATALOG_CONFIG` 与缺省配置文件，未配置时输出不变；`dc-harness check` 新增现状文档闸，缺省只打印提示、退出码不受影响，`stateDocs` 可逐项开关、调上限、设为拦截；harness 新增运行时依赖 markdownlint（MIT）。均为向后兼容的新增，不是破坏性变更。
- 第三件（master，b13d756）：新增 Check 工作流；全新克隆里逐条执行都成功。

### 等用户做的

- 审阅分支 `feat/harness-catalog-state-docs`，决定合并与发版（推送、发版未做，需另行授权）。两条旧功能分支已被它包含，确认后可删。
- 推送 master 后 Check 工作流才会第一次在 GitHub 上跑，本地只模拟到 macOS + Node 22；第一次运行结果请看一眼。
- 是否把 harness 的 Node 下限抬到 22（Node 18、20 都已停止维护）；抬了就能把 markdownlint 升到最新版。

### 供用户知道的（不处理也不影响本批结果）

- 许可证清单里 `commander` 一项显示 Unknown，是某个传递依赖的包清单没写许可证字段；其余为 MIT、Apache-2.0、ISC、BSD、BlueOak、0BSD。
- 只改 Markdown 的提交不触发 Check，但展示应用的测试会读各包 README；只改 README 的提交不会被自动验证。
- 本机 pnpm 12 安装时会拦一些依赖的安装脚本并以退出码 1 结束（包已装好）；CI 用的 pnpm 10 同样拦，但退出码 0。
