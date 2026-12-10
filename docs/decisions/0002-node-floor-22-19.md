# 0002 各包统一要求 Node.js ≥ 22.19.0，主命令与 dex 启动时先检查版本

日期：2026-12-10

## 背景

除 `@done-coding/cli-dex` 外，各包原先都声明 `engines.node >=18.0.0`，但主包 `done-coding` 启动时会静态加载全部子命令，其中包括 dex。dex 依赖 `@earendil-works/pi-*` 0.84.1，这些包声明 Node ≥ 22.19.0；根源是它们用的 undici 8.x，undici 官方支持表写明 8.x 支持 Node ≥ 22.19.0（只在 22、24、26 上测过）。

结果是：Node 18 上能装上 `done-coding`，一运行就报 `Invalid regular expression flags` 退出，看不出原因（2026-12-10 在 Windows + Node 18.20.1 上实测）。CI 只在 Node 22 上测。Node 18 已于 2025-04 停止维护，Node 20 已于 2026-04 停止维护。

比较过的做法：

- 只把主包改成 `>=22`：上游只承诺 22.19 起，22.0–22.18 能不能跑没有保证。
- 主命令改为用到 dex 时才加载，保住 Node 18：等于为已停止维护、CI 也不测的版本多写代码。
- 只改主包与 dex，子包维持 `>=18`：声明的范围大于实测的范围；两个下限并存，使用者要分辨哪个包要求哪个版本。

## 决定

1. 根 `package.json` 与 `packages/*` 全部声明 `engines.node >=22.19.0`。
2. `@done-coding/cli-utils` 提供 `assertNodeVersion({ name, range })`：用 semver 判断，不满足时写 stderr「<包名> 需要 Node.js <范围>，当前是 <版本>」并以退出码 1 结束。
3. `done-coding` 与 `dex` 的 bin 入口最先调用它，范围取构建时从 `package.json` 注入的 `engines.node`，检查通过后再动态 `import` 其余模块。版本要求只写在 `engines.node` 一处。

## 后果

- Node 22.19 以下运行 `done-coding` 或 `dex`，得到写明所需版本与当前版本的提示，不再是看不懂的报错。
- Node 22.19 以下安装各包时，npm、pnpm 默认给出 EBADENGINE 警告但不阻止；子包在低版本上也许还能跑，但不再承诺支持。
- 放弃 Node 18、20 属于不兼容改动，发版时各包按不兼容改动定版本。
- harness 的 markdownlint 原先为支持 Node 18 钉在 0.37 线，现在可以升级（本次未升）。
- 收回办法：把各 `engines.node` 改回去即可，版本检查会跟着放宽；去掉检查只需把两个 bin 入口改回静态 `import`。
