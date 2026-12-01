# @done-coding/cli-component

使用项目的 component 配置生成和管理组件。它复用 [generator](../generator/README.md) 的实例生成能力，不内置组件业务模板。

<!-- docs-site-link -->

完整文档：[使用文档](https://done-coding.github.io/cli/docs/packages/component)。

<!-- /docs-site-link -->

## 安装与使用

```bash
npm install -g @done-coding/cli-component
dc-component --help
dc-component list
dc-component add Button --list-questions
dc-component add Button
dc-component modify Button
dc-component remove Button
```

安装主包后，同样的参数可通过 `done-coding component` 使用。

## 配置与非交互调用

先在项目中准备 `.done-coding/component/` 配置。配置按就近向上及全局位置发现；项目未提供配置时，命令不会凭空生成组件模板。

```bash
dc-component add Button --env-file ./answers.json
dc-component modify Button --env '{"title":"按钮"}'
```

供答字段需与配置中的问题名称一致。先使用 `--list-questions` 查询，再填写答案；不要直接套用示例字段。`remove` 需要明确指定组件名。`list --output` 可输出组件名列表，`--path` 指定输出路径。

找不到组件时，确认执行目录、配置位置和实例名称。配置格式与模板组装能力见 [generator 文档](../generator/README.md)。

## 从 0.4.x 升级

0.4.x 不再发修复版本，有两个问题：

- 它和它依赖的 `@done-coding/cli-template` 0.8.x 把 `lodash.template` 写成 `^4.5.0`。这个范围包含坏版本 4.18.0，一旦装到它，`add` / `remove` 会报 `assignWith is not defined` 并中止。锁文件里已经锁定 4.18.0 的项目每次安装都会拿到它；用 `npm ls lodash.template` 或 `pnpm why lodash.template` 查看。
- 从 0.6 起，配置换成了生成器的批次格式。0.4.x 的 `config.json5` 不能直接用，升级时要按下文迁移。

### 暂不升级：把 lodash.template 固定到 4.18.1

4.18.1 与 0.4.x 兼容。在项目里加一条依赖覆盖，再重新安装：

- npm：`package.json` 加 `"overrides": { "lodash.template": "4.18.1" }`。
- pnpm 10 及以上：`pnpm-workspace.yaml` 加下面两行。pnpm 12 不再读 `package.json` 里的 `pnpm` 字段。
- pnpm 9 及以下：`package.json` 加 `"pnpm": { "overrides": { "lodash.template": "4.18.1" } }`。

```yaml
overrides:
  lodash.template: 4.18.1
```

依赖覆盖只对项目内安装生效。全局安装的 `dc-component` 请改为装在项目里，用 `npx dc-component` 或 `pnpm exec dc-component` 调用。

### 升级并迁移配置

1. 安装最新版：`npm install -D @done-coding/cli-component@latest`（或 `pnpm add -D`）。依赖覆盖可以一并删掉。
2. 改写 `.done-coding/component/config.json5`，对应关系见下表。`index.json` 与 `template/` 下的模板文件不用改。
3. 在干净的工作区里执行一次 `dc-component add <组件名>` 与 `dc-component list -o`，用 `git diff` 核对产物与旧版一致，再用 `dc-component remove <组件名>` 撤销。

| 0.4.x 字段 | 现行写法 | 说明 |
| --- | --- | --- |
| `componentDir` | `instanceDir`：在原值后加 `/${nameKebab}` | 实例目录，查重、删除、列表都以它为准 |
| `series` | `globalEnvData.series`，并声明 `fullName`、`fullNameKebab`、`cls` | 0.4.x 自动派生这四个变量，现行版要自己声明；写法见下例 |
| `nameExcludes` | `nameExcludes` 与 `list.nameExcludes` 两处都写 | 前者拒绝用保留名新增，后者在列表时跳过 |
| `list[].entry` | `files[]` 的一项，`strategy: "append"` | `input`、`inputData`、`output` 原样照抄 |
| `list[].index` | `files[]` 的一项，`strategy: "create"` | 同上 |
| `list[]` 的顺序 | 按原顺序展开，每一项先写 entry 再写 index | 文件按 `files[]` 的顺序处理 |
| `nameListJsonOutputPath` | 同名字段，另加 `listSerializer` | `list -o` 的输出位置与格式 |
| 无（0.4.x 内置） | `removeEmptyDir`、`dealMarkdown`、`rollbackDelNullFile`、`rollbackDelAskAsYes` 设为 `true`，`list` 设为 `{ mode: "subdir" }` | 依次为：删除后清掉空的组件目录、去掉模板文件外层的代码围栏、删除后变空的文件一并删掉、删除时不逐个确认、按子目录列出组件 |

模板里可用的变量不变：`execDir`、`templateDir`、`name`、`nameLowerFirst`、`nameKebab`、`$` 由现行版内置，`series`、`fullName`、`fullNameKebab`、`cls` 来自上表的 `globalEnvData`。0.4.x 会把 `series` 自动转成大驼峰，迁移时用 `_.upperFirst(_.camelCase('原值'))` 保持一致。

0.4.x 的配置：

```json5
{
  series: "Dc",
  nameExcludes: ["index"],
  componentDir: "${execDir}/src/components",
  list: [
    {
      entry: {
        inputData: '\n\
export { default as ${fullName} } from "./${nameKebab}"',
        output: "${execDir}/src/components/index.ts",
      },
      index: {
        input: "${templateDir}/template/component.vue.md",
        output: "${execDir}/src/components/${nameKebab}/Component.vue",
      },
    },
    {
      index: {
        input: "${templateDir}/template/index.ts.md",
        output: "${execDir}/src/components/${nameKebab}/index.ts",
      },
    },
    {
      entry: {
        inputData: "\n\
@${nameLowerFirst}Prefix: ~'@{prefix}-${nameKebab}';",
        output: "./src/styles/var.less",
      },
    },
  ],
  nameListJsonOutputPath: "./src/vite/component-name-list.json",
}
```

迁移后的配置：

```json5
{
  instanceDir: "${execDir}/src/components/${nameKebab}",
  removeEmptyDir: true,
  dealMarkdown: true,
  rollbackDelNullFile: true,
  rollbackDelAskAsYes: true,
  nameExcludes: ["index"],
  list: { mode: "subdir", nameExcludes: ["index"] },
  globalEnvData: {
    series: "${_.upperFirst(_.camelCase('Dc'))}",
    fullName: "${series ? series + name : ''}",
    fullNameKebab: "${_.kebabCase(series ? series + name : '')}",
    cls: "${_.kebabCase(series ? series + name : '')}",
  },
  files: [
    {
      strategy: "append",
      inputData: '\n\
export { default as ${fullName} } from "./${nameKebab}"',
      output: "${execDir}/src/components/index.ts",
    },
    {
      strategy: "create",
      input: "${templateDir}/template/component.vue.md",
      output: "${execDir}/src/components/${nameKebab}/Component.vue",
    },
    {
      strategy: "create",
      input: "${templateDir}/template/index.ts.md",
      output: "${execDir}/src/components/${nameKebab}/index.ts",
    },
    {
      strategy: "append",
      inputData: "\n\
@${nameLowerFirst}Prefix: ~'@{prefix}-${nameKebab}';",
      output: "./src/styles/var.less",
    },
  ],
  listSerializer: {
    fields: ["name", "nameKebab", "fullName"],
    sort: false,
    indent: 2,
    pathResolveBase: "cwd",
  },
  nameListJsonOutputPath: "./src/vite/component-name-list.json",
}
```

命令用法不变：`add`、`remove`、`list -o`、`list -p` 照旧，另新增了 `modify`。现行版按就近向上、再到用户目录的顺序查找 `.done-coding/component/`，0.4.x 只读当前目录。

MIT 许可证。
