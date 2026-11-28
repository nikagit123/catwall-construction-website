import { describe, it, expect } from "vitest";
import { POST } from "@/app/api/estimate/route";
import { NextRequest } from "next/server";

describe("Estimate API (F-017)", () => {
  it("rejects invalid payload or negative area with HTTP 400", async () => {
    const req = new NextRequest("http://localhost:3000/api/estimate", {
      method: "POST",
      body: JSON.stringify({
        categoryId: "pcat-res",
        areaInput: -100, // Invalid
        areaUnit: "sq_ft",
        tierId: "tier-std",
      }),
    });

    const res = await POST(req);
    expect(res.status).toBe(400);

    const json = await res.json();
    expect(json.success).toBe(false);
    expect(json.error).toBe("Validation failed");
  });

  it("handles valid request safely returning 200 OK with unconfigured notice", async () => {
    const req = new NextRequest("http://localhost:3000/api/estimate", {
      method: "POST",
      body: JSON.stringify({
        categoryId: "pcat-res",
        areaInput: 2500,
        areaUnit: "sq_ft",
        tierId: "tier-std",
      }),
    });

    const res = await POST(req);
    expect(res.status).toBe(200);

    const json = await res.json();
    expect(json.success).toBe(true);
    expect(json.available).toBe(false);
    expect(json.message).toBe("Estimate unavailable, please request a quotation");
  });
});
