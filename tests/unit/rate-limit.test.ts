import { describe, it, expect, beforeEach } from "vitest";
import { checkRateLimit } from "@/lib/rate-limit";

describe("Rate Limiting (F-024)", () => {
  it("allows up to 5 requests per hour and blocks the 6th", () => {
    const testIp = `192.168.1.${Math.floor(Math.random() * 10000)}`;

    for (let i = 0; i < 5; i++) {
      const res = checkRateLimit(testIp, 5, 3600000);
      expect(res.allowed).toBe(true);
    }

    // 6th request must be blocked
    const blockedRes = checkRateLimit(testIp, 5, 3600000);
    expect(blockedRes.allowed).toBe(false);
    expect(blockedRes.remaining).toBe(0);
  });
});
