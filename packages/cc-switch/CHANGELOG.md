# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [0.6.5-alpha.0](https://github.com/done-coding/done-coding-cli/compare/@done-coding/cli-cc-switch@0.6.4...@done-coding/cli-cc-switch@0.6.5-alpha.0) (2026-12-10)

- fix!: 各包要求 Node.js ≥ 22.19，主命令与 dex 版本不够时启动即提示 (#75) ([f9eadbd](https://github.com/done-coding/done-coding-cli/commit/f9eadbd8fdcd632991e9187850566ee11be90df6)), closes [#75](https://github.com/done-coding/done-coding-cli/issues/75)

### BREAKING CHANGES

- 不再支持 Node.js 18、20 及 22.19 以下的 22.x。在这些版本上
  done-coding 与 dex 启动即提示并退出 1；安装各包时 npm / pnpm 给出 EBADENGINE 警告。

Co-authored-by: JustSoSu <cm.soar@qq.com>
Co-authored-by: Claude Opus 5.5 <noreply@anthropic.com>

## [0.6.4](https://github.com/done-coding/done-coding-cli/compare/@done-coding/cli-cc-switch@0.6.3...@done-coding/cli-cc-switch@0.6.4) (2026-12-10)

**Note:** Version bump only for package @done-coding/cli-cc-switch

## [0.6.3](https://github.com/done-coding/done-coding-cli/compare/@done-coding/cli-cc-switch@0.6.2...@done-coding/cli-cc-switch@0.6.3) (2026-12-01)

**Note:** Version bump only for package @done-coding/cli-cc-switch

## [0.6.2](https://github.com/done-coding/done-coding-cli/compare/@done-coding/cli-cc-switch@0.6.1...@done-coding/cli-cc-switch@0.6.2) (2026-11-17)

**Note:** Version bump only for package @done-coding/cli-cc-switch

## [0.6.1](https://github.com/done-coding/done-coding-cli/compare/@done-coding/cli-cc-switch@0.6.0...@done-coding/cli-cc-switch@0.6.1) (2026-11-11)

**Note:** Version bump only for package @done-coding/cli-cc-switch

# [0.6.0](https://github.com/done-coding/done-coding-cli/compare/@done-coding/cli-cc-switch@0.5.1...@done-coding/cli-cc-switch@0.6.0) (2026-11-07)

### Features

- 组织站文档内容导出、验收问题修复与 tree 生成前校验 ([#58](https://github.com/done-coding/done-coding-cli/issues/58)) ([0236a0d](https://github.com/done-coding/done-coding-cli/commit/0236a0dfc6049d47d46501104ce65886741b6bc0))

## [0.5.1](https://github.com/done-coding/done-coding-cli/compare/@done-coding/cli-cc-switch@0.5.0...@done-coding/cli-cc-switch@0.5.1) (2026-11-04)

**Note:** Version bump only for package @done-coding/cli-cc-switch

# [0.5.0](https://github.com/done-coding/done-coding-cli/compare/@done-coding/cli-cc-switch@0.4.1...@done-coding/cli-cc-switch@0.5.0) (2026-10-28)

### Features

- **harness:** issue 内容家目录路径替换为 ~；修复 cc-switch meta-ui 拒绝软链家目录 ([#54](https://github.com/done-coding/done-coding-cli/issues/54)) ([8f1e47d](https://github.com/done-coding/done-coding-cli/commit/8f1e47db3c39b2c2b09af708abf6ca8b62e616e7))

## [0.4.1](https://github.com/done-coding/done-coding-cli/compare/@done-coding/cli-cc-switch@0.4.0...@done-coding/cli-cc-switch@0.4.1) (2026-10-27)

**Note:** Version bump only for package @done-coding/cli-cc-switch

# [0.4.0](https://github.com/done-coding/done-coding-cli/compare/@done-coding/cli-cc-switch@0.3.0...@done-coding/cli-cc-switch@0.4.0) (2026-10-23)

- feat!: 治理工具 cli-harness 首发、统一代码生成合入、skill 多宿主安装，退役 ai / mrm (#44) ([03742b7](https://github.com/done-coding/done-coding-cli/commit/03742b73006033658b2f795de5d77b20c597f7c4)), closes [#44](https://github.com/done-coding/done-coding-cli/issues/44)

### BREAKING CHANGES

- 移除 DC ai / DC mrm 子命令及 @done-coding/cli-ai、@done-coding/cli-mrm 两包
  （对话改用 dex，模型切换改用 cc-switch）。

Co-authored-by: Soaren <cm.soar@qq.com>
Co-authored-by: Claude Opus 5.5 <noreply@anthropic.com>

# [0.3.0](https://github.com/done-coding/done-coding-cli/compare/@done-coding/cli-cc-switch@0.2.0...@done-coding/cli-cc-switch@0.3.0) (2026-08-09)

### Features

- **cc-switch:** settings.json 单源化 + 启动前 profile 输出 + --meta-silent + 默认可选 ([#38](https://github.com/done-coding/done-coding-cli/issues/38)) ([d433e9c](https://github.com/done-coding/done-coding-cli/commit/d433e9c9fca273b6f717c0195b9f3770db725dca))

# [0.2.0](https://github.com/done-coding/done-coding-cli/compare/@done-coding/cli-cc-switch@0.1.1...@done-coding/cli-cc-switch@0.2.0) (2026-08-09)

### Features

- **cc-switch:** provider/model 分层源 + meta 源变更与列表命令 ([#36](https://github.com/done-coding/done-coding-cli/issues/36)) ([6c8a93a](https://github.com/done-coding/done-coding-cli/commit/6c8a93a2f63110eb359762dce5fbb7a2116c40e1))

## [0.1.1](https://github.com/done-coding/done-coding-cli/compare/@done-coding/cli-cc-switch@0.1.0...@done-coding/cli-cc-switch@0.1.1) (2026-08-01)

**Note:** Version bump only for package @done-coding/cli-cc-switch

# 0.1.0 (2026-08-01)

### Features

- **cc-switch:** ccsuite/cli-router 迁移为 @done-coding/cli-cc-switch + meta 自身命令面 + 注册进主 CLI ([#32](https://github.com/done-coding/done-coding-cli/issues/32)) ([3ee1930](https://github.com/done-coding/done-coding-cli/commit/3ee1930c4dd7f7ddd4fc322fed6f774b2ecf6957))

# 0.0.0 (2026-05-15)

### Features

- **router:** cc-router 大脑 profile 路由透传实现 ([76a39cc](https://github.com/done-coding/ccsuite/commit/76a39ccb2a32dffb860254687f26a95f59c14924))
- 初始化项目router ([bdb106c](https://github.com/done-coding/ccsuite/commit/bdb106c24867f3ad78411bf8339fe1b32970db82))
