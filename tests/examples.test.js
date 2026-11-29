import { describe, expect, it } from "vitest";
import { isPrime, longString, shippingCost } from "../src/examples";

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

describe("examples.isPrime-2", () => {
  it("treats 0 and 1 as non-prime, and 2 as a prime", () => {
    expect(isPrime(0)).toBe(false);
    expect(isPrime(1)).toBe(false);
    expect(isPrime(2)).toBe(true);
  });

  it("return false for all even number > 2", () => {
    expect(isPrime(4)).toBe(false);
    expect(isPrime(100)).toBe(false);
    expect(isPrime(40)).toBe(false);
  });

  it("identify commn prime", () => {
    expect(isPrime(3)).toBe(true);
    expect(isPrime(5)).toBe(true);
  });

  it("retrun false for perfect squars realibaly", () => {
    expect(isPrime(49)).toBe(false);
    expect(isPrime(121)).toBe(false);
  });

  it("return false for non-integare", () => {
    expect(isPrime(2.5)).toBe(false);
  });
  it("throw an error for non-number inputs", () => {
    const badCall = () => isPrime("ddsds");

    expect(badCall).toThrow();
  });
});

describe("examples.shippingCost", () => {
  // loose test
  // it("returns a number", () => {
  //   expect(shippingCost(2)).toBeTypeOf("number");
  // });

  it("charges correct price for interior weight", () => {
    expect(shippingCost(0.5)).toBe(3.99);
    expect(shippingCost(3)).toBe(5.99);
    expect(shippingCost(10)).toBe(8.99);
    expect(shippingCost(25)).toBe(14.99);
  });

  it("charges correct prices at boundries", () => {
    expect(shippingCost(1)).toBe(3.99);
    expect(shippingCost(5)).toBe(5.99);
    expect(shippingCost(20)).toBe(8.99);
    expect(shippingCost(21)).toBe(14.99);
  });

  it("apply a FREESHIPPING coupon exactly", () => {
    expect(shippingCost(1, "FREESHIPPING")).toBe(0);
    expect(shippingCost(21, "FREESHIPPING")).toBe(0);
  });

  it("ignores non-matching coupon", () => {
    expect(shippingCost(1, "freeshipping")).toBe(3.99);
    expect(shippingCost(1, "nothing")).toBe(3.99);
    expect(shippingCost(1)).toBe(3.99);
  });

  it("throws an error for invalid weight", () => {
    // very tight one
    // expect(() => shippingCost(0)).toThrow("Weight must be greater than 0");

    expect(() => shippingCost(0)).toThrow(/(?=.*weight)(?=.*0)/i);
    expect(() => shippingCost(-5)).toThrow(/(?=.*weight)(?=.*0)/i);
    expect(() => shippingCost("-2")).toThrow(/(?=.*weight)(?=.*number)/i);
  });

  it("throw when a coupon is not a string", () => {
    expect(() => shippingCost(10, 10)).toThrow(/coupon/i);
    expect(() => shippingCost(10, null)).toThrow(/coupon/i);
  });
});
