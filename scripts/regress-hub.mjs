/**
 * 跨仓回归：用本仓**本地构建**的 generator 对模板仓跑 `assemble check --all`。
 * 模板仓已提交的 templates/ 产物即回归基准；check = clean regenerate 到临时目录后 diff，不写模板仓。
 *
 * 模板仓路径只认环境变量 DC_TEMPLATE_HUB（模板仓检出根目录），不设缺省值。
 * 未设、配方目录或本地构建缺失 → 非零退出（不假绿）。
 */
import { spawnSync } from "node:child_process";
import { existsSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const generatorCli = resolve(repoRoot, "packages/generator/es/cli.mjs");

if (!process.env.DC_TEMPLATE_HUB) {
  console.error(
    "[regress-hub] 未设置环境变量 DC_TEMPLATE_HUB。\n" +
      "  设为模板仓检出的根目录（其下应有 .done-coding/generator/assemble/recipes/）后重试，\n" +
      "  例：DC_TEMPLATE_HUB=<模板仓根目录> pnpm test:hub",
  );
  process.exit(2);
}
const hubRoot = resolve(process.env.DC_TEMPLATE_HUB);

if (!existsSync(resolve(hubRoot, ".done-coding/generator/assemble/recipes"))) {
  console.error(
    `[regress-hub] 未找到模板仓配方目录：${hubRoot}/.done-coding/generator/assemble/recipes\n` +
      "  检查 DC_TEMPLATE_HUB 是否指向模板仓检出的根目录。",
  );
  process.exit(2);
}
if (!existsSync(generatorCli)) {
  console.error(
    `[regress-hub] 未找到本地 generator 构建产物：${generatorCli}\n` +
      "  先在 packages/generator 下执行 pnpm build。",
  );
  process.exit(2);
}

console.log(
  `[regress-hub] generator=${generatorCli}\n[regress-hub] hub=${hubRoot}`,
);
const { status } = spawnSync(
  process.execPath,
  [generatorCli, "assemble", "check", "--all"],
  { cwd: hubRoot, stdio: "inherit" },
);
process.exit(status ?? 1);
