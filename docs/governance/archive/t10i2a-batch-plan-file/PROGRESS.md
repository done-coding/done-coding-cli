---
id: t10i2a
title: 批次目录里可以放一份计划文件 PLAN.md，不算条目
modules: [harness]
created: 2026-12-07
source: 用户 2026-12-07 交代（无人值守）
after: ""
---

# 批次目录里可以放一份计划文件 PLAN.md，不算条目

## 目标及为什么

承接批次的会话在大批次里需要一处写「打算怎么做」：分几步、先后、查到的要点。这份东西由干活的一方自己写、随做随改，和批次单 `PROGRESS.md` 里的交代与进度记录分开。约定的位置是批次目录下的 `PLAN.md`，一个批次最多一份。

现在放不进去：`dc-harness` 把批次目录下除 `PROGRESS.md` 外的 `.md` 都当条目文件。要让 `schedule/<批次>/PLAN.md` 成为治理工具认得的计划文件，不算条目。

复现（`@done-coding/cli-harness` 0.7.0）：在一个能过 `check` 的治理目录里，给任一在途批次目录加一个没有 frontmatter 的 `PLAN.md`，

- `dc-harness check` 报 `元闸：schedule/<批次>/PLAN.md 缺 modules`，退 1；
- `dc-harness lists` 生成的 `SCHEDULE.md` 里该批次的条目数多 1。

## 已定事项

- 文件名固定为 `PLAN.md`，只在 `schedule/<批次>/` 下有这个含义；内容与格式不做任何要求，有没有 frontmatter 都可以。
- 计划不进归档：`archive/` 下的批次仍然只许 `PROGRESS.md`，`PLAN.md` 留在归档里照旧报收口违规。
- `backlog/` 等其他目录下的行为不变。

## 达标标准

在临时治理目录里（不动本仓的治理目录）：

1. 在途批次目录含 `PROGRESS.md` 与一个没有 frontmatter 的 `PLAN.md`：`check` 退 0；`lists` 生成的 `SCHEDULE.md` 里该批次的条目数不含它；它不影响该批次的所涉领域，也不参与并行闸的判断（`PLAN.md` 写了 `modules` 也一样）。
2. 同一批次目录再放一个没有 `modules` 的其他 `.md`：仍报缺 `modules`。
3. `archive/<批次>/` 下有 `PLAN.md`：仍报收口违规。
4. 以上各条有包内测试；包的 `README.md` 与领域快照写明这一条；`pnpm gov:check` 退 0。

改动前第 1 条不通过（见上面的复现）。

## 进度

| 条目 | 结果 | 提交 |
|---|---|---|
| 批次目录里的 `PLAN.md` 不算条目 | 达标。包内测试 96 条全过（新增 3 条，改动前这 3 条不通过）；用构建产物在临时治理目录逐条核对达标标准 1～3，结果与预期一致；包的 eslint 无错误、build 通过；`pnpm gov:check` 退 0 | ef5e55e |

## 自定事项

- 提交落在本地分支 `batch/t10i2a-batch-plan-file`，没有直接提交到 `master`。理由：会话的默认规则是在主干上先开分支；收回办法是 `git switch master && git merge --ff-only batch/t10i2a-batch-plan-file`。
- 归档批次的清单与领域计算保持原样（仍把 `PLAN.md` 当普通 `.md`），只有 `schedule/` 下的批次认计划文件。理由：单子写明归档里的 `PLAN.md` 照旧报收口违规，归档侧不改最保守。
- 「一个批次最多一份」不另加检查：文件名固定，同一目录下本来就只能有一个 `PLAN.md`；子目录里的文件工具本来就不读。

## 总结

### 做成的

- `schedule/<批次>/PLAN.md` 成为计划文件：`check` 不要求它有 `modules`，`lists` 不把它计入条目数，它的 `modules` 不进批次的所涉领域与并行闸。
- 同目录其他没有 `modules` 的 `.md` 仍报缺 `modules`；`archive/<批次>/PLAN.md` 仍报收口违规；`backlog/PLAN.md` 仍按条目处理。
- 包的 `README.md` 与领域快照已写明这一条。

### 等用户做的动作

- 发版：已安装的 `@done-coding/cli-harness` 0.7.0 仍按旧行为报错，其他仓要用上得等发布。本仓的 `pnpm gov:check` 直跑构建产物，重新构建后已生效。

### 供用户知道的

以下不处理也不影响本批结果。

- 提交在本地分支 `batch/t10i2a-batch-plan-file` 上，未推送；合回 `master` 的命令见「自定事项」。
- 归档带计划文件的批次时要先删掉 `PLAN.md`，否则收口闸报违规（这是单子定的行为）。
- `docs/governance/AGENTS.md` 对批次目录的描述（「里面是 `PROGRESS.md` 和条目文件」）没有提到计划文件；harness-workspace skill 的说明同样没提。本批没有改。
- `packages/harness/README.md` 在改动前就不符合 prettier 的格式（`prettier --check` 报告），本批没有整理。
- 包内测试文件有 8 条 eslint 警告（类型断言写法），都在本批没碰的文件里。
