import { describe, it, expect } from "vitest";
import { buildLocalBusinessJsonLd, buildArticleJsonLd } from "@/lib/seo/jsonld";

describe("JSON-LD Schema Generators (F-034)", () => {
  it("builds compliant LocalBusiness schema for Nepal construction company", () => {
    const jsonLd = buildLocalBusinessJsonLd({
      name: "CATWALL",
      url: "https://catwall.com.np",
      logo: "https://catwall.com.np/images/logo.png",
      telephone: "+977 9824000053",
      email: "info@catwall.com.np",
      address: {
        streetAddress: "Kathmandu",
        addressLocality: "Kathmandu",
        addressRegion: "Bagmati",
        addressCountry: "NP",
      },
      sameAs: ["https://facebook.com/catwall"],
    });

    expect(jsonLd["@context"]).toBe("https://schema.org");
    expect(jsonLd["@type"]).toBe("HomeAndConstructionBusiness");
    expect(jsonLd.name).toBe("CATWALL");
    expect(jsonLd.telephone).toBe("+977 9824000053");
    expect(jsonLd.address.addressCountry).toBe("NP");
  });

  it("builds compliant Article schema for insights publication", () => {
    const now = new Date();
    const jsonLd = buildArticleJsonLd({
      title: "Seismic Resilient Building Standards in Nepal",
      excerpt: "Technical considerations for structural column dimensions and rebar detailing.",
      coverImageUrl: "https://images.unsplash.com/photo-1541888946425-d0fbb186156f",
      slug: "seismic-resilient-building-standards-nepal",
      publishedAt: now,
      updatedAt: now,
      authorName: "CATWALL Engineering",
    });

    expect(jsonLd["@context"]).toBe("https://schema.org");
    expect(jsonLd["@type"]).toBe("Article");
    expect(jsonLd.headline).toBe("Seismic Resilient Building Standards in Nepal");
    expect(jsonLd.datePublished).toBe(now.toISOString());
    expect(jsonLd.author.name).toBe("CATWALL Engineering");
  });
});
