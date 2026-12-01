---
id: whbs5i
title: pnpm test 纳入展示应用用例；发布内容去掉私有包系列
modules: [showcase, harness]
created: 2026-12-01
source: 用户 2026-12-01 交代的两件事（无人值守）
after: ""
---

# pnpm test 纳入展示应用用例；发布内容去掉私有包系列

独占：共享骨架根 `package.json`（第一件改 `test` / `check` 脚本）。

## 任务

| 项 | 达标标准 | 状态 | 交付 sha |
| --- | --- | --- | --- |
| 1. `pnpm test` 跑到 `apps/showcase` 的用例；`check`、文档同步 | `pnpm test` 退 0、通过 959 条（改前 904）；展示应用一条断言改坏时 `pnpm test` 非 0、还原后 0；`pnpm check` 退 0；治理检查通过 | 已完成 | 6eff7f1 |
| 2. 发布内容不再出现私有包系列（新分支，不合进 master） | 分支上 `git grep -lIE 'done-creating\|done_creating' -- packages apps` 为空；有用例证明虚构名字的非公共系列能经注册表或配置进入能力目录输出；`pnpm check` 退 0、不少于 959 条 | 已完成（分支 `feat/catalog-no-private-series`，未合进 master） | 36a1be0 |

## 进度

- 第一件，改前：`pnpm test` 退 0、通过 904 条；把 `apps/showcase/publish.test.mjs` 第 166 行断言改坏后 `pnpm test` 仍退 0（标准不成立）。
- 第一件，改后：根 `test` 改为 `lerna run test --stream -- --run && pnpm -F @done-coding/showcase test`；`check` 去掉末尾重复的 showcase test。断言改坏时 `pnpm test` 退 1（`1 failed | 54 passed`），还原后退 0、通过 959 条（约 48 秒）；`pnpm check` 退 0、959 条，构建后无脏文件。`test:changed` 经 pnpm 工作区本就能选中 `apps/showcase`，不用改。改了 `AGENTS.md`、`MODULES.md` 里「`pnpm test` 不含 `apps/showcase`」「check 另跑 showcase test」的说法。

- 第二件，改前：`git grep -lIE 'done-creating|done_creating' -- packages apps` 命中 `packages/cli-skills/skills/done-coding-catalog/SKILL.md`、`packages/harness/README.md`、`packages/harness/src/core/catalog.ts`；测试里的非公共系列用的是仿照该系列起的 `@acme-creating`。
- 第二件，改后（分支上）：上面的 grep 输出为空、退 1。能力目录新增「额外来源」配置（`~/.done-coding/harness/catalog/config.json`，`DC_HARNESS_CATALOG_CONFIG` / `--config` 可改；`sources[]` = 作用域 + 可选源 / 包名 / 系列名），未配置时行为不变；注册表那条路不变（本就收任意名字的本机仓）。新增 3 条用例：虚构的 `@nimbus-works` 经配置进入目录输出、公共部分与不配置时逐项相等、`--offline` 不读额外来源；没写 repository 时的系列归属；配置文件缺省缺失 / 显式缺失 / 格式错误。注册表一条路由已有用例覆盖，夹具改用虚构的 `@orbit-lab`。harness 81 例、cli-skills 16 例全过；harness eslint 无错误（剩 8 条警告都在未改的文件里）；`pnpm check` 退 0、通过 962 条，构建后无脏文件。实跑构建后的 `dc-harness catalog`：`--offline --config` 提示额外来源未读；`--config` 指向不存在 / 格式错误的文件退 1 并写明原因；源不通时 `--check` 列出该作用域的读取失败并退 1。
- 切回 master 后重建了 harness 产物（`gov:lists` / `gov:check` 用的是它），未带分支代码。

## 自定事项

