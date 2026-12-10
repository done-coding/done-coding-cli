import { describe, it, expect, vi, afterEach } from "vitest";
import { isNodeVersionSatisfied, assertNodeVersion } from "@/node-version";

/**
 * 启动时的 Node 版本检查：范围取自包的 engines.node，当前版本可注入，便于不切换 Node 直测。
 */

const RANGE = ">=22.19.0";

afterEach(() => {
  vi.restoreAllMocks();
});

describe("isNodeVersionSatisfied", () => {
  it.each([
    ["v18.20.1", false],
    ["v20.19.0", false],
    ["v22.18.0", false],
    ["v22.19.0", true],
    ["v22.22.2", true],
    ["v24.22.2", true],
  ])("%s 对 >=22.19.0 → %s", (current, expected) => {
    expect(isNodeVersionSatisfied(RANGE, current)).toBe(expected);
  });

  it("包没声明 engines.node 时视为满足", () => {
    expect(isNodeVersionSatisfied(undefined, "v18.0.0")).toBe(true);
  });
});

describe("assertNodeVersion", () => {
  it("版本不够：写 stderr 说明要求与当前版本，退出码 1", () => {
    const stderr = vi
      .spyOn(process.stderr, "write")
      .mockImplementation(() => true);
    const exit = vi.spyOn(process, "exit").mockImplementation((() => {
      throw new Error("exit");
    }) as never);

    expect(() =>
      assertNodeVersion({
        name: "done-coding",
        range: RANGE,
        current: "v18.20.1",
      }),
    ).toThrow("exit");

    expect(exit).toHaveBeenCalledWith(1);
    const text = stderr.mock.calls.map(([chunk]) => String(chunk)).join("");
    expect(text).toContain("done-coding");
    expect(text).toContain(">=22.19.0");
    expect(text).toContain("v18.20.1");
  });

  it("版本满足：不输出、不退出", () => {
    const stderr = vi
      .spyOn(process.stderr, "write")
      .mockImplementation(() => true);
    const exit = vi.spyOn(process, "exit").mockImplementation((() => {
      throw new Error("exit");
    }) as never);

    assertNodeVersion({
      name: "done-coding",
      range: RANGE,
      current: "v22.19.0",
    });

    expect(exit).not.toHaveBeenCalled();
    expect(stderr).not.toHaveBeenCalled();
  });
});
