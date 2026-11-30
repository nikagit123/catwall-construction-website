import { describe, it, expect } from "vitest";
import {
  extractLeadContext,
  buildPersonalizedWhatsAppMessage,
  processChatbotMessage,
} from "@/lib/chatbot/chatbotEngine";

describe("CATWALL Chatbot – WhatsApp Conversion Strategy", () => {
  it("Scenario 1: Visitor wants to construct a house (step-by-step qualification)", () => {
    // Step 1: Initial statement
    const res1 = processChatbotMessage("I want to build a house in Biratnagar.");
    expect(res1.leadContext.projectType).toBe("Residential Construction");
    expect(res1.leadContext.location).toContain("Biratnagar");
    expect(res1.shouldOfferWhatsApp).toBe(false); // Natural qualification first

    // Step 2: User responds with floors
    const res2 = processChatbotMessage("3 floor", [], res1.leadContext);
    expect(res2.leadContext.floors).toBe("3 Storey");
    expect(res2.reply).toContain("architectural");
    expect(res2.shouldOfferWhatsApp).toBe(false);

    // Step 3: User needs full turnkey design
    const res3 = processChatbotMessage("I need everything from scratch", [], res2.leadContext);
    expect(res3.leadContext.designStatus).toContain("Turnkey");
    expect(res3.shouldOfferWhatsApp).toBe(true);
    expect(res3.whatsappMessage).toContain("- Location: Biratnagar, Nepal");
    expect(res3.whatsappMessage).toContain("- Planned storeys: 3 Storey");
    expect(res3.whatsappMessage).toContain("Turnkey architectural");
  });

  it("Scenario 2: Visitor wants interior design", () => {
    const res = processChatbotMessage("I need interior design for my apartment in Kathmandu");
    expect(res.leadContext.projectType).toBe("Interior Design & Fitout");
    expect(res.leadContext.location).toContain("Kathmandu");
    expect(res.reply).toContain("interiors");
  });

  it("Scenario 3: Visitor asks for construction prices / cost", () => {
    const res = processChatbotMessage("What is your cost per sq ft for building a house?");
    expect(res.shouldOfferWhatsApp).toBe(true);
    expect(res.ctaText).toBe("Discuss Rates on WhatsApp");
    expect(res.reply).toContain("Standard, Premium, or Luxury");
  });

  it("Scenario 4: Visitor wants renovation", () => {
    const res = processChatbotMessage("I want to renovate my old house in Lalitpur");
    expect(res.leadContext.projectType).toBe("Renovation & Remodeling");
    expect(res.leadContext.location).toContain("Lalitpur");
    expect(res.reply).toContain("Remodeling");
  });

  it("Scenario 5: Visitor asks to speak to a human directly", () => {
    const res = processChatbotMessage("Can I talk to a real person or human?");
    expect(res.shouldOfferWhatsApp).toBe(true);
    expect(res.ctaText).toBe("Continue on WhatsApp");
    expect(res.reply).toContain("senior project team");
  });

  it("Scenario 6: Visitor types in broken English", () => {
    const res = processChatbotMessage("me make 2 tala ghar in Pokhara");
    expect(res.leadContext.projectType).toBe("Residential Construction");
    expect(res.leadContext.location).toContain("Pokhara");
    expect(res.leadContext.floors).toBe("2 Storey");
  });

  it("Scenario 7: Visitor types Romanized Nepali", () => {
    const res = processChatbotMessage("Ghar banauna paryo kathmandu ma 3 floor");
    expect(res.leadContext.projectType).toBe("Residential Construction");
    expect(res.leadContext.location).toContain("Kathmandu");
    expect(res.leadContext.floors).toBe("3 Storey");
  });

  it("Scenario 8: Visitor provides incomplete details (never invents missing information)", () => {
    const context = extractLeadContext("Just looking for architecture consultation");
    const msg = buildPersonalizedWhatsAppMessage(context);
    expect(msg).toContain("Project details:");
    expect(msg).toContain("- Project type: Architectural Consultation");
    expect(msg).not.toContain("Location:");
    expect(msg).not.toContain("Planned storeys:");
  });

  it("Scenario 9: Visitor changes their requirements midway", () => {
    let ctx = extractLeadContext("I want to build in Pokhara");
    expect(ctx.location).toContain("Pokhara");

    ctx = extractLeadContext("Actually it will be in Bhaktapur with 4 floors", ctx);
    expect(ctx.location).toContain("Bhaktapur");
    expect(ctx.floors).toBe("4 Storey");
  });
});
