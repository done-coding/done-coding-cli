---
id: q7m2xk
title: done-coding-catalog 的 description 不再引导提 issue
modules: [harness]
created: 2026-11-30
source: 用户 2026-11-30 要求；核对 v4g0vc 时发现 22e5ed1 只改了正文、漏了 description
after: ""
---

# done-coding-catalog 的 description 不再引导提 issue

## 任务

| 项 | 状态 | 交付 sha |
| --- | --- | --- |
| `packages/cli-skills/skills/done-coding-catalog/SKILL.md` 第 3 行 description 末句 `— or to a seam + issue when something is missing.` 改为 `— or to a seam recorded in the gap table when something is missing.` | 已完成 | b2a5fcd |
| 收口：快照、归档、治理检查 | 已完成：`modules/harness/SNAPSHOT.md` 已写明「有缺口只记缺口表并告诉用户」，与改后一致，无需改 | 本归档 commit |

## 进度

- 2026-11-30：核对 cli-skills 里引导会话主动提 issue 的说法：两个 skill 正文已在 22e5ed1 改掉；只剩本句 description，改掉。`cli-harness` description 里的「给 <仓名> 提 issue / 反馈给 <仓名>」是列用户的说法、用于触发，保留。
- 检查：cli-skills 测试 16 例全过，build 过；`pnpm gov:lists` / `gov:check` 退 0。只改了 SKILL.md 文本，没有代码改动，未跑 eslint。
- 已发布的 `@done-coding/cli-skills` 0.10.1 仍是旧文案（正文第 8、48 行也还在引导提 issue），要等本分支合入并发版后才生效。未 push、未发版。
