# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [0.22.4-alpha.0](https://github.com/done-coding/done-coding-cli/compare/create-done-coding@0.22.3...create-done-coding@0.22.4-alpha.0) (2026-12-10)

- fix!: 各包要求 Node.js ≥ 22.19，主命令与 dex 版本不够时启动即提示 (#75) ([f9eadbd](https://github.com/done-coding/done-coding-cli/commit/f9eadbd8fdcd632991e9187850566ee11be90df6)), closes [#75](https://github.com/done-coding/done-coding-cli/issues/75)

### BREAKING CHANGES

- 不再支持 Node.js 18、20 及 22.19 以下的 22.x。在这些版本上
  done-coding 与 dex 启动即提示并退出 1；安装各包时 npm / pnpm 给出 EBADENGINE 警告。

Co-authored-by: JustSoSu <cm.soar@qq.com>
Co-authored-by: Claude Opus 5.5 <noreply@anthropic.com>

## [0.22.3](https://github.com/done-coding/done-coding-cli/compare/create-done-coding@0.22.2...create-done-coding@0.22.3) (2026-12-10)

**Note:** Version bump only for package create-done-coding

## [0.22.2](https://github.com/done-coding/done-coding-cli/compare/create-done-coding@0.22.1...create-done-coding@0.22.2) (2026-12-01)

**Note:** Version bump only for package create-done-coding

## [0.22.1](https://github.com/done-coding/done-coding-cli/compare/create-done-coding@0.22.0...create-done-coding@0.22.1) (2026-11-27)

### Bug Fixes

- **create:** 本机模板取模板仓当前分支、不联网，去掉 template.lock，临时 worktree 不再留分支 ([#66](https://github.com/done-coding/done-coding-cli/issues/66)) ([ebd9519](https://github.com/done-coding/done-coding-cli/commit/ebd9519b6e612d256736f09b4249c7c98487a31f))

# [0.22.0](https://github.com/done-coding/done-coding-cli/compare/create-done-coding@0.21.0...create-done-coding@0.22.0) (2026-11-20)

### Features

- harness 三闸试用反馈修正，generator 支持 ruff 并按真实路径判越界，create 不信过期 origin/HEAD、模板链接不越出项目 ([#64](https://github.com/done-coding/done-coding-cli/issues/64)) ([ad1da6f](https://github.com/done-coding/done-coding-cli/commit/ad1da6f0402feb6f14cc36b90b5f369e01f7f8dc))

# [0.21.0](https://github.com/done-coding/done-coding-cli/compare/create-done-coding@0.20.0...create-done-coding@0.21.0) (2026-11-17)

### Features

- harness 归属 / 引用 / 缺口表三闸与能力目录，create / generator 列模板，utils 拼音去原生依赖 ([#62](https://github.com/done-coding/done-coding-cli/issues/62)) ([46dd1c0](https://github.com/done-coding/done-coding-cli/commit/46dd1c0dcf75000e9953b4608a29e122bca17003))

# [0.20.0](https://github.com/done-coding/done-coding-cli/compare/create-done-coding@0.19.0...create-done-coding@0.20.0) (2026-11-11)

### Features

- generator 消费侧修复 + create 默认远端分支与 template.lock 出生记录 ([8344fba](https://github.com/done-coding/done-coding-cli/commit/8344fba8e89097e6217bbd98dc8b33cb7ed03a2a))

# [0.19.0](https://github.com/done-coding/done-coding-cli/compare/create-done-coding@0.18.1...create-done-coding@0.19.0) (2026-11-07)

### Features

- 组织站文档内容导出、验收问题修复与 tree 生成前校验 ([#58](https://github.com/done-coding/done-coding-cli/issues/58)) ([0236a0d](https://github.com/done-coding/done-coding-cli/commit/0236a0dfc6049d47d46501104ce65886741b6bc0))

## [0.18.1](https://github.com/done-coding/done-coding-cli/compare/create-done-coding@0.18.0...create-done-coding@0.18.1) (2026-11-04)

**Note:** Version bump only for package create-done-coding

# [0.18.0](https://github.com/done-coding/done-coding-cli/compare/create-done-coding@0.17.0...create-done-coding@0.18.0) (2026-10-24)

### Features

- **create:** 统一命令调用入口，新增 dc-create 别名；包间依赖钉死版本成文 ([#48](https://github.com/done-coding/done-coding-cli/issues/48)) ([219b4bb](https://github.com/done-coding/done-coding-cli/commit/219b4bb187825ff4ab419f4e8e86627896decb52))

# [0.17.0](https://github.com/done-coding/done-coding-cli/compare/create-done-coding@0.16.1...create-done-coding@0.17.0) (2026-10-23)

- feat!: 治理工具 cli-harness 首发、统一代码生成合入、skill 多宿主安装，退役 ai / mrm (#44) ([03742b7](https://github.com/done-coding/done-coding-cli/commit/03742b73006033658b2f795de5d77b20c597f7c4)), closes [#44](https://github.com/done-coding/done-coding-cli/issues/44)

### BREAKING CHANGES

- 移除 DC ai / DC mrm 子命令及 @done-coding/cli-ai、@done-coding/cli-mrm 两包
  （对话改用 dex，模型切换改用 cc-switch）。

Co-authored-by: Soaren <cm.soar@qq.com>
Co-authored-by: Claude Opus 5.5 <noreply@anthropic.com>

## [0.16.1](https://github.com/done-coding/done-coding-cli/compare/create-done-coding@0.16.0...create-done-coding@0.16.1) (2026-08-01)

**Note:** Version bump only for package create-done-coding

# [0.16.0](https://github.com/done-coding/done-coding-cli/compare/create-done-coding@0.15.1...create-done-coding@0.16.0) (2026-06-24)

### Features

- **create:** dc create 脚手架实例中央留痕注册表 + instances ls/prune ([#30](https://github.com/done-coding/done-coding-cli/issues/30)) ([6d17194](https://github.com/done-coding/done-coding-cli/commit/6d17194fea8e2e95aba1c1f2ec0f618d1c1638cd))

## [0.15.1](https://github.com/done-coding/done-coding-cli/compare/create-done-coding@0.15.0...create-done-coding@0.15.1) (2026-06-23)

**Note:** Version bump only for package create-done-coding

# [0.15.0](https://github.com/done-coding/done-coding-cli/compare/create-done-coding@0.14.0...create-done-coding@0.15.0) (2026-06-22)

### Features

- **cli-template:** collectEnvData 的 initial 支持引用前序已答变量 ([d26a8c4](https://github.com/done-coding/done-coding-cli/commit/d26a8c488e9ebfd087eee3683f1aa48b48779ce0))

# [0.14.0](https://github.com/done-coding/done-coding-cli/compare/create-done-coding@0.13.0...create-done-coding@0.14.0) (2026-06-12)

### Bug Fixes

- **cli:** guard process.cwd() against uv_cwd crash ([9b03bd2](https://github.com/done-coding/done-coding-cli/commit/9b03bd28a80da99fa7dc28473f1a15a37833b20f))
- **create:** robust local template worktree cleanup with safe removal ([b6ac67d](https://github.com/done-coding/done-coding-cli/commit/b6ac67d3d9d3b20cace8b89181b94d9ee7d87dc8))
- **create:** 模板拷贝黑名单收敛为仅 .git，不再误删同名源码目录 ([fde1879](https://github.com/done-coding/done-coding-cli/commit/fde18790291dc0ac79667c18a42b90c86ce7a83a))

### Features

- **create/mcp:** 为 create-mcp 引入资源/提示词三原语并结构化隔离模板来源 ([38c8b80](https://github.com/done-coding/done-coding-cli/commit/38c8b8088491375c88e7534e754e8ad11a9f6157))
- **create/mcp:** 隔离 MCP 模板来源与全局/远程配置 ([4fd5b0e](https://github.com/done-coding/done-coding-cli/commit/4fd5b0e155bdf200a7359040f88738eaa6e87688))
- **create:** configurable local template list source ([0404e77](https://github.com/done-coding/done-coding-cli/commit/0404e7727d4d2755bbbc23fefb5b9e7e2af01c68))
- **create:** 支持 CLI 非交互供答与无 TTY 快速失败 ([e289cfd](https://github.com/done-coding/done-coding-cli/commit/e289cfdfd987b3360bcc7126d6eae78ca5c5c4dc))

# [0.13.0](https://github.com/done-coding/done-coding-cli/compare/create-done-coding@0.12.2...create-done-coding@0.13.0) (2026-06-10)

### Bug Fixes

- **create:** guard recursive project directory removal ([cca73f8](https://github.com/done-coding/done-coding-cli/commit/cca73f81219cc88247e25053b7a3e61cf823d4f5))

### Features

- **create:** add mcp-ready project preparation ([08b2a23](https://github.com/done-coding/done-coding-cli/commit/08b2a232447b840a4cbf9065bfb9dc9974d29c6f))

## [0.12.2](https://github.com/done-coding/done-coding-cli/compare/create-done-coding@0.12.1...create-done-coding@0.12.2) (2026-05-04)

**Note:** Version bump only for package create-done-coding

## [0.12.1](https://github.com/done-coding/done-coding-cli/compare/create-done-coding@0.12.0...create-done-coding@0.12.1) (2026-04-30)

**Note:** Version bump only for package create-done-coding

# [0.12.0](https://github.com/done-coding/done-coding-cli/compare/create-done-coding@0.11.26...create-done-coding@0.12.0) (2026-04-26)

### Features

- **ai:** 增加ai对话子命令 ([1f4cc71](https://github.com/done-coding/done-coding-cli/commit/1f4cc71b3ef9e12b68deaebe6cfc52dfe7816942))

## [0.11.26](https://github.com/done-coding/done-coding-cli/compare/create-done-coding@0.11.25...create-done-coding@0.11.26) (2026-04-14)

### Bug Fixes

- **create:** 移除不需要的mcp文件 ([54a229d](https://github.com/done-coding/done-coding-cli/commit/54a229db264e16543fd8ea12056124364cdf7c1d))

## [0.11.25](https://github.com/done-coding/done-coding-cli/compare/create-done-coding@0.11.24...create-done-coding@0.11.25) (2026-04-12)

**Note:** Version bump only for package create-done-coding
