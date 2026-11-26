import { describe, expect, it } from "vitest";
import { longString } from "../src/examples";

describe("examples.longest string", () => {
  it("returns the longest string", () => {
    const longest = longString("st1223", "str2");

    expect(longest).toBe("st1223");
  });

  it("returns the first string when both lenght are queal", () => {
    expect(longString("str1", "str2")).toBe("str1");
  });

  it("handles the empty string", () => {
    expect(longString("", "str2")).toBe("str2");
    expect(longString("str1", "")).toBe("str1");
    expect(longString("", "")).toBe("");
  });

  it("ignore leading/trailing whitespace", () => {
    expect(longString("    st1     ", "str2")).toBe("str2");
  });
});
