# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [0.9.4-alpha.0](https://github.com/done-coding/done-coding-cli/compare/@done-coding/cli-mcp@0.9.3...@done-coding/cli-mcp@0.9.4-alpha.0) (2026-12-10)

- fix!: 各包要求 Node.js ≥ 22.19，主命令与 dex 版本不够时启动即提示 (#75) ([f9eadbd](https://github.com/done-coding/done-coding-cli/commit/f9eadbd8fdcd632991e9187850566ee11be90df6)), closes [#75](https://github.com/done-coding/done-coding-cli/issues/75)

### BREAKING CHANGES

- 不再支持 Node.js 18、20 及 22.19 以下的 22.x。在这些版本上
  done-coding 与 dex 启动即提示并退出 1；安装各包时 npm / pnpm 给出 EBADENGINE 警告。

Co-authored-by: JustSoSu <cm.soar@qq.com>
Co-authored-by: Claude Opus 5.5 <noreply@anthropic.com>

## [0.9.3](https://github.com/done-coding/done-coding-cli/compare/@done-coding/cli-mcp@0.9.2...@done-coding/cli-mcp@0.9.3) (2026-12-10)

**Note:** Version bump only for package @done-coding/cli-mcp

## [0.9.2](https://github.com/done-coding/done-coding-cli/compare/@done-coding/cli-mcp@0.9.1...@done-coding/cli-mcp@0.9.2) (2026-12-01)

**Note:** Version bump only for package @done-coding/cli-mcp

## [0.9.1](https://github.com/done-coding/done-coding-cli/compare/@done-coding/cli-mcp@0.9.0...@done-coding/cli-mcp@0.9.1) (2026-11-27)

**Note:** Version bump only for package @done-coding/cli-mcp

# [0.9.0](https://github.com/done-coding/done-coding-cli/compare/@done-coding/cli-mcp@0.8.0...@done-coding/cli-mcp@0.9.0) (2026-11-20)

### Features

- harness 三闸试用反馈修正，generator 支持 ruff 并按真实路径判越界，create 不信过期 origin/HEAD、模板链接不越出项目 ([#64](https://github.com/done-coding/done-coding-cli/issues/64)) ([ad1da6f](https://github.com/done-coding/done-coding-cli/commit/ad1da6f0402feb6f14cc36b90b5f369e01f7f8dc))

# [0.8.0](https://github.com/done-coding/done-coding-cli/compare/@done-coding/cli-mcp@0.7.1...@done-coding/cli-mcp@0.8.0) (2026-11-17)

### Features

- harness 归属 / 引用 / 缺口表三闸与能力目录，create / generator 列模板，utils 拼音去原生依赖 ([#62](https://github.com/done-coding/done-coding-cli/issues/62)) ([46dd1c0](https://github.com/done-coding/done-coding-cli/commit/46dd1c0dcf75000e9953b4608a29e122bca17003))

## [0.7.1](https://github.com/done-coding/done-coding-cli/compare/@done-coding/cli-mcp@0.7.0...@done-coding/cli-mcp@0.7.1) (2026-11-11)

**Note:** Version bump only for package @done-coding/cli-mcp

# [0.7.0](https://github.com/done-coding/done-coding-cli/compare/@done-coding/cli-mcp@0.6.2...@done-coding/cli-mcp@0.7.0) (2026-11-07)

### Features

- 组织站文档内容导出、验收问题修复与 tree 生成前校验 ([#58](https://github.com/done-coding/done-coding-cli/issues/58)) ([0236a0d](https://github.com/done-coding/done-coding-cli/commit/0236a0dfc6049d47d46501104ce65886741b6bc0))

## [0.6.2](https://github.com/done-coding/done-coding-cli/compare/@done-coding/cli-mcp@0.6.1...@done-coding/cli-mcp@0.6.2) (2026-11-04)

**Note:** Version bump only for package @done-coding/cli-mcp

## [0.6.1](https://github.com/done-coding/done-coding-cli/compare/@done-coding/cli-mcp@0.6.0...@done-coding/cli-mcp@0.6.1) (2026-10-24)

**Note:** Version bump only for package @done-coding/cli-mcp

# [0.6.0](https://github.com/done-coding/done-coding-cli/compare/@done-coding/cli-mcp@0.5.3...@done-coding/cli-mcp@0.6.0) (2026-10-23)

- feat!: 治理工具 cli-harness 首发、统一代码生成合入、skill 多宿主安装，退役 ai / mrm (#44) ([03742b7](https://github.com/done-coding/done-coding-cli/commit/03742b73006033658b2f795de5d77b20c597f7c4)), closes [#44](https://github.com/done-coding/done-coding-cli/issues/44)

### BREAKING CHANGES

- 移除 DC ai / DC mrm 子命令及 @done-coding/cli-ai、@done-coding/cli-mrm 两包
  （对话改用 dex，模型切换改用 cc-switch）。

Co-authored-by: Soaren <cm.soar@qq.com>
Co-authored-by: Claude Opus 5.5 <noreply@anthropic.com>

## [0.5.3](https://github.com/done-coding/done-coding-cli/compare/@done-coding/cli-mcp@0.5.2...@done-coding/cli-mcp@0.5.3) (2026-08-01)

**Note:** Version bump only for package @done-coding/cli-mcp

## [0.5.2](https://github.com/done-coding/done-coding-cli/compare/@done-coding/cli-mcp@0.5.1...@done-coding/cli-mcp@0.5.2) (2026-06-24)

**Note:** Version bump only for package @done-coding/cli-mcp

## [0.5.1](https://github.com/done-coding/done-coding-cli/compare/@done-coding/cli-mcp@0.5.0...@done-coding/cli-mcp@0.5.1) (2026-06-23)

**Note:** Version bump only for package @done-coding/cli-mcp

# [0.5.0](https://github.com/done-coding/done-coding-cli/compare/@done-coding/cli-mcp@0.4.0...@done-coding/cli-mcp@0.5.0) (2026-06-22)

### Features

- **mcp:** dc-gen MCP 工具接线（P3） ([877e9b9](https://github.com/done-coding/done-coding-cli/commit/877e9b93cf8e27e197835c49c83147e42ccef9a6))

# [0.4.0](https://github.com/done-coding/done-coding-cli/compare/@done-coding/cli-mcp@0.3.0...@done-coding/cli-mcp@0.4.0) (2026-06-14)

### Features

- **mcp:** create 引导 prompt 支持模板来源三情形解析 ([ddec3ba](https://github.com/done-coding/done-coding-cli/commit/ddec3bae66f03c9f378c438050d331867c43a4ba))

# [0.3.0](https://github.com/done-coding/done-coding-cli/compare/@done-coding/cli-mcp@0.2.0...@done-coding/cli-mcp@0.3.0) (2026-06-12)

### Bug Fixes

- **cli:** guard process.cwd() against uv_cwd crash ([9b03bd2](https://github.com/done-coding/done-coding-cli/commit/9b03bd28a80da99fa7dc28473f1a15a37833b20f))
- **mcp:** prepare 工具描述改指向模板列表资源 ([2d38ef3](https://github.com/done-coding/done-coding-cli/commit/2d38ef345fe06803495cca9215a41312b828a290))

### Features

- **create/mcp:** 为 create-mcp 引入资源/提示词三原语并结构化隔离模板来源 ([38c8b80](https://github.com/done-coding/done-coding-cli/commit/38c8b8088491375c88e7534e754e8ad11a9f6157))
- **create/mcp:** 隔离 MCP 模板来源与全局/远程配置 ([4fd5b0e](https://github.com/done-coding/done-coding-cli/commit/4fd5b0e155bdf200a7359040f88738eaa6e87688))
- **create:** configurable local template list source ([0404e77](https://github.com/done-coding/done-coding-cli/commit/0404e7727d4d2755bbbc23fefb5b9e7e2af01c68))

# 0.2.0 (2026-06-10)

### Bug Fixes

- **create:** 修改mcp参数 ([f6a5492](https://github.com/done-coding/done-coding-cli/commit/f6a5492c9c20fffa5f98cc29f4bad0f5c12d70b3))

### Features

- **create:** 增强项目创建选项和CLI参数 ([4702df8](https://github.com/done-coding/done-coding-cli/commit/4702df8c8d122a0d4706f613d810bf55c45a1eb6))
- **mcp-utils:** 添加mcp配置和工具注册功能 ([4ba2e67](https://github.com/done-coding/done-coding-cli/commit/4ba2e670e76a0a274d0ebc037973b3d1aff62e4b))
- **mcp:** add create project server ([1cae4db](https://github.com/done-coding/done-coding-cli/commit/1cae4db0d4ed896ff21b33e7b38510b5563d5c61))
- **mcp:** 增加CLI测试命令，提高execSync的使用 ([82cbb1c](https://github.com/done-coding/done-coding-cli/commit/82cbb1c98f729263f514f8a5157daefb54c52442))
- **mcp:** 增强项目创建和测试能力 ([12123d4](https://github.com/done-coding/done-coding-cli/commit/12123d4b0a715b1cfd44b6553477e4fdcb9b4ac7))
- **mcp:** 添加MCP服务工具和资源注册功能 ([e4775de](https://github.com/done-coding/done-coding-cli/commit/e4775de935b21226482040c9d7bc8aec9753ab85))
- **mcp:** 重构包结构并增强项目创建工具 ([eba05fe](https://github.com/done-coding/done-coding-cli/commit/eba05fe4fe67d2cb1012ac79fc9e980355c33878))
- 初始化项目mcp ([288ac09](https://github.com/done-coding/done-coding-cli/commit/288ac092d0f6cac10d10ad2cf7a8e9629119a095))
