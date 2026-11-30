---
id: hghb0q
title: 现行文档与脚本只认依赖：去掉对本机其他仓的引用与缺省的兄弟目录
modules: [harness, cli-skills, showcase]
created: 2026-11-29
source: 用户 2026-11-29 定：各仓只认依赖，不感知本机其他仓；历史记录不处理，现行内容要处理
after: ""
---

# 现行文档与脚本只认依赖：去掉对本机其他仓的引用与缺省的兄弟目录


## 目标及为什么

本仓的现行内容只认依赖：可以写包名、版本、公开地址；不点名本机上的其他仓，不引用只存在于本机的决定编号或文档，不写本机目录路径。

为什么：用户 2026-11-29 定，各仓只认依赖，不需要知道本机还有哪些仓。现行文档会被以后的会话读到并照着做，所以要清；历史记录只是记当时的事，不清。

## 判定口径

算问题的：

- 点名本机其他仓的目录名（`done-coding-*`、`done-creating-*`、`business-*`），或用「总协调」「blueprint」及其决定编号、端口段表作依据。
- 本机路径：`~/Documents/code/…`、`../<别的仓>` 这类写法，包括代码里的缺省值。
- 规则里要求本仓会话去别的仓做事（提 issue、改文件、要回执）。

不算问题的：

- 写进本仓依赖清单的包名与版本。
- 公开可访问的地址（公开的代码仓、站点、包页）。
- 本身就是查这类泄漏的检查代码里出现的匹配串。

拿不准的：留着，在本单「进度」里列出来并写一句理由，由用户定。

## 不处理

- `docs/governance/archive/`、`docs/governance/dropped/` 与对应的两份清单：历史记录。
- 更新日志（`CHANGELOG.md`）：已发布的历史。

## 做法口径

- 现行文档里的点名：能改成「需要什么能力 / 依赖哪个包哪个版本」就改；整篇靠别的仓的事才成立、要大改才能用的，按本仓规则走出口或删除，不逐句修。
- 需求池条目（`backlog/`）不能直接删：正文里的来源改写成需求本身（在什么情况下需要什么），整条已不成立的移 `dropped/` 并写理由。
- 代码里缺省的本机路径：改成只认环境变量或参数，没给时报错并说明要给什么；不换成另一个写死的路径。
- 只做这一件事。清理中发现的其他问题记进本单「进度」，不顺手改。

## 验收

- 下面的命令在排除「不处理」的目录后，剩下的每一处命中都在本单「进度」里有一句理由：

  ```bash
  git grep -InE 'blueprint|总协调|Documents/code|\.\./done-(coding|creating)-|done-creating-[a-z]|business-[a-z]+-(studio|steward|patrol)|done-coding-(forge|request|schema|x|config-ui|showcase|agent-plugins|template-hub)'
  ```

- 本仓规则要求的治理检查与所涉部分自身的检查通过；跑了哪些、没跑哪些及原因写进「进度」。

## 边界

- 不 push、不发版，每次由用户单独确认。
- 只改本仓。`scripts/regress-hub.mjs` 在仓根 `scripts/`，不属任何领域，本批独占这一个文件。
- 不升级任何依赖的版本。

## 任务

| 项 | 状态 | 交付 sha |
| --- | --- | --- |
| `scripts/regress-hub.mjs`：模板仓目录只认 `DC_TEMPLATE_HUB`，没给时报错并说明；去掉缺省的 `../done-coding-template-hub` | 已完成；根 `AGENTS.md` 对 `pnpm test:hub` 的说明同步 | 7fb9894 |
| 现行文档：`docs/BUSINESS_SNAPSHOT.md`、`packages/cli-skills/docs/BUSINESS_SNAPSHOT.md`、`packages/harness/README.md`、`docs/governance/modules/harness/SNAPSHOT.md` | 已完成 | 5d0df6a |
| `packages/cli-skills/scripts/plugin-manifests.mjs` 注释里点名市场目录仓的那一句 | 已完成 | 5d0df6a |
| 需求池条目 `kcxpp3` | 已完成：改写为需求本身，需求仍成立，留池 | cc2d44a |
| 刷新所涉快照；归档本批并过治理检查 | 已完成 | 本归档 commit |

## 进度

- 2026-11-29：立单。下面「已核对到的位置」是立单时用上面那条命令扫出来的，只是起点，不保证全；开工时请重扫。

### 已核对到的位置

- 代码：`scripts/regress-hub.mjs`（注释 1 处、缺省值 1 处）、`packages/cli-skills/scripts/plugin-manifests.mjs`（注释 1 处）。
- 现行文档：`docs/BUSINESS_SNAPSHOT.md`、`packages/cli-skills/docs/BUSINESS_SNAPSHOT.md`、`packages/harness/README.md`（随包发布）、`docs/governance/modules/harness/SNAPSHOT.md`。
- 需求池：`kcxpp3`。

说明：`packages/harness/README.md` 是随包发布的；里面若是把仓名当作命令示例里的参数，属于示例数据，可换成中性的示例名。

### 执行记录（2026-11-29）

