---
id: v4g0vc
title: 提 issue 须由用户明确要求；发布内容不再引用私有仓 blueprint（补登记）
modules: [harness]
created: 2026-11-29
source: 用户 2026-11-29 要求（「issue 必须由用户明确要求并指名目标仓才能提，会话不得自行投递」）；两笔改动当时未立批次直接提交，本单为事后补登记
after: ""
---

# 提 issue 须由用户明确要求；发布内容不再引用私有仓 blueprint

## 说明

`22e5ed1`、`82ac6a3` 两笔由一个不属于本仓的会话在 2026-11-29 直接提交到 master，没有立批次，也没有走收口。本单把它们补登记为在途批次。改动本身已在提交里；**检查、测试、快照、归档都还没做**，由本仓会话接手完成。

## 目标

- 已发布的 skill 不再指示会话自行给别的仓提 issue：缺口记进缺口表并告诉用户，用户指名目标仓时才提；未提时缺口表 issue 一列写「未提」。
- 公开发布的 skill、README、源码注释里不出现「blueprint 0041」这类本机私有仓的决定编号。

## 任务

| 项 | 状态 | 交付 sha |
| --- | --- | --- |
| `done-coding-catalog`、`cli-harness` 两个 skill 改写提 issue 的条件 | 已完成并验证 | 22e5ed1 |
| 去掉对 blueprint 的引用：上述两个 skill、`packages/harness/README.md`、`packages/harness/src/core/seams.ts`、`packages/harness/__tests__/code-gates.test.ts`（各 1 行） | 已完成并验证 | 82ac6a3 |
| 核对两笔 diff：确认 `seams.ts` 与测试文件改的只是注释 / 文字，不影响判定 | 已完成：`seams.ts` 只改 JSDoc；测试夹具标题改后缀，标题正则允许后接说明，测试仍过；`git grep blueprint -- packages` 已无命中（CHANGELOG 除外） | 22e5ed1 · 82ac6a3 |
| 所涉包检查：harness、cli-skills 的 eslint、包内 test、build | 已完成：eslint 两包 `src` 及改动的测试文件退 0；harness 78 例、cli-skills 16 例全过；两包 build 过，构建后工作树干净 | 本归档 commit |
| 刷新 `modules/harness/SNAPSHOT.md` 与上层 `SNAPSHOT.md` 对应行（如有需要） | 已完成：harness 快照补 skill 提 issue 条件、测试数 71→78；上层 harness 行补一句 | 本归档 commit |
| 归档本批，`pnpm gov:lists` / `gov:check` 通过 | 已完成 | 本归档 commit |

## 边界

- 分支：两笔已在 master（本机领先远端，未推送），本单也提交在 master。是否挪到分支、push、合并、发版由用户在本仓会话内确认。
- 只改本仓。共享骨架独占：无。
- 两笔都没有改包的版本号；发版时 lerna 会给 harness、cli-skills 定版。

## 进度

- 2026-11-29：补登记本单。登记时只跑了 `pnpm gov:lists` 与 `pnpm gov:check`，其余未跑。
- 已知情况：缺口表闸只要求 issue 一列非空，「未提」这一写法不需要改代码（见 `22e5ed1` 提交说明，未重新实测）。
- 2026-11-29：本仓会话接手收口。实测「未提」写法：临时目录里直接调 `checkSeams`，issue 列写「未提」、标注不带标识 → 无报错；issue 列留空 → 报「issue 为空」，确认无需改代码。门禁、快照、归档见任务表。未 push、未发版。
