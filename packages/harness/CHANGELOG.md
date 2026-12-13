# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [0.9.1-alpha.0](https://github.com/done-coding/done-coding-cli/compare/@done-coding/cli-harness@0.9.0...@done-coding/cli-harness@0.9.1-alpha.0) (2026-12-13)

### Features

- **harness:** 新增 tests 子命令，测试按改动触发 ([#77](https://github.com/done-coding/done-coding-cli/issues/77)) ([dcdd023](https://github.com/done-coding/done-coding-cli/commit/dcdd0235ae2ad6dcae688a15264494987b4654e3))

# [0.9.0](https://github.com/done-coding/done-coding-cli/compare/@done-coding/cli-harness@0.8.1...@done-coding/cli-harness@0.9.0) (2026-12-10)

- fix!: 各包要求 Node.js ≥ 22.19，主命令与 dex 版本不够时启动即提示 (#76) ([525322e](https://github.com/done-coding/done-coding-cli/commit/525322e973c65ddc60e2c7955ab59a13234e81c4)), closes [#76](https://github.com/done-coding/done-coding-cli/issues/76)

### BREAKING CHANGES

- 不再支持 Node.js 18、20 及 22.19 以下的 22.x。在这些版本上
  done-coding 与 dex 启动即提示并退出 1；安装各包时 npm / pnpm 给出 EBADENGINE 警告。

Co-authored-by: JustSoSu <cm.soar@qq.com>
Co-authored-by: Claude Opus 5.5 <noreply@anthropic.com>

## [0.8.1](https://github.com/done-coding/done-coding-cli/compare/@done-coding/cli-harness@0.8.0...@done-coding/cli-harness@0.8.1) (2026-12-10)

**Note:** Version bump only for package @done-coding/cli-harness

# [0.8.0](https://github.com/done-coding/done-coding-cli/compare/@done-coding/cli-harness@0.7.0...@done-coding/cli-harness@0.8.0) (2026-12-07)

### Features

- **harness:** 在途批次目录下的 PLAN.md 是计划文件，不算条目 ([#72](https://github.com/done-coding/done-coding-cli/issues/72)) ([daaf15e](https://github.com/done-coding/done-coding-cli/commit/daaf15e455fc1cdb36a5e9f162e75f9f3fc2d1f8))

# [0.7.0](https://github.com/done-coding/done-coding-cli/compare/@done-coding/cli-harness@0.6.1...@done-coding/cli-harness@0.7.0) (2026-12-01)

### Features

- **harness:** 能力目录支持配置额外来源；check 新增现状文档闸（markdownlint，缺省只提示） ([#70](https://github.com/done-coding/done-coding-cli/issues/70)) ([ee1190a](https://github.com/done-coding/done-coding-cli/commit/ee1190ac32febb9bbdb7544382ab42e152ff485b))

## [0.6.1](https://github.com/done-coding/done-coding-cli/compare/@done-coding/cli-harness@0.6.0...@done-coding/cli-harness@0.6.1) (2026-11-30)

### Bug Fixes

- skill 不再引导会话自行提 issue，现行内容不再点名本机其他仓 ([#68](https://github.com/done-coding/done-coding-cli/issues/68)) ([7d8fb66](https://github.com/done-coding/done-coding-cli/commit/7d8fb665e6899353d4d2c8eba309be52b34a66d3))

# [0.6.0](https://github.com/done-coding/done-coding-cli/compare/@done-coding/cli-harness@0.5.0...@done-coding/cli-harness@0.6.0) (2026-11-20)

### Features

- harness 三闸试用反馈修正，generator 支持 ruff 并按真实路径判越界，create 不信过期 origin/HEAD、模板链接不越出项目 ([#64](https://github.com/done-coding/done-coding-cli/issues/64)) ([ad1da6f](https://github.com/done-coding/done-coding-cli/commit/ad1da6f0402feb6f14cc36b90b5f369e01f7f8dc))

# [0.5.0](https://github.com/done-coding/done-coding-cli/compare/@done-coding/cli-harness@0.4.1...@done-coding/cli-harness@0.5.0) (2026-11-17)

### Features

- harness 归属 / 引用 / 缺口表三闸与能力目录，create / generator 列模板，utils 拼音去原生依赖 ([#62](https://github.com/done-coding/done-coding-cli/issues/62)) ([46dd1c0](https://github.com/done-coding/done-coding-cli/commit/46dd1c0dcf75000e9953b4608a29e122bca17003))

## [0.4.1](https://github.com/done-coding/done-coding-cli/compare/@done-coding/cli-harness@0.4.0...@done-coding/cli-harness@0.4.1) (2026-11-11)

**Note:** Version bump only for package @done-coding/cli-harness

# [0.4.0](https://github.com/done-coding/done-coding-cli/compare/@done-coding/cli-harness@0.3.1...@done-coding/cli-harness@0.4.0) (2026-11-07)

### Features

- 组织站文档内容导出、验收问题修复与 tree 生成前校验 ([#58](https://github.com/done-coding/done-coding-cli/issues/58)) ([0236a0d](https://github.com/done-coding/done-coding-cli/commit/0236a0dfc6049d47d46501104ce65886741b6bc0))

## [0.3.1](https://github.com/done-coding/done-coding-cli/compare/@done-coding/cli-harness@0.3.0...@done-coding/cli-harness@0.3.1) (2026-11-04)

**Note:** Version bump only for package @done-coding/cli-harness

# [0.3.0](https://github.com/done-coding/done-coding-cli/compare/@done-coding/cli-harness@0.2.0...@done-coding/cli-harness@0.3.0) (2026-10-28)

### Features

- **harness:** issue 内容家目录路径替换为 ~；修复 cc-switch meta-ui 拒绝软链家目录 ([#54](https://github.com/done-coding/done-coding-cli/issues/54)) ([8f1e47d](https://github.com/done-coding/done-coding-cli/commit/8f1e47db3c39b2c2b09af708abf6ca8b62e616e7))

# [0.2.0](https://github.com/done-coding/done-coding-cli/compare/@done-coding/cli-harness@0.1.0...@done-coding/cli-harness@0.2.0) (2026-10-26)

### Features

- **cli-skills:** 随包发布 Claude / Codex 插件清单；2026-10-23 发版收口与文档补齐 ([#46](https://github.com/done-coding/done-coding-cli/issues/46)) ([921b991](https://github.com/done-coding/done-coding-cli/commit/921b9917d9f4c4f549c7cfaf3f906b9fbfb5237e))
- **harness:** 新增 dc-harness instructions 指令闸 ([#50](https://github.com/done-coding/done-coding-cli/issues/50)) ([97659fc](https://github.com/done-coding/done-coding-cli/commit/97659fc309c83ea8ca383622f7c725061fe4a5de))

# 0.1.0 (2026-10-23)

- feat!: 治理工具 cli-harness 首发、统一代码生成合入、skill 多宿主安装，退役 ai / mrm (#44) ([03742b7](https://github.com/done-coding/done-coding-cli/commit/03742b73006033658b2f795de5d77b20c597f7c4)), closes [#44](https://github.com/done-coding/done-coding-cli/issues/44)

### BREAKING CHANGES

- 移除 DC ai / DC mrm 子命令及 @done-coding/cli-ai、@done-coding/cli-mrm 两包
  （对话改用 dex，模型切换改用 cc-switch）。

Co-authored-by: Soaren <cm.soar@qq.com>
Co-authored-by: Claude Opus 5.5 <noreply@anthropic.com>
