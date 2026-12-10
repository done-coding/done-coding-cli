# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [0.7.6-alpha.0](https://github.com/done-coding/done-coding-cli/compare/@done-coding/cli-component@0.7.5...@done-coding/cli-component@0.7.6-alpha.0) (2026-12-10)

- fix!: 各包要求 Node.js ≥ 22.19，主命令与 dex 版本不够时启动即提示 (#75) ([f9eadbd](https://github.com/done-coding/done-coding-cli/commit/f9eadbd8fdcd632991e9187850566ee11be90df6)), closes [#75](https://github.com/done-coding/done-coding-cli/issues/75)

### BREAKING CHANGES

- 不再支持 Node.js 18、20 及 22.19 以下的 22.x。在这些版本上
  done-coding 与 dex 启动即提示并退出 1；安装各包时 npm / pnpm 给出 EBADENGINE 警告。

Co-authored-by: JustSoSu <cm.soar@qq.com>
Co-authored-by: Claude Opus 5.5 <noreply@anthropic.com>

## [0.7.5](https://github.com/done-coding/done-coding-cli/compare/@done-coding/cli-component@0.7.4...@done-coding/cli-component@0.7.5) (2026-12-10)

**Note:** Version bump only for package @done-coding/cli-component

## [0.7.4](https://github.com/done-coding/done-coding-cli/compare/@done-coding/cli-component@0.7.3...@done-coding/cli-component@0.7.4) (2026-12-01)

**Note:** Version bump only for package @done-coding/cli-component

## [0.7.3](https://github.com/done-coding/done-coding-cli/compare/@done-coding/cli-component@0.7.2...@done-coding/cli-component@0.7.3) (2026-11-20)

**Note:** Version bump only for package @done-coding/cli-component

## [0.7.2](https://github.com/done-coding/done-coding-cli/compare/@done-coding/cli-component@0.7.1...@done-coding/cli-component@0.7.2) (2026-11-17)

**Note:** Version bump only for package @done-coding/cli-component

## [0.7.1](https://github.com/done-coding/done-coding-cli/compare/@done-coding/cli-component@0.7.0...@done-coding/cli-component@0.7.1) (2026-11-11)

**Note:** Version bump only for package @done-coding/cli-component

# [0.7.0](https://github.com/done-coding/done-coding-cli/compare/@done-coding/cli-component@0.6.4...@done-coding/cli-component@0.7.0) (2026-11-07)

### Features

- 组织站文档内容导出、验收问题修复与 tree 生成前校验 ([#58](https://github.com/done-coding/done-coding-cli/issues/58)) ([0236a0d](https://github.com/done-coding/done-coding-cli/commit/0236a0dfc6049d47d46501104ce65886741b6bc0))

## [0.6.4](https://github.com/done-coding/done-coding-cli/compare/@done-coding/cli-component@0.6.3...@done-coding/cli-component@0.6.4) (2026-11-04)

**Note:** Version bump only for package @done-coding/cli-component

## [0.6.3](https://github.com/done-coding/done-coding-cli/compare/@done-coding/cli-component@0.6.2...@done-coding/cli-component@0.6.3) (2026-10-23)

**Note:** Version bump only for package @done-coding/cli-component

## [0.6.2](https://github.com/done-coding/done-coding-cli/compare/@done-coding/cli-component@0.6.1...@done-coding/cli-component@0.6.2) (2026-08-01)

**Note:** Version bump only for package @done-coding/cli-component

## [0.6.1](https://github.com/done-coding/done-coding-cli/compare/@done-coding/cli-component@0.6.0...@done-coding/cli-component@0.6.1) (2026-06-23)

**Note:** Version bump only for package @done-coding/cli-component

# [0.6.0](https://github.com/done-coding/done-coding-cli/compare/@done-coding/cli-component@0.5.4...@done-coding/cli-component@0.6.0) (2026-06-22)

### Features

- **component:** 薄包装化（业务逻辑迁入 generator）+ modify 子命令 ([893e10a](https://github.com/done-coding/done-coding-cli/commit/893e10a2ff6d333d3a96033206804b196b28c942))

## [0.5.4](https://github.com/done-coding/done-coding-cli/compare/@done-coding/cli-component@0.5.3...@done-coding/cli-component@0.5.4) (2026-06-12)

### Bug Fixes

- **cli:** 其余包裸 process.cwd() 统一切换 safeCwd ([af057df](https://github.com/done-coding/done-coding-cli/commit/af057df5e26c98f149881a01b90944dfeb278fba))

## [0.5.3](https://github.com/done-coding/done-coding-cli/compare/@done-coding/cli-component@0.5.2...@done-coding/cli-component@0.5.3) (2026-06-10)

**Note:** Version bump only for package @done-coding/cli-component

## [0.5.2](https://github.com/done-coding/done-coding-cli/compare/@done-coding/cli-component@0.5.1...@done-coding/cli-component@0.5.2) (2026-05-04)

**Note:** Version bump only for package @done-coding/cli-component

## [0.5.1](https://github.com/done-coding/done-coding-cli/compare/@done-coding/cli-component@0.5.0...@done-coding/cli-component@0.5.1) (2026-04-30)

**Note:** Version bump only for package @done-coding/cli-component

# [0.5.0](https://github.com/done-coding/done-coding-cli/compare/@done-coding/cli-component@0.4.12...@done-coding/cli-component@0.5.0) (2026-04-26)

### Features

- **ai:** 增加ai对话子命令 ([1f4cc71](https://github.com/done-coding/done-coding-cli/commit/1f4cc71b3ef9e12b68deaebe6cfc52dfe7816942))

## [0.4.12](https://github.com/done-coding/done-coding-cli/compare/@done-coding/cli-component@0.4.11...@done-coding/cli-component@0.4.12) (2026-04-12)

**Note:** Version bump only for package @done-coding/cli-component
