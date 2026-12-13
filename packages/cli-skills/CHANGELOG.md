# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [0.12.1-alpha.0](https://github.com/done-coding/done-coding-cli/compare/@done-coding/cli-skills@0.12.0...@done-coding/cli-skills@0.12.1-alpha.0) (2026-12-13)

### Features

- **harness:** 新增 tests 子命令，测试按改动触发 ([#77](https://github.com/done-coding/done-coding-cli/issues/77)) ([dcdd023](https://github.com/done-coding/done-coding-cli/commit/dcdd0235ae2ad6dcae688a15264494987b4654e3))

# [0.12.0](https://github.com/done-coding/done-coding-cli/compare/@done-coding/cli-skills@0.11.1...@done-coding/cli-skills@0.12.0) (2026-12-10)

- fix!: 各包要求 Node.js ≥ 22.19，主命令与 dex 版本不够时启动即提示 (#76) ([525322e](https://github.com/done-coding/done-coding-cli/commit/525322e973c65ddc60e2c7955ab59a13234e81c4)), closes [#76](https://github.com/done-coding/done-coding-cli/issues/76)

### BREAKING CHANGES

- 不再支持 Node.js 18、20 及 22.19 以下的 22.x。在这些版本上
  done-coding 与 dex 启动即提示并退出 1；安装各包时 npm / pnpm 给出 EBADENGINE 警告。

Co-authored-by: JustSoSu <cm.soar@qq.com>
Co-authored-by: Claude Opus 5.5 <noreply@anthropic.com>

## [0.11.1](https://github.com/done-coding/done-coding-cli/compare/@done-coding/cli-skills@0.11.0...@done-coding/cli-skills@0.11.1) (2026-12-10)

**Note:** Version bump only for package @done-coding/cli-skills

# [0.11.0](https://github.com/done-coding/done-coding-cli/compare/@done-coding/cli-skills@0.10.2...@done-coding/cli-skills@0.11.0) (2026-12-01)

### Features

- **harness:** 能力目录支持配置额外来源；check 新增现状文档闸（markdownlint，缺省只提示） ([#70](https://github.com/done-coding/done-coding-cli/issues/70)) ([ee1190a](https://github.com/done-coding/done-coding-cli/commit/ee1190ac32febb9bbdb7544382ab42e152ff485b))

## [0.10.2](https://github.com/done-coding/done-coding-cli/compare/@done-coding/cli-skills@0.10.1...@done-coding/cli-skills@0.10.2) (2026-11-30)

### Bug Fixes

- skill 不再引导会话自行提 issue，现行内容不再点名本机其他仓 ([#68](https://github.com/done-coding/done-coding-cli/issues/68)) ([7d8fb66](https://github.com/done-coding/done-coding-cli/commit/7d8fb665e6899353d4d2c8eba309be52b34a66d3))

## [0.10.1](https://github.com/done-coding/done-coding-cli/compare/@done-coding/cli-skills@0.10.0...@done-coding/cli-skills@0.10.1) (2026-11-27)

### Bug Fixes

- **create:** 本机模板取模板仓当前分支、不联网，去掉 template.lock，临时 worktree 不再留分支 ([#66](https://github.com/done-coding/done-coding-cli/issues/66)) ([ebd9519](https://github.com/done-coding/done-coding-cli/commit/ebd9519b6e612d256736f09b4249c7c98487a31f))

# [0.10.0](https://github.com/done-coding/done-coding-cli/compare/@done-coding/cli-skills@0.9.0...@done-coding/cli-skills@0.10.0) (2026-11-20)

### Features

- harness 三闸试用反馈修正，generator 支持 ruff 并按真实路径判越界，create 不信过期 origin/HEAD、模板链接不越出项目 ([#64](https://github.com/done-coding/done-coding-cli/issues/64)) ([ad1da6f](https://github.com/done-coding/done-coding-cli/commit/ad1da6f0402feb6f14cc36b90b5f369e01f7f8dc))

# [0.9.0](https://github.com/done-coding/done-coding-cli/compare/@done-coding/cli-skills@0.8.0...@done-coding/cli-skills@0.9.0) (2026-11-17)

### Features

- harness 归属 / 引用 / 缺口表三闸与能力目录，create / generator 列模板，utils 拼音去原生依赖 ([#62](https://github.com/done-coding/done-coding-cli/issues/62)) ([46dd1c0](https://github.com/done-coding/done-coding-cli/commit/46dd1c0dcf75000e9953b4608a29e122bca17003))

# [0.8.0](https://github.com/done-coding/done-coding-cli/compare/@done-coding/cli-skills@0.7.0...@done-coding/cli-skills@0.8.0) (2026-11-11)

### Features

- generator 消费侧修复 + create 默认远端分支与 template.lock 出生记录 ([8344fba](https://github.com/done-coding/done-coding-cli/commit/8344fba8e89097e6217bbd98dc8b33cb7ed03a2a))

# [0.7.0](https://github.com/done-coding/done-coding-cli/compare/@done-coding/cli-skills@0.6.1...@done-coding/cli-skills@0.7.0) (2026-11-07)

### Features

- 组织站文档内容导出、验收问题修复与 tree 生成前校验 ([#58](https://github.com/done-coding/done-coding-cli/issues/58)) ([0236a0d](https://github.com/done-coding/done-coding-cli/commit/0236a0dfc6049d47d46501104ce65886741b6bc0))

## [0.6.1](https://github.com/done-coding/done-coding-cli/compare/@done-coding/cli-skills@0.6.0...@done-coding/cli-skills@0.6.1) (2026-11-04)

**Note:** Version bump only for package @done-coding/cli-skills

# [0.6.0](https://gitee.com/done-coding/done-coding-cli/compare/@done-coding/cli-skills@0.5.0...@done-coding/cli-skills@0.6.0) (2026-10-26)

### Features

- **harness:** 新增 dc-harness instructions 指令闸 ([#50](https://gitee.com/done-coding/done-coding-cli/issues/50)) ([97659fc](https://gitee.com/done-coding/done-coding-cli/commits/97659fc309c83ea8ca383622f7c725061fe4a5de))

# [0.5.0](https://gitee.com/done-coding/done-coding-cli/compare/@done-coding/cli-skills@0.4.0...@done-coding/cli-skills@0.5.0) (2026-10-24)

### Features

- **create:** 统一命令调用入口，新增 dc-create 别名；包间依赖钉死版本成文 ([#48](https://gitee.com/done-coding/done-coding-cli/issues/48)) ([219b4bb](https://gitee.com/done-coding/done-coding-cli/commits/219b4bb187825ff4ab419f4e8e86627896decb52))

# [0.4.0](https://gitee.com/done-coding/done-coding-cli/compare/@done-coding/cli-skills@0.3.0...@done-coding/cli-skills@0.4.0) (2026-10-23)

### Features

- **cli-skills:** 随包发布 Claude / Codex 插件清单；2026-10-23 发版收口与文档补齐 ([#46](https://gitee.com/done-coding/done-coding-cli/issues/46)) ([921b991](https://gitee.com/done-coding/done-coding-cli/commits/921b9917d9f4c4f549c7cfaf3f906b9fbfb5237e))

# [0.3.0](https://gitee.com/done-coding/done-coding-cli/compare/@done-coding/cli-skills@0.2.1...@done-coding/cli-skills@0.3.0) (2026-10-23)

- feat!: 治理工具 cli-harness 首发、统一代码生成合入、skill 多宿主安装，退役 ai / mrm (#44) ([03742b7](https://gitee.com/done-coding/done-coding-cli/commits/03742b73006033658b2f795de5d77b20c597f7c4)), closes [#44](https://gitee.com/done-coding/done-coding-cli/issues/44)

### BREAKING CHANGES

- 移除 DC ai / DC mrm 子命令及 @done-coding/cli-ai、@done-coding/cli-mrm 两包
  （对话改用 dex，模型切换改用 cc-switch）。

Co-authored-by: Soaren <cm.soar@qq.com>
Co-authored-by: Claude Opus 5.5 <noreply@anthropic.com>

## [0.2.1](https://gitee.com/done-coding/done-coding-cli/compare/@done-coding/cli-skills@0.2.0...@done-coding/cli-skills@0.2.1) (2026-08-01)

**Note:** Version bump only for package @done-coding/cli-skills

# [0.2.0](https://gitee.com/done-coding/done-coding-cli/compare/@done-coding/cli-skills@0.1.0...@done-coding/cli-skills@0.2.0) (2026-06-22)

### Features

- **cli-skills:** cli-generator SKILL 接线（P3） ([c8b40dd](https://gitee.com/done-coding/done-coding-cli/commits/c8b40dd96d26e5bf5e780dbde2d8012425256e3c))

# 0.1.0 (2026-06-12)

### Features

- **cli-skills:** 从 npm-node-cli 模板 scaffold @done-coding/cli-skills 包骨架 ([20abf31](https://gitee.com/done-coding/done-coding-cli/commits/20abf316d9e8c93ba3e8adfa8cdb63399bba71cd))
- **cli-skills:** 实现 install 安装器与首个 create-done-coding skill ([b7376a9](https://gitee.com/done-coding/done-coding-cli/commits/b7376a904d0bdf34e1c995a38ae44f8195d66390))
