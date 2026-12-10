import semver from "semver";

/**
 * 当前 Node 版本是否满足范围（通常取自包的 `engines.node`）
 * ----
 * 没有声明范围时视为满足
 */
export const isNodeVersionSatisfied = (
  range: string | undefined,
  current: string = process.version,
): boolean => {
  if (!range) {
    return true;
  }
  return semver.satisfies(current, range, { includePrerelease: true });
};

/**
 * Node 版本不满足时写 stderr 并以退出码 1 结束进程
 * ----
 * 在 bin 入口最先调用，再动态加载其余模块：部分依赖在低版本 Node 上一加载就报错，看不出原因
 */
export const assertNodeVersion = ({
  name,
  range,
  current = process.version,
}: {
  /** 包名，用于提示 */
  name: string;
  /** 要求的版本范围，通常是 `engines.node` */
  range: string | undefined;
  /** 当前 Node 版本，缺省为 `process.version` */
  current?: string;
}) => {
  if (isNodeVersionSatisfied(range, current)) {
    return;
  }
  process.stderr.write(
    `${name} 需要 Node.js ${range}，当前是 ${current}。请升级 Node.js 后再运行。\n`,
  );
  process.exit(1);
};
