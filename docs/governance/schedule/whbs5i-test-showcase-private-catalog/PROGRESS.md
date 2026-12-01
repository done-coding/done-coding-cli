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
| 1. `pnpm test` 跑到 `apps/showcase` 的用例；`check`、文档同步 | `pnpm test` 退 0、通过 959 条（改前 904）；展示应用一条断言改坏时 `pnpm test` 非 0、还原后 0；`pnpm check` 退 0；治理检查通过 | 已完成 | 本 commit |
| 2. 发布内容不再出现私有包系列（新分支，不合进 master） | 分支上 `git grep -lIE 'done-creating\|done_creating' -- packages apps` 为空；有用例证明虚构名字的非公共系列能经注册表或配置进入能力目录输出；`pnpm check` 退 0、不少于 959 条 | 进行中 | |

## 进度

- 第一件，改前：`pnpm test` 退 0、通过 904 条；把 `apps/showcase/publish.test.mjs` 第 166 行断言改坏后 `pnpm test` 仍退 0（标准不成立）。
- 第一件，改后：根 `test` 改为 `lerna run test --stream -- --run && pnpm -F @done-coding/showcase test`；`check` 去掉末尾重复的 showcase test。断言改坏时 `pnpm test` 退 1（`1 failed | 54 passed`），还原后退 0、通过 959 条（约 48 秒）；`pnpm check` 退 0、959 条，构建后无脏文件。`test:changed` 经 pnpm 工作区本就能选中 `apps/showcase`，不用改。改了 `AGENTS.md`、`MODULES.md` 里「`pnpm test` 不含 `apps/showcase`」「check 另跑 showcase test」的说法。

## 自定事项

- 展示应用不并进 lerna 的 `packages`（那会让 `lerna version` 把它当成要定版本的包），改为在根 `test` 里 lerna 之后接着跑它。
