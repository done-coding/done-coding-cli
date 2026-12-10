import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

/**
 * 控制台 / 日志文件输出（env-config 的 outputConsole 与 logger）。
 * ----
 * 系统临时目录换成沙盒内含 `C:` 段的路径：在 macOS / Linux 上复现 Windows 盘符冒号
 * （`C:\Users\…\Temp`）进入日志路径的情形；日志全部落沙盒，用例结束删除。
 * 每例清掉 env-config 存在 globalThis / process.env 上的状态并重新加载模块。
 */

const FAKE_TMPDIR_KEY = "__DC_TEST_FAKE_TMPDIR__";

vi.mock("node:os", async (importOriginal) => {
  const actual = await importOriginal<typeof import("node:os")>();
  const tmpdir = () =>
    ((globalThis as Record<string, unknown>)[FAKE_TMPDIR_KEY] as
      | string
      | undefined) ?? actual.tmpdir();
  return { ...actual, default: { ...actual, tmpdir }, tmpdir };
});

const ENV_CONFIG_SYMBOL = Symbol.for("__DONE_CODING_ENV_CONFIG__");
const LOG_FILE_NAME_SYMBOL = Symbol.for("DONE_CODING_CURRENT_LOG_FILE_NAME");
const ENV_CONFIG_PROCESS_KEY = "__DONE_CODING_ENV_CONFIG___GLOBAL_CONFIG_IMAGE";
const HIJACK_PRESET_KEY = "DONE_CODING_PROCESS_CREATE_BY_HIJACK_PRESET_JSON";

let sandboxRoot = "";
let logDir = "";
const savedEnv: Record<string, string | undefined> = {};

const loadEnvConfig = () => import("@/env-config");

/** 读出日志目录下全部日志行（JSON） */
const readLogLines = (): Record<string, unknown>[] => {
  if (!fs.existsSync(logDir)) return [];
  return fs
    .readdirSync(logDir)
    .filter((name) => name.endsWith(".log"))
    .flatMap((name) =>
      fs.readFileSync(path.join(logDir, name), "utf-8").split("\n"),
    )
    .filter(Boolean)
    .map((line) => JSON.parse(line) as Record<string, unknown>);
};

beforeEach(() => {
  const realTmp = fs.realpathSync(os.tmpdir());
  sandboxRoot = fs.mkdtempSync(path.join(realTmp, "dc-output-"));
  const fakeTmp = path.join(sandboxRoot, "C:", "Temp");
  fs.mkdirSync(fakeTmp, { recursive: true });
  (globalThis as Record<string, unknown>)[FAKE_TMPDIR_KEY] = fakeTmp;
  logDir = path.join(fakeTmp, ".done-coding", "default", "output", "log");

  for (const key of [ENV_CONFIG_PROCESS_KEY, HIJACK_PRESET_KEY]) {
    savedEnv[key] = process.env[key];
    delete process.env[key];
  }
  const g = globalThis as Record<symbol, unknown>;
  delete g[ENV_CONFIG_SYMBOL];
  delete g[LOG_FILE_NAME_SYMBOL];
  vi.resetModules();
});

afterEach(() => {
  vi.restoreAllMocks();
  delete (globalThis as Record<string, unknown>)[FAKE_TMPDIR_KEY];
  for (const [key, value] of Object.entries(savedEnv)) {
    if (value === undefined) delete process.env[key];
    else process.env[key] = value;
  }
  fs.rmSync(sandboxRoot, { recursive: true, force: true });
});

describe("日志文件 logger", () => {
  it("日志路径含盘符冒号时加载不报错，写入落到该路径", async () => {
    const { logger } = await loadEnvConfig();
    logger.info({ marker: "drive-colon" });
    const lines = readLogLines();
    expect(lines).toHaveLength(1);
    expect(lines[0]).toMatchObject({ level: 30, marker: "drive-colon" });
  });

  it("没写过日志时不建日志文件", async () => {
    await loadEnvConfig();
    expect(readLogLines()).toEqual([]);
    expect(fs.existsSync(logDir) ? fs.readdirSync(logDir) : []).toHaveLength(0);
  });
});

describe("控制台 outputConsole", () => {
  it("默认：info / success / warn / error 输出到 stdout，debug 只进日志文件", async () => {
    const log = vi.spyOn(console, "log").mockImplementation(() => {});
    const { outputConsole } = await loadEnvConfig();

    outputConsole.info("i-msg");
    outputConsole.success("s-msg");
    outputConsole.warn("w-msg");
    outputConsole.error("e-msg", { detail: 1 });
    outputConsole.debug("d-msg");

    const printed = log.mock.calls.map((args) => args.map(String).join(" "));
    expect(printed).toHaveLength(4);
    expect(printed[0]).toContain("i-msg");
    expect(printed[1]).toContain("s-msg");
    expect(printed[2]).toContain("w-msg");
    expect(printed[3]).toContain("e-msg");
    // 非字符串参数原样交给 console.log，不上色
    expect(log.mock.calls[3][1]).toEqual({ detail: 1 });
    expect(printed.join("\n")).not.toContain("d-msg");

    expect(readLogLines()).toEqual([
      expect.objectContaining({
        consoleType: "DEBUG",
        consoleMessages: ["d-msg"],
      }),
    ]);
  });

  it("consoleLog=false（MCP stdio）：各级别都改写日志文件，不进 stdout", async () => {
    const log = vi.spyOn(console, "log").mockImplementation(() => {});
    const table = vi.spyOn(console, "table").mockImplementation(() => {});
    const { outputConsole, updateEnvConfig } = await loadEnvConfig();
    updateEnvConfig({ consoleLog: false, processCreateByHijack: false });

    outputConsole.info("quiet-info");
    outputConsole.error("quiet-error");
    outputConsole.table([{ a: 1 }]);

    expect(log).not.toHaveBeenCalled();
    expect(table).not.toHaveBeenCalled();
    expect(readLogLines()).toEqual([
      expect.objectContaining({
        consoleType: "INFO",
        consoleMessages: ["quiet-info"],
      }),
      expect.objectContaining({
        consoleType: "ERROR",
        consoleMessages: ["quiet-error"],
      }),
      expect.objectContaining({ consoleType: "TABLE" }),
    ]);
  });

  it("consoleLog 为类型数组：只放行列出的类型；类型数值与旧版一致（跨进程经环境变量传递）", async () => {
    const log = vi.spyOn(console, "log").mockImplementation(() => {});
    const { outputConsole, updateEnvConfig } = await loadEnvConfig();
    // 38 = ERROR：旧版写进环境变量的数值，子进程用新版读出须同义
    updateEnvConfig({ consoleLog: [38] });

    outputConsole.info("to-file");
    outputConsole.error("to-console");

    expect(log).toHaveBeenCalledTimes(1);
    expect(String(log.mock.calls[0][0])).toContain("to-console");
    expect(readLogLines()).toEqual([
      expect.objectContaining({
        consoleType: "INFO",
        consoleMessages: ["to-file"],
      }),
    ]);
  });

  it("table 走 console.table", async () => {
    const table = vi.spyOn(console, "table").mockImplementation(() => {});
    const { outputConsole } = await loadEnvConfig();
    const rows = [{ name: "a", value: 1 }];

    outputConsole.table(rows);

    expect(table).toHaveBeenCalledWith(rows);
  });
});
