---
id: iasw7u
title: pnpm 12 装进项目退出码 1：README 写明 --allow-build
modules: [dex, showcase]
created: 2026-11-30
source: 需求池 d3f6t7；用户 2026-11-30 定：不改包结构，在 README 写明 pnpm 安装时放行
after: ""
---

# pnpm 12 装进项目退出码 1：README 写明 --allow-build

## 目标

用 pnpm 12 把 done-coding 装进项目时，被拦的安装脚本会让命令以退出码 1 结束。用户定：不拆 cli-dex、不改包结构，只在 done-coding 的 README 写明怎么放行。

## 任务

| 项 | 状态 | 交付 sha |
| --- | --- | --- |
| 实测 pnpm 12 各安装方式的退出码与 `--allow-build` 效果 | 已完成 | dd637a1（结果写在提交说明与下方进度） |
| `packages/cli/README.md` 安装一节补 pnpm 说明 | 已完成 | dd637a1 |
| 收口：快照、归档、治理检查 | 已完成：`modules/dex/SNAPSHOT.md` 补安装一条 | 本归档 commit |

## 边界

- 只改 README，不改 `packages/cli` 的代码与 `package.json`。README 按 `MODULES.md` 属 showcase（各包 README），但所在目录 `packages/cli` 是共享骨架，本批独占 `packages/cli/README.md` 至归档。
- 不 push、不发版；README 随下次 done-coding 发版才出现在 npm 页面。

## 进度

- 2026-11-30：立单。
- 2026-11-30：实测（pnpm 12.15.0，官方源 registry.npmjs.org，done-coding 0.24.4，临时目录）：
  - 项目内 `pnpm add done-coding`：235 个包装好、`done-coding --version` 正常，但报 `ERR_PNPM_IGNORED_BUILDS`、退 1；被拦 `done-coding`（postinstall 只打印使用提示）、`@google/genai`（preinstall 为 `echo` 空操作）、`protobufjs`（postinstall 只检查依赖方的版本写法）。
  - 加 `--allow-build=done-coding --allow-build=@google/genai --allow-build=protobufjs`：退 0，三个脚本执行完成。用 `!` 前缀拒绝三者同样退 0。
  - `pnpm add -g done-coding`（隔离的 `PNPM_HOME`）：只提示「Ignored build scripts」，退 0；加放行参数也退 0。
  - 本机 pnpm 默认源为 npmmirror，当时还没同步 cli-dex 0.3.3，装 0.24.4 会解析失败；与本批无关，未处理。
- `dd637a1`：README 安装一节补说明与放行命令，注明全局安装无需参数。用户提的参数名 `--allow-publid` 在 pnpm 12 里不存在，查 `pnpm add --help` 实际为 `--allow-build`。
- 检查：`prettier --check packages/cli/README.md` 通过；showcase 测试 55 例全过（它会读各包 README 导出）。README 之外没有代码改动，所以没跑 eslint 和 build。`pnpm gov:lists` / `gov:check` 退 0。
- 未 push、未发版；npm 页面要等下次 done-coding 发版才会显示这段说明。