- 额外来源配置放在使用者级（`~/.done-coding/harness/catalog/`），与仓库注册表、create 的本机模板指针同层，不放项目级配置：要登记的是「这台机器上的人能用哪些私有系列」，不随某个项目走。
- 检索作用域时先用官方源认的 `scope:<名>` 限定词，没有结果再按作用域名检索并按前缀过滤；源不支持检索的，用 `packages` 直接列包名。
- 额外来源的读取失败计入「清单读取失败」（`--check` 退 1），不改变 npm 比对状态；`--offline` 时不读。
- 额外来源的包按 repository 归系列时，地址不限 GitHub（取地址末两段）；没写 repository 的归 `series`，缺省为作用域名。
- 技能里写明：缺哪个作用域告诉用户由用户补配置，会话不自行写配置。
- 技能 description 里同一句还点了一个私有模板仓的名字，同一处改写时一并去掉（改为「project and module templates」）。
- cli-skills 测试里检查「技能不内嵌包清单」的正则原来只认两个作用域，改为认任意作用域，约束只会更严。
- 分支上 harness 快照里的测试条数 78 改为 81。

- 展示应用不并进 lerna 的 `packages`（那会让 `lerna version` 把它当成要定版本的包），改为在根 `test` 里 lerna 之后接着跑它。

## 总结

### 做成的

- 第一件（master，6eff7f1）：`pnpm test` 在 lerna 聚合 `packages/*` 之后接着跑 `apps/showcase` 的 test；`check` 去掉重复的一段；`AGENTS.md`、`MODULES.md` 同步。实测：`pnpm test` 退 0、959 条（改前 904）；展示应用断言改坏时退 1、还原后退 0；`pnpm check` 退 0；治理检查、指令检查退 0。
- 第二件（分支 `feat/catalog-no-private-series`，36a1be0，未合并）：发布内容不再出现非公共系列名；能力目录新增额外来源配置。实测见进度；`pnpm check` 退 0、962 条。
  - 对使用者变了什么：`dc-harness catalog` 多了 `--config` 选项、`DC_HARNESS_CATALOG_CONFIG` 环境变量和缺省配置文件 `~/.done-coding/harness/catalog/config.json`；没有这个文件时输出与之前一致。done-coding-catalog 技能的兜底查法不再写死某个私有作用域，改为查目录与配置里出现过的作用域，私有系列要么克隆并登记注册表，要么写进配置，否则技能不会去找它。README 的 catalog 一节改写并新增「配置额外来源」。
  - 是否破坏性：不是。命令、选项、输出格式、JSON 结构都只增不改；提交类型为 `feat`。
  - 配置口子怎么用：在 `~/.done-coding/harness/catalog/config.json` 写 `{ "sources": [{ "scope": "@你的作用域", "registry": "https://你的源" }] }`；源不支持检索就加 `"packages": [...]`；包没写 repository 时用 `"series"` 指定系列名。也可 `dc-harness catalog --config <文件>` 临时指定。

### 等用户做的

- 审阅分支 `feat/catalog-no-private-series`，决定是否合并与何时发版（推送、发版未做，需另行授权）。

### 供用户知道的（不处理也不影响本批结果）

- 那个私有模板仓的名字仍出现在发布内容里：`packages/cli-skills/skills/module-generate/SKILL.md` 第 47、140 行，以及 `packages/harness/__tests__/code-gates.test.ts` 的夹具字符串。本批的检查命令不覆盖它，没动。
- 已发布的 cli-skills / cli-harness 旧版本里仍有非公共系列名，合并发版后新版本才不带；旧版本是否处理（npm 不能改已发布内容）由你定。
- `test:changed` 只按依赖关系选包：只改了某个包的 README 时不会选中 `apps/showcase`，而展示应用会读各包 README。
- `npx tsc --noEmit -p packages/harness` 在 `src/handlers/issue.ts:75` 有一条改动前就有的类型错误，vite 构建不受影响。
- `--installed` 只在 npm 未比对时按作用域补列；npm 比对成功但某个额外来源读取失败时，该作用域下的依赖不会补列（`--check` 会报出读取失败）。
