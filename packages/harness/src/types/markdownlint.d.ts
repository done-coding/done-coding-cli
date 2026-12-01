// 本包 tsconfig 为 moduleResolution: Node，不认 package.json 的 exports 子路径；
// 运行时照常从 markdownlint/sync 导入，这里只把它的类型指到库内的声明文件。
declare module "markdownlint/sync" {
  export { lintSync as lint } from "markdownlint/lib/markdownlint.mjs";
}
