import React from "react";
import { formatCurrency } from "../currency";

describe("curreny test cases", () => {
  test("Not a number", () => {
    let curVal = "number";
    expect(formatCurrency(curVal)).toBe(undefined);
  });

  test("number.length === 1", () => {
    let curVal = "4";
    expect(formatCurrency(curVal)).toBe("4");
  });

  test("format currency in 3 numbers", () => {
    expect(formatCurrency(45623423, true, 3)).toBe("45,623,423 NPR");
  });

  test("format currency in 2 numbers", () => {
    expect(formatCurrency(45623423, true, 2)).toBe("45,62,34,23 NPR");
  });

  test("format decimal values with decimalPlaces", () => {
    let curVal = "123456.78";
    expect(formatCurrency(curVal, false, 3, 2)).toBe("123,456.78");
  });

  test("format decimal values without decimalPlaces", () => {
    let curVal = "123456.78";
    expect(formatCurrency(curVal, false, 3)).toBe("123,456.78");
  });

  test.skip("Skip formatted value", () => {
    expect(formatCurrency(45, 623, 423)).toBe("45,623,423");
  });

  test("Hide currency symbol", () => {
    let curVal = "45678";
    expect(formatCurrency(curVal, false, 3, 2)).toBe("45,678");
  });

  test("Show currency symbol", () => {
    let curVal = "45678";
    expect(formatCurrency(curVal, true, 3, 2)).toBe("45,678 NPR");
  });
});
