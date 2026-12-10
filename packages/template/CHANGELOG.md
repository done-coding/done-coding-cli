# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [0.14.3-alpha.0](https://github.com/done-coding/done-coding-cli/compare/@done-coding/cli-template@0.14.2...@done-coding/cli-template@0.14.3-alpha.0) (2026-12-10)

- fix!: 各包要求 Node.js ≥ 22.19，主命令与 dex 版本不够时启动即提示 (#75) ([f9eadbd](https://github.com/done-coding/done-coding-cli/commit/f9eadbd8fdcd632991e9187850566ee11be90df6)), closes [#75](https://github.com/done-coding/done-coding-cli/issues/75)

### BREAKING CHANGES

- 不再支持 Node.js 18、20 及 22.19 以下的 22.x。在这些版本上
  done-coding 与 dex 启动即提示并退出 1；安装各包时 npm / pnpm 给出 EBADENGINE 警告。

Co-authored-by: JustSoSu <cm.soar@qq.com>
Co-authored-by: Claude Opus 5.5 <noreply@anthropic.com>

## [0.14.2](https://github.com/done-coding/done-coding-cli/compare/@done-coding/cli-template@0.14.1...@done-coding/cli-template@0.14.2) (2026-12-10)

**Note:** Version bump only for package @done-coding/cli-template

## [0.14.1](https://github.com/done-coding/done-coding-cli/compare/@done-coding/cli-template@0.14.0...@done-coding/cli-template@0.14.1) (2026-12-01)

**Note:** Version bump only for package @done-coding/cli-template

# [0.14.0](https://github.com/done-coding/done-coding-cli/compare/@done-coding/cli-template@0.13.2...@done-coding/cli-template@0.14.0) (2026-11-20)

### Features

- harness 三闸试用反馈修正，generator 支持 ruff 并按真实路径判越界，create 不信过期 origin/HEAD、模板链接不越出项目 ([#64](https://github.com/done-coding/done-coding-cli/issues/64)) ([ad1da6f](https://github.com/done-coding/done-coding-cli/commit/ad1da6f0402feb6f14cc36b90b5f369e01f7f8dc))

## [0.13.2](https://github.com/done-coding/done-coding-cli/compare/@done-coding/cli-template@0.13.1...@done-coding/cli-template@0.13.2) (2026-11-17)

**Note:** Version bump only for package @done-coding/cli-template

## [0.13.1](https://github.com/done-coding/done-coding-cli/compare/@done-coding/cli-template@0.13.0...@done-coding/cli-template@0.13.1) (2026-11-11)

**Note:** Version bump only for package @done-coding/cli-template

# [0.13.0](https://github.com/done-coding/done-coding-cli/compare/@done-coding/cli-template@0.12.3...@done-coding/cli-template@0.13.0) (2026-11-07)

### Features

- 组织站文档内容导出、验收问题修复与 tree 生成前校验 ([#58](https://github.com/done-coding/done-coding-cli/issues/58)) ([0236a0d](https://github.com/done-coding/done-coding-cli/commit/0236a0dfc6049d47d46501104ce65886741b6bc0))

## [0.12.3](https://github.com/done-coding/done-coding-cli/compare/@done-coding/cli-template@0.12.2...@done-coding/cli-template@0.12.3) (2026-11-04)

**Note:** Version bump only for package @done-coding/cli-template

## [0.12.2](https://github.com/done-coding/done-coding-cli/compare/@done-coding/cli-template@0.12.1...@done-coding/cli-template@0.12.2) (2026-08-01)

**Note:** Version bump only for package @done-coding/cli-template

## [0.12.1](https://github.com/done-coding/done-coding-cli/compare/@done-coding/cli-template@0.12.0...@done-coding/cli-template@0.12.1) (2026-06-23)

**Note:** Version bump only for package @done-coding/cli-template

# [0.12.0](https://github.com/done-coding/done-coding-cli/compare/@done-coding/cli-template@0.11.0...@done-coding/cli-template@0.12.0) (2026-06-22)

### Bug Fixes

- **cli-template:** 钉死 lodash.template/assign 防 npx 浮到坏版本 ([bf44585](https://github.com/done-coding/done-coding-cli/commit/bf445858088b8172e3f522c07ee7a92fede8b2e7))

### Features

- **cli-template:** collectEnvData 的 initial 支持引用内置变量 ([e06ec73](https://github.com/done-coding/done-coding-cli/commit/e06ec73bead80d50abe620e97c8bd1f9aa63aa67))
- **cli-template:** collectEnvData 的 initial 支持引用前序已答变量 ([d26a8c4](https://github.com/done-coding/done-coding-cli/commit/d26a8c488e9ebfd087eee3683f1aa48b48779ce0))
- **template:** INSERT 引擎 + marker === 外壳 + namespace 参数化 ([2c8fcce](https://github.com/done-coding/done-coding-cli/commit/2c8fcce110e13f7bb0506851e2a648f9a0fffba8))

# [0.11.0](https://github.com/done-coding/done-coding-cli/compare/@done-coding/cli-template@0.10.0...@done-coding/cli-template@0.11.0) (2026-06-12)

### Features

- **create:** 支持 CLI 非交互供答与无 TTY 快速失败 ([e289cfd](https://github.com/done-coding/done-coding-cli/commit/e289cfdfd987b3360bcc7126d6eae78ca5c5c4dc))

# [0.10.0](https://github.com/done-coding/done-coding-cli/compare/@done-coding/cli-template@0.9.2...@done-coding/cli-template@0.10.0) (2026-06-10)

### Features

- **template:** support non-interactive batch compile ([3886170](https://github.com/done-coding/done-coding-cli/commit/38861708644b291f2f25c5b0ececffccaf5cb152))

## [0.9.2](https://github.com/done-coding/done-coding-cli/compare/@done-coding/cli-template@0.9.1...@done-coding/cli-template@0.9.2) (2026-05-04)

**Note:** Version bump only for package @done-coding/cli-template

## [0.9.1](https://github.com/done-coding/done-coding-cli/compare/@done-coding/cli-template@0.9.0...@done-coding/cli-template@0.9.1) (2026-04-30)

**Note:** Version bump only for package @done-coding/cli-template

# [0.9.0](https://github.com/done-coding/done-coding-cli/compare/@done-coding/cli-template@0.8.10...@done-coding/cli-template@0.9.0) (2026-04-26)

### Features

- **ai:** 增加ai对话子命令 ([1f4cc71](https://github.com/done-coding/done-coding-cli/commit/1f4cc71b3ef9e12b68deaebe6cfc52dfe7816942))

## [0.8.10](https://github.com/done-coding/done-coding-cli/compare/@done-coding/cli-template@0.8.9...@done-coding/cli-template@0.8.10) (2026-04-12)

**Note:** Version bump only for package @done-coding/cli-template
