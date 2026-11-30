---
id: kcxpp3
title: dc-harness lists/issue 覆盖使用自有生成器的仓的清单格式
modules: [harness]
created: 2026-10-27
dropped: 用户 2026-11-30 决定不做：目前没有实际受影响的使用场景，判为非当前需求；真遇到时由用户重新提出
dropped_at: 2026-11-30
---

## 需求

有的仓不用 dc-harness 的清单格式，而是用自己的生成器维护治理清单（例如标题式的 `MODULES.md` 与清单，由仓内脚本重生成），并在本仓规则里写明不得混用别的生成器覆盖清单。

在这样的仓上：

- `dc-harness lists` 会按 dc-harness 自己的格式重写全部五份清单（BACKLOG / SCHEDULE / ARCHIVE-DONE / DROPPED / ISSUE），把该仓的清单改坏；
- `dc-harness issue` 向它提单时会重生成其 `ISSUE.md`，同样改成 dc-harness 的格式。

需要：dc-harness 在写清单之前能知道目标仓用的是自有生成器，并且不覆盖它的清单。

## 复现

1. 准备一个治理目录：清单由仓内自有脚本生成、格式与 dc-harness 不同，规则文件里声明了不得用其他生成器覆盖。
2. 跑 `dc-harness lists --dir docs/governance`：五份清单全部被改写成 dc-harness 格式。
3. 用 `dc-harness issue <该仓>` 提一条：该仓 `ISSUE.md` 被改写成 dc-harness 格式。

## 可选做法（供分诊参考）

- 写清单之前先探测目标仓是否声明了自有生成器（例如配置标记，或约定位置存在生成脚本）；声明了就拒绝写入，或改为调用该仓的生成器。
- `dc-harness issue` 同样遵守：只写 issue 正文，清单交由目标仓自己的生成器重生。

## 已解决的部分

- 领域表不在默认位置导致 `check` 误报「未登记领域」：已可用 `.done-coding/harness/governance/config.json` 的 `domains` 指向该仓的领域表，不在本条范围内。
