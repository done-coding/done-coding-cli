# 领域模块目录（MODULES）

> 文档定位：设计视图 · 回答「有哪些领域、各自代码住哪儿」；现状见 `SNAPSHOT.md`。
> 划分口径 = `harness-workspace` §一 物理单元 → 领域映射：物理单元为 `packages/*`（git 跟踪）；
> 聚合容器（`cli` / `mcp` / `cli-skills` / `dex` 的工具扩展）骨架与切片分两层归属。
> **新增包 / 某包补了前端视图等新落点 ⇒ [MUST] 同批改本表**（新落点并入原领域，不另立）。

## 垂直 · 业务领域

| 领域        | 落点                                                                                                                                                          | 职责                                                                     | 验证命令 | 依赖 |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------ | --- | --- |
| `ai`        | `packages/ai`                                                                                                                                                 | **已下线**（2026-10-02 批次 mhzjan 退役删除，对话改用 `dex`）            | 无（已下线，包已删除） | 无 |
| `cc-switch` | `packages/cc-switch`                                                                                                                                          | Claude Code 路由 / profile 切换                                          | `pnpm -F "@done-coding/cli-cc-switch..." run build && pnpm -F @done-coding/cli-cc-switch test --run` | `utils`、`inject`（`vite.config.ts` 用它做构建注入） |
| `component` | `packages/component`                                                                                                                                          | 组件生成（基于 generator 的具名批次实例）                                | `pnpm -F "@done-coding/cli-component..." run build && pnpm -F @done-coding/cli-component test --run` | `generator`、`utils`、`inject`（`vite.config.ts` 用它做构建注入） |
| `config`    | `packages/config`                                                                                                                                             | 工程化配置下发                                                           | 无（没有测试文件）；改后至少跑 `pnpm -F "@done-coding/cli-config..." run build` | `utils`、`inject`（`vite.config.ts` 用它做构建注入） |
| `create`    | `packages/create` · `mcp/src/handlers/create.ts` · `cli-skills/skills/create-done-coding/`                                                                    | 从模板创建项目                                                           | `pnpm -F "create-done-coding..." -F "@done-coding/cli-mcp..." run build && pnpm -F create-done-coding -F @done-coding/cli-mcp test --run`（MCP 的 create handler 在 mcp 包里，随 mcp 的测试跑） | `utils`、`template`、`git`、`inject`（`vite.config.ts` 用它做构建注入） |
| `dex`       | `packages/dex`（除 `src/extensions/generator.ts` 切片）                                                                                                       | Dex 编码智能体（pi-coding-agent 集成层 + cc-switch 配置导入）            | `pnpm -F "@done-coding/cli-dex..." run build && pnpm -F @done-coding/cli-dex test --run` | `cc-switch`（导入其配置）、`utils`、`inject`（`vite.config.ts` 用它做构建注入） |
| `extract`   | `packages/extract`                                                                                                                                            | 信息提取                                                                 | 无（没有测试文件）；改后至少跑 `pnpm -F "@done-coding/cli-extract..." run build` | `template`、`utils`、`inject` |
| `generator` | `packages/generator` · `mcp/src/handlers/{generator,templates}.ts` · `cli-skills/skills/{cli-generator,module-generate}/` · `dex/src/extensions/generator.ts` | 通用具名批次生成 + assemble 组装 + tree 模块生成（content-free 机制层）  | `pnpm -F "@done-coding/cli-generator..." -F "@done-coding/cli-mcp..." -F "@done-coding/cli-skills..." -F "@done-coding/cli-dex..." run build && pnpm -F @done-coding/cli-generator -F @done-coding/cli-mcp -F @done-coding/cli-skills -F @done-coding/cli-dex test --run`（切片分在 mcp、cli-skills、dex 三个包里）。跨仓回归另跑 `DC_TEMPLATE_HUB=<模板仓检出根目录> pnpm test:hub`（只读模板仓，在临时目录比对） | `template`、`utils`、`inject`（`vite.config.ts` 用它做构建注入） |
| `git`       | `packages/git`                                                                                                                                                | git 跨平台操作                                                           | 无（没有测试文件）；改后至少跑 `pnpm -F "@done-coding/cli-git..." run build` | `utils`、`inject`（`vite.config.ts` 用它做构建注入） |
| `harness`   | `packages/harness` · `cli-skills/skills/{cli-harness,done-coding-catalog}/`                                                                                   | harness-workspace 治理工具化（清单 / 闸 / 跨仓 issue；scope 仓库注册表；能力目录） | `pnpm -F "@done-coding/cli-harness..." -F "@done-coding/cli-skills..." run build && pnpm -F @done-coding/cli-harness -F @done-coding/cli-skills test --run`（skill 切片在 cli-skills 包里） | `utils`、`inject`（`vite.config.ts` 用它做构建注入） |
| `inject`    | `packages/inject`                                                                                                                                             | 信息（JSON）注入                                                         | 无（没有测试文件）；改后至少跑 `pnpm -F "@done-coding/cli-inject..." run build` | `utils` |
| `mrm`       | `packages/mrm`                                                                                                                                                | **已下线**（2026-10-02 批次 mhzjan 退役删除，模型切换改用 `cc-switch`）  | 无（已下线，包已删除） | 无 |
| `publish`   | `packages/publish`                                                                                                                                            | 项目发布命令（面向使用方项目，≠ 本仓发版）                               | 无（没有测试文件）；改后至少跑 `pnpm -F "@done-coding/cli-publish..." run build` | `utils`、`inject`（`vite.config.ts` 用它做构建注入） |
| `template`  | `packages/template`                                                                                                                                           | 模板预编译                                                               | `pnpm -F "@done-coding/cli-template..." run build && pnpm -F @done-coding/cli-template test --run` | `utils`、`inject`（`vite.config.ts` 用它做构建注入） |

