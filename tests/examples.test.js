import { describe, expect, it } from "vitest";
import { isPrime, longString } from "../src/examples";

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

describe("example.isPrime", () => {
  it("return true/truthy for small Prime number", () => {
    expect(isPrime(2)).toBe(true);
    expect(isPrime(3)).toBe(true);
    expect(isPrime(3)).toBeTruthy();
  });

  it("return false/falsy for non-Prime", () => {
    expect(isPrime(1)).toBe(false);
    expect(isPrime(0)).toBe(false);
    expect(isPrime(4)).toBeFalsy();
  });
  it("matches results in an array using toEqual", () => {
    const numbers = [2, 3, 4, 5];
    const results = numbers.map(isPrime);

    expect(results).toEqual([true, true, false, true]);
  });

  it("deteces primes within a filtered list", () => {
    const numbers = [1, 2, 3, 4, 5, 6, 7];
    const results = numbers.filter(isPrime);

    expect(results).toContain(7);
    expect(results).not.toContain(6);
  });

  it("throw an error when passed a non-number", () => {
    const badCall = () => isPrime("string");
    expect(badCall).toThrow();
    expect(badCall).toThrow("input must be a number"); // exact error message I get
  });

  it("has correct type for a result", () => {
    expect(isPrime(7)).toBeTypeOf("boolean");
    expect(typeof isPrime(8)).toBe("boolean");
  });
});
