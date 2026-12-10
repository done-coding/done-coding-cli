# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [0.16.1-alpha.0](https://github.com/done-coding/done-coding-cli/compare/@done-coding/cli-utils@0.16.0...@done-coding/cli-utils@0.16.1-alpha.0) (2026-12-10)

- fix!: 各包要求 Node.js ≥ 22.19，主命令与 dex 版本不够时启动即提示 (#75) ([f9eadbd](https://github.com/done-coding/done-coding-cli/commit/f9eadbd8fdcd632991e9187850566ee11be90df6)), closes [#75](https://github.com/done-coding/done-coding-cli/issues/75)

### BREAKING CHANGES

- 不再支持 Node.js 18、20 及 22.19 以下的 22.x。在这些版本上
  done-coding 与 dex 启动即提示并退出 1；安装各包时 npm / pnpm 给出 EBADENGINE 警告。

Co-authored-by: JustSoSu <cm.soar@qq.com>
Co-authored-by: Claude Opus 5.5 <noreply@anthropic.com>

# [0.16.0](https://github.com/done-coding/done-coding-cli/compare/@done-coding/cli-utils@0.15.1...@done-coding/cli-utils@0.16.0) (2026-12-10)

- fix(utils)!: 输出改为直接用 pino 与 chalk，修复 Windows 上加载即报错 (#74) ([906275d](https://github.com/done-coding/done-coding-cli/commit/906275d2d9b1fef1c210ea2cf6cfd4df7f5f0605)), closes [#74](https://github.com/done-coding/done-coding-cli/issues/74)

### BREAKING CHANGES

- cli-utils 导出的 logger 不再支持 logger(类型, …) 调用形式，只保留
  trace / debug / info / warn / error / fatal 六个方法；outputConsole、logger 的类型
  改由 cli-utils 自己定义，不再来自 @done-coding/output-core。outputConsole 的用法不变。

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>

## [0.15.1](https://github.com/done-coding/done-coding-cli/compare/@done-coding/cli-utils@0.15.0...@done-coding/cli-utils@0.15.1) (2026-12-01)

**Note:** Version bump only for package @done-coding/cli-utils

# [0.15.0](https://github.com/done-coding/done-coding-cli/compare/@done-coding/cli-utils@0.14.1...@done-coding/cli-utils@0.15.0) (2026-11-17)

### Features

- harness 归属 / 引用 / 缺口表三闸与能力目录，create / generator 列模板，utils 拼音去原生依赖 ([#62](https://github.com/done-coding/done-coding-cli/issues/62)) ([46dd1c0](https://github.com/done-coding/done-coding-cli/commit/46dd1c0dcf75000e9953b4608a29e122bca17003))

## [0.14.1](https://github.com/done-coding/done-coding-cli/compare/@done-coding/cli-utils@0.14.0...@done-coding/cli-utils@0.14.1) (2026-11-11)

**Note:** Version bump only for package @done-coding/cli-utils

# [0.14.0](https://github.com/done-coding/done-coding-cli/compare/@done-coding/cli-utils@0.13.1...@done-coding/cli-utils@0.14.0) (2026-11-07)

### Features

- 组织站文档内容导出、验收问题修复与 tree 生成前校验 ([#58](https://github.com/done-coding/done-coding-cli/issues/58)) ([0236a0d](https://github.com/done-coding/done-coding-cli/commit/0236a0dfc6049d47d46501104ce65886741b6bc0))

## [0.13.1](https://github.com/done-coding/done-coding-cli/compare/@done-coding/cli-utils@0.13.0...@done-coding/cli-utils@0.13.1) (2026-11-04)

**Note:** Version bump only for package @done-coding/cli-utils

# [0.13.0](https://github.com/done-coding/done-coding-cli/compare/@done-coding/cli-utils@0.12.0...@done-coding/cli-utils@0.13.0) (2026-08-01)

### Features

- **cli-utils:** 启用 yargs shell 补全 —— done-coding 全命令 tab 补全 ([#34](https://github.com/done-coding/done-coding-cli/issues/34)) ([bdaef3d](https://github.com/done-coding/done-coding-cli/commit/bdaef3d0af35b300db02a7515e8c548829fbedcb))

# [0.12.0](https://github.com/done-coding/done-coding-cli/compare/@done-coding/cli-utils@0.11.0...@done-coding/cli-utils@0.12.0) (2026-06-22)

### Bug Fixes

- **utils:** getAnswer 末路径断言改 Awaited，修预存 TS2352 ([a4e73ff](https://github.com/done-coding/done-coding-cli/commit/a4e73fff6b0088bbf1201a564baa03240d958577))

### Features

- **utils:** 目录解析/env-config/look-for 支撑 cli-generator ([07220db](https://github.com/done-coding/done-coding-cli/commit/07220db52f0af717284e027e797ec78c515aa592))

# [0.11.0](https://github.com/done-coding/done-coding-cli/compare/@done-coding/cli-utils@0.10.0...@done-coding/cli-utils@0.11.0) (2026-06-12)

### Bug Fixes

- **cli:** guard process.cwd() against uv_cwd crash ([9b03bd2](https://github.com/done-coding/done-coding-cli/commit/9b03bd28a80da99fa7dc28473f1a15a37833b20f))

### Features

- **create:** 支持 CLI 非交互供答与无 TTY 快速失败 ([e289cfd](https://github.com/done-coding/done-coding-cli/commit/e289cfdfd987b3360bcc7126d6eae78ca5c5c4dc))

# [0.10.0](https://github.com/done-coding/done-coding-cli/compare/@done-coding/cli-utils@0.9.2...@done-coding/cli-utils@0.10.0) (2026-06-10)

### Features

- **utils:** add handler context ([4362e55](https://github.com/done-coding/done-coding-cli/commit/4362e5518525ab742c2146929c59db327b72cc58))
- **utils:** add safe directory removal guard ([f379c26](https://github.com/done-coding/done-coding-cli/commit/f379c26d9c8af86af2553c857fed56ea282b9854))

## [0.9.2](https://github.com/done-coding/done-coding-cli/compare/@done-coding/cli-utils@0.9.1...@done-coding/cli-utils@0.9.2) (2026-05-04)

### Bug Fixes

- **utils:** prevent main command handler from firing on subcommand invocation ([#14](https://github.com/done-coding/done-coding-cli/issues/14)) ([055dc93](https://github.com/done-coding/done-coding-cli/commit/055dc935dbdeaca2d2d2dcf8d70f38955f0788c2))

## [0.9.1](https://github.com/done-coding/done-coding-cli/compare/@done-coding/cli-utils@0.9.0...@done-coding/cli-utils@0.9.1) (2026-04-30)

**Note:** Version bump only for package @done-coding/cli-utils

# [0.9.0](https://github.com/done-coding/done-coding-cli/compare/@done-coding/cli-utils@0.8.4...@done-coding/cli-utils@0.9.0) (2026-04-26)

### Features

- **ai:** 增加ai对话子命令 ([1f4cc71](https://github.com/done-coding/done-coding-cli/commit/1f4cc71b3ef9e12b68deaebe6cfc52dfe7816942))

## [0.8.4](https://github.com/done-coding/done-coding-cli/compare/@done-coding/cli-utils@0.8.3...@done-coding/cli-utils@0.8.4) (2026-04-12)

**Note:** Version bump only for package @done-coding/cli-utils
