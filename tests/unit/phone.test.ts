import { describe, it, expect } from "vitest";
import { isValidNepalPhone, formatNepalPhone } from "@/lib/nepal/phone";

describe("Nepal Phone Validation (F-020)", () => {
  it("validates standard Nepal mobile numbers", () => {
    expect(isValidNepalPhone("9841234567")).toBe(true);
    expect(isValidNepalPhone("9741234567")).toBe(true);
    expect(isValidNepalPhone("9824000053")).toBe(true);
    expect(isValidNepalPhone("+977 9824000053")).toBe(true);
    expect(isValidNepalPhone("+977 9841234567")).toBe(true);
    expect(isValidNepalPhone("977-9801234567")).toBe(true);
  });

  it("validates Nepal landline numbers", () => {
    expect(isValidNepalPhone("014234567")).toBe(true);
    expect(isValidNepalPhone("+977 1 4234567")).toBe(true);
  });

  it("rejects invalid phone numbers", () => {
    expect(isValidNepalPhone("")).toBe(false);
    expect(isValidNepalPhone("12345")).toBe(false);
    expect(isValidNepalPhone("98412345")).toBe(false); // only 8 digits
    expect(isValidNepalPhone("8841234567")).toBe(false); // starts with 8
    expect(isValidNepalPhone("abcdefghij")).toBe(false);
  });

  it("formats mobile numbers with standard +977 prefix", () => {
    expect(formatNepalPhone("9841234567")).toBe("+977 9841234567");
    expect(formatNepalPhone("+977 9841234567")).toBe("+9779841234567");
  });
});
