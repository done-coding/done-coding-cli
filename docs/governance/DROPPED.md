# 判不做 / 已过期（DROPPED）

> 文档定位：快照型清单 · **[MUST] 由 `scripts/governance-lists.py` 重生成，[MUST NOT] 手工维护**
> **[MUST NOT] 直接删条目**——删掉会丢「为什么不做」，而那正是防同一需求反复被提的东西。

共 **19** 条。

| id | 标题 | 判不做理由 | 文件 |
|---|---|---|---|
| `106cku` | generator 声明 cli-inject@workspace:0.6.3 与仓内 0.6.6 不符，全新 pn | 误报：本机 master 落后 origin/master 两笔发布提交（060cfc5、cbec4c9），远端 | [106cku-generator-inject-workspace-spec.md](dropped/106cku-generator-inject-workspace-spec.md) |
| `1931wd` | 归档清单头部缺「不保证是现状」的提示 | 用户 2026-11-29 决定整批废弃：此前由各会话自行投递的 issue 不再处理（该投递方式已停用）；未逐 | [1931wd-archive-list-not-current-notice.md](dropped/1931wd-archive-list-not-current-notice.md) |
| `5pmb5g` | dc-harness 三闸：未跟踪的新文件不被检查（恒绿）；另有方向、__all__、骨架 public 分测试、读 | 用户 2026-11-29 决定整批废弃：此前由各会话自行投递的 issue 不再处理（该投递方式已停用）；未逐 | [5pmb5g-harness-gates-pilot-feedback.md](dropped/5pmb5g-harness-gates-pilot-feedback.md) |
| `63f7dw` | 导出内容产物到组织站（nav.json 结构已定义） | 已由 9584e89、1558540 实现，2026-11-06 组织站已用真实产物发布验证 | [63f7dw-site-content-export.md](dropped/63f7dw-site-content-export.md) |
| `6av5rn` | 提 issue 时目标填目录不提示改用注册表仓名 | 用户 2026-11-29 决定整批废弃：此前由各会话自行投递的 issue 不再处理（该投递方式已停用）；未逐 | [6av5rn-issue-target-prefer-registry-name.md](dropped/6av5rn-issue-target-prefer-registry-name.md) |
| `7ro00l` | 模块模板探测合并多层，tree build 碎片根只取最近一层——项目层有 templates 时全局层模板列得出却 | 用户 2026-11-30 决定不做：只在项目层与全局层同时放模块模板时出现，且可把模板复制或软链进项目层绕开， | [7ro00l-tree-fragment-root-layer-mismatch.md](dropped/7ro00l-tree-fragment-root-layer-mismatch.md) |
| `bjpfyu` | npm deprecate @done-coding/cli-ai / cli-mrm（文案指向 dex / cc- | 用户 2026-11-30 决定不做：不是开发工作，两包已从 done-coding 移除；需要时由用户用自己的 | [bjpfyu-npm-deprecate-cli-ai-mrm.md](dropped/bjpfyu-npm-deprecate-cli-ai-mrm.md) |
| `dhokbr` | tree 基座版本闸支持非 npm 基座（如 Python fastapi） | 用户 2026-11-30 决定不做：2026-11-08 退回需求池时写明的重新下发条件至今未出现，用户此前也 | [dhokbr-tree-non-npm-base-version.md](dropped/dhokbr-tree-non-npm-base-version.md) |
| `ehzjoy` | generator tree 产物目录整级所有权，不能与手写文件混住（需 recipe preserve 共存声明） | 用户 2026-11-30 决定不做：2026-11-08 退回需求池时写明的重新下发条件至今未出现，用户此前也 | [ehzjoy-tree-output-preserve-handwritten.md](dropped/ehzjoy-tree-output-preserve-handwritten.md) |
| `fxybmi` | 全局 done-coding 0.23.3 的 generator tree 渲染碎片时报 assignWith i | 已修复：cli-generator 0.5.0 起钉 lodash.template 4.5.0；2026-11 | [fxybmi-generator-tree-assignwith.md](dropped/fxybmi-generator-tree-assignwith.md) |
| `gl1ytl` | generator tree 的页面级碎片与模板级碎片共用 fragmentRoot，recipe 专属碎片无处安放 | 用户 2026-11-30 决定不做：2026-11-08 退回需求池时写明的重新下发条件至今未出现，用户此前也 | [gl1ytl-fragment-root-page-template-layering.md](dropped/gl1ytl-fragment-root-page-template-layering.md) |
| `h3mdcb` | generator tree check 比对的模块模板没有版本锁定，分不清手改与模板更新 | 按原则关：模板实例化后不回灌、不加版本追踪机制（用户 2026-11-17 定，总协调转达） | [h3mdcb-tree-check-unpinned-template.md](dropped/h3mdcb-tree-check-unpinned-template.md) |
| `kcxpp3` | dc-harness lists/issue 覆盖使用自有生成器的仓的清单格式 | 用户 2026-11-30 决定不做：目前没有实际受影响的使用场景，判为非当前需求；真遇到时由用户重新提出 | [kcxpp3-respect-repo-own-list-generator.md](dropped/kcxpp3-respect-repo-own-list-generator.md) |
| `pgb9y6` | check 增加公开仓的内部信息扫描 | 用户 2026-11-29 决定整批废弃：此前由各会话自行投递的 issue 不再处理（该投递方式已停用）；未逐 | [pgb9y6-public-surface-scan.md](dropped/pgb9y6-public-surface-scan.md) |
| `sd8tt8` | 已发布 generator 解析到 lodash.template 4.18.0，渲染时报 assignWith i | 本机环境问题：lodash.template 4.18.0（2026-03-31 发布）有缺陷，次日 4.18. | [sd8tt8-generator-lodash-template-range.md](dropped/sd8tt8-generator-lodash-template-range.md) |
| `t8fyan` | 归档清单没有时间顺序，找不到某领域最近交付的批次 | 用户 2026-11-29 决定整批废弃：此前由各会话自行投递的 issue 不再处理（该投递方式已停用）；未逐 | [t8fyan-archive-list-time-order.md](dropped/t8fyan-archive-list-time-order.md) |
| `v6ajou` | create 生成的 template.lock.json 记录本机模板仓绝对路径 | 用户 2026-11-29 决定整批废弃：此前由各会话自行投递的 issue 不再处理（该投递方式已停用）；未逐 | [v6ajou-template-lock-local-path.md](dropped/v6ajou-template-lock-local-path.md) |
| `wf2exf` | create 没有按 template.lock.json 升级已生成应用的命令 | 按原则关：模板实例化后不回灌、不加版本追踪机制（用户 2026-11-17 定，总协调转达） | [wf2exf-create-upgrade-from-lock.md](dropped/wf2exf-create-upgrade-from-lock.md) |
| `xf85fi` | generator 没有以 OpenAPI 文档为输入的生成能力，生成调用层只能各仓接外部工具 | 用户 2026-11-29 决定整批废弃：此前由各会话自行投递的 issue 不再处理（该投递方式已停用）；未逐 | [xf85fi-generator-openapi-input.md](dropped/xf85fi-generator-openapi-input.md) |
