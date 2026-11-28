import { describe, it, expect } from "vitest";
import { sendEnquiryEmailNotifications } from "@/lib/email/send";

describe("Email Notifications (F-025)", () => {
  it("dispatches notifications safely without crashing", async () => {
    const testEnquiry = {
      referenceNumber: "ENQ-202611-9999",
      fullName: "Bikash Adhikari",
      email: "bikash@example.com",
      phone: "+977 9824000053",
      projectType: "residential-construction",
      locationArea: "Kathmandu",
      description: "Complete house construction enquiry test.",
    };

    const result = await sendEnquiryEmailNotifications(testEnquiry);
    expect(result).toBe(true);
  });
});