## 垂直 · 平台领域

| 领域         | 落点                                           | 职责                                                | 验证命令 | 依赖 |
| ------------ | ---------------------------------------------- | --------------------------------------------------- | --- | --- |
| `utils`      | `packages/utils`                               | 全包共享技术件（命令构建 / 安全路径 / 交互 / 输出） | `pnpm -F "@done-coding/cli-utils..." run build && pnpm -F @done-coding/cli-utils test --run` | 无 |
| `mcp`        | `packages/mcp`（除各领域 handler 切片）        | MCP server 骨架（server-agnostic 注册与传输）       | `pnpm -F "@done-coding/cli-mcp..." run build && pnpm -F @done-coding/cli-mcp test --run` | `create`、`generator`（handler 切片注册进骨架，测试引用 cli-generator）、`utils`、`inject`（`vite.config.ts` 用它做构建注入） |
| `cli-skills` | `packages/cli-skills`（除 `skills/<x>/` 切片） | Agent Skills 聚合与安装器骨架                       | `pnpm -F "@done-coding/cli-skills..." run build && pnpm -F @done-coding/cli-skills test --run` | `utils`、`inject`（`vite.config.ts` 用它做构建注入） |
| `showcase` | `apps/showcase` · 根与各包 README | 使用者文档与内容产物导出（本地验收，供站点接入） | `pnpm -F @done-coding/showcase test` | 无 |

全量验证：`pnpm check`（lint、全部构建、治理检查、`pnpm test`，约 70 秒），不连库。只跑测试：`pnpm test`（全部不起浏览器、不起服务的测试：lerna 聚合 `packages/*` 各包单测，再跑 `apps/showcase` 的 test，约 50 秒），依赖各包已有构建产物，改了被依赖的包先 `pnpm -r run build`。只跑相对远端 master 改到的包及依赖它的包：`pnpm test:changed`（同样依赖已有构建产物；只改了仓根文件时它不选任何包，跑 `pnpm test`）。模板仓跨仓回归 `pnpm test:hub` 不在全量里，见 generator 一行。

## 共享骨架（不属任何领域；批次触及 [MUST] 在 `PROGRESS.md` 声明独占）

`packages/cli`（`DC` 主命令聚合注册）· 根 `package.json` · `pnpm-lock.yaml` · `pnpm-workspace.yaml` · `lerna.json` · `.github/workflows/`

## 横向领域（[MUST NOT] 进批次 `modules`）

| 领域             | 串行写点                                                            |
| ---------------- | ------------------------------------------------------------------- |
| 调度 · `release` | `lerna publish`（版本 bump + tag 只能一个写者）；正式发版需当轮单独授权（预发布由会话自己走，见仓根 `AGENTS.md`「发布」） |
