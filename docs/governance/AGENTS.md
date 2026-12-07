# 治理文件维护规则

> 只在改本目录下的文件时适用。

- 需求条目：`backlog/<6位base36>-<slug>.md`，frontmatter 有 `id`、`title`、`modules`、`created`、`parent`；`modules` 取自 `MODULES.md` 的领域名。
- 批次：`schedule/<6位base36>-<slug>/`，里面是 `PROGRESS.md` 和条目文件；`PROGRESS.md` 的 frontmatter 有 `id`、`title`、`modules`、`created`、`source`、`after`。
- 判不做的条目 `git mv` 到 `dropped/`，写上 `dropped: <理由>` 和 `dropped_at: <日期>`；做完的条目删除；做完的批次整目录 `git mv` 到 `archive/`，只留 `PROGRESS.md`。
- `BACKLOG.md`、`SCHEDULE.md`、`ARCHIVE-DONE.md`、`DROPPED.md`、`ISSUE.md` 是生成的清单，[MUST NOT] 手改。改了条目或批次后，同一次提交里运行 `dc-harness lists --dir <本目录>` 重新生成，并运行 `dc-harness check --dir <本目录>`。
- 快照只写当前事实，覆盖更新，不留历史。

## 本仓约定

- 调度领域 `release` 是横向的发版串行点（PR 合入 `release` 分支后由 CI `oidc-release.yml` 执行 lerna publish），[MUST NOT] 写进条目的 `modules`；正式发版需当轮单独授权（预发布由会话自己走，见仓根 `AGENTS.md`「发布」），承接会话一次性，不常驻。
- 批次串用 `after:` 串起；`after` 悬空、分叉或成环，`pnpm gov:check` 报违规。
- `issue/` 是外部反馈收件箱，分诊由用户触发：读全部正文、实测定位后，当轮移入批次（补 `modules`）、`backlog/` 或 `dropped/` 并重生成清单；[MUST NOT] 批次会话顺手分诊。