- 开工重扫：验收命令命中与立单时一致。另用更宽的词（`dotfiles|template-hub|\.harness/|gates\.py|governance-lists|done-coding-admin|端口段|兄弟仓|兄弟目录|本机仓`）补扫，结果见下面「留着的」。
- 核实公开性（未登录访问）：`github.com/done-coding/done-coding-agent-plugins` 返回 200，是公开仓；模板仓在 gitee 公开（`gitee.com/api/v5/repos/done-coding/done-coding-template-hub` 返回 200），在 GitHub 上没有（404）；`github.com/done-coding/done-coding-forge` 返回 404。
- `7fb9894`：`scripts/regress-hub.mjs` 只认 `DC_TEMPLATE_HUB`。实测：未设 → 退 2 并提示要设成模板仓检出根目录；设成不存在的目录 → 退 2 并提示检查；设成本机模板仓检出 → 正常执行 `assemble check --all`，退 1，原因是该检出工作树里有未提交改动（`fragments/admin-app-vue3/` 下等）引起的漂移，与本批无关。
- `5d0df6a`：插件市场在叙述里不再点名，只留公开的安装命令与链接；harness README 示例仓名换成 `acme-kit` / `my-templates` / `my-config`；harness 快照去掉 `~/.dotfiles` 路径和依赖别的仓的现状描述。
- `cc2d44a`：`kcxpp3` 去掉 `from: blueprint`、点名的仓、该仓提交号与本机路径，改写为需求本身；「check 领域表位置误报」那部分已有 `domains` 配置解决，在正文注明。
- 归档 commit：`modules/harness/README.md`、`docs/governance/README.md` 里的 `~/.claude/…` 本机路径改为说明是哪个生成器；上层 `SNAPSHOT.md` 的 harness 行补一句。
- 本单 `modules` 补了 `showcase`：`packages/harness/README.md` 按 `MODULES.md` 属「根与各包 README」，归 showcase 领域。

### 验收命令剩余命中及理由（排除「不处理」目录；本单归档后自身不再计入）

- `docs/BUSINESS_SNAPSHOT.md:84`、`packages/cli-skills/docs/BUSINESS_SNAPSHOT.md:25`：插件安装命令 `/plugin marketplace add done-coding/done-coding-agent-plugins`。指向上面核实过的 GitHub 公开仓，使用者装插件必须用到，属公开地址。
- `packages/harness/README.md:214`：同一公开仓的 https 链接。

### 验收命令以外、按口径扫到但留着的（拿不准，由用户定）

- ⓐ 模板仓简称 `template-hub`：`docs/BUSINESS_SNAPSHOT.md:54`、`docs/TECH_SNAPSHOT.md:289/394/574`、`modules/create/README.md:29`、`modules/create/SNAPSHOT.md:21-22`、`modules/generator/README.md:20`、`modules/generator/SNAPSHOT.md:18/23`、`backlog/7ro00l` 第 14 行、`backlog/dhokbr` 第 12/16 行、`packages/cli-skills/skills/module-generate/SKILL.md:47/48/140/257`（随包发布）、`packages/harness/__tests__/code-gates.test.ts` 夹具里的 issue 标识。理由：模板仓在 gitee 公开，把它当模板来源写，可算公开地址；但其中有几处写的是本机怎么布置、或要别的仓做事（「本机由 template-hub 软链分发」「symlink 到 hub」「hub 侧动作」「已提 template-hub issue」），要不要改写成「模板来源 / 依赖的模板版本」，需要用户定。
- ⓑ harness 本身的功能：`issue` 向别的仓提单、`scope` 本机仓注册表、`catalog` 读注册表里本机仓的包。涉及 `packages/harness/README.md:31/140-145`、`done-coding-catalog` SKILL 第 10/25/56/63 行、`cli-harness` SKILL 第 90 行「向兄弟仓提 issue」、`docs/TECH_SNAPSHOT.md:28`、`docs/governance/README.md:16/27`、`packages/harness/src/core/catalog.ts` 注释。理由：这些是在说明包对外提供的能力，不是本仓依赖别的仓。如果「各仓不感知本机其他仓」也要约束这些功能，就是产品改动，超出本单。
- ⓒ 5 份清单文件头「由 `scripts/governance-lists.py` 重生成」，以及 `packages/harness/src/core/lists.ts` 与 `__tests__/lists.test.ts` 里的同一句。理由：这是 harness 生成的固定文案，改它要动代码和测试，还会破坏与 skill 自带生成器逐字节一致的约定；它是脚本名，不是仓名或本机路径。
- ⓓ `dotfiles` 当通用概念用：`packages/cli-skills/docs/BUSINESS_SNAPSHOT.md:41`（「如 dotfiles 软链出去的家目录配置」）、`packages/cc-switch/scripts/smoke-meta-ui.mjs` 与 `meta-ui.test.ts` 的临时目录夹具。理由：泛指一种做法或测试模拟，不是点名本机仓。
- `sibling` 命中的是 generator 原子写盘的「同级临时目录」，与本批无关。

### 清理中发现的其他问题（未改）

- `docs/BUSINESS_SNAPSHOT.md`、`packages/harness/README.md` 改动前就有 prettier 格式警告。

### 检查

- 跑了：`scripts/regress-hub.mjs`、`packages/cli-skills/scripts/plugin-manifests.mjs` 的 eslint 退 0；cli-skills 测试 16 例、harness 测试 78 例全过；cli-skills build（会运行 plugin-manifests.mjs）过；`harness instructions` 闸过（改了根 `AGENTS.md`）；regress-hub 三种情形（见上）；`pnpm gov:lists`、`pnpm gov:check` 退 0。
- 没跑：harness build（只改了 README，代码没动）；generator 测试（regress-hub 只是调用 generator，generator 本身没改）。
- 未 push、未发版。
