import { PrismaClient } from "@prisma/client";
import bcrypt from "bcrypt";
import fs from "fs";
import path from "path";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Starting CATWALL database seed...");

  // 1. Seed Admin User
  const adminEmail = process.env.ADMIN_EMAIL || "admin@catwall.com.np";
  const adminPassword = process.env.ADMIN_PASSWORD || "ChangeThisStrongPassword123!";
  const adminName = process.env.ADMIN_NAME || "CATWALL Administrator";
  const passwordHash = await bcrypt.hash(adminPassword, 10);

  const admin = await prisma.user.upsert({
    where: { email: adminEmail },
    update: { passwordHash, name: adminName, role: "ADMIN" },
    create: {
      email: adminEmail,
      name: adminName,
      passwordHash,
      role: "ADMIN",
      isActive: true,
    },
  });
  console.log(`👤 Admin user seeded: ${admin.email}`);

  // 2. Seed Global Settings
  const settings = await prisma.setting.upsert({
    where: { id: "global" },
    update: {},
    create: {
      id: "global",
      businessName: "CATWALL",
      tagline: "Build Your Dreams",
      phone: "[PLACEHOLDER: +977 1 XXXXXXX]",
      whatsappNumber: "9800000000",
      whatsappMessage:
        "Hello CATWALL, I am interested in your construction and interior services. I would like to discuss a project.",
      email: "info@catwall.com.np",
      officeAddress: "[PLACEHOLDER: Kathmandu, Nepal]",
      operatingLocations: JSON.stringify(["Kathmandu", "Lalitpur", "Bhaktapur", "Pokhara", "Chitwan"]),
      socialLinks: JSON.stringify({
        facebook: "https://facebook.com/catwall",
        instagram: "https://instagram.com/catwall",
        linkedin: "https://linkedin.com/company/catwall",
      }),
      calculatorDisclaimer:
        "All displayed amounts are indicative estimates based on the information provided. Final project costs are subject to detailed assessment, specifications, materials and an official quotation from CATWALL.",
      unitConversionFactor: 10.7639,
    },
  });
  console.log("⚙️  Global site settings initialized.");

  // 3. Seed Hero Slides
  const initialHeroSlides = [
    {
      id: "hero-1",
      headline: "Building Spaces. Creating Legacies.",
      subtitle: "Bespoke Residential & Commercial Construction in Nepal",
      imageUrl: "/placeholders/hero-slide-1.jpg",
      altText: "Contemporary architectural residence designed with reinforced concrete and glass",
      sortOrder: 1,
    },
    {
      id: "hero-2",
      headline: "Architectural Precision. Refined Interiors.",
      subtitle: "Custom Joinery, Harmonious Lighting & Luxury Materials",
      imageUrl: "/placeholders/hero-slide-2.jpg",
      altText: "Luxury architectural interior living space with custom woodwork",
      sortOrder: 2,
    },
    {
      id: "hero-3",
      headline: "Turnkey Project Execution.",
      subtitle: "From Seismic Foundations to Turnkey Finishing",
      imageUrl: "/placeholders/hero-slide-3.jpg",
      altText: "Modern commercial building facade executed with precision engineering",
      sortOrder: 3,
    },
  ];

  for (const slide of initialHeroSlides) {
    await prisma.heroSlide.upsert({
      where: { id: slide.id },
      update: {},
      create: slide,
    });
  }
  console.log(`🖼️  Seeded ${initialHeroSlides.length} hero slides.`);

  // 4. Seed Core Services
  const services = [
    {
      id: "srv-residential",
      title: "Residential Construction",
      slug: "residential-construction",
      shortDescription:
        "Complete house construction, new residential buildings, structural and finishing work, turnkey construction.",
      fullDescription:
        "Turnkey luxury residential construction engineered to seismic standards. From robust concrete framing to custom architectural facades and fine plaster, we build enduring homes.",
      scopeBullets: JSON.stringify([
        "Complete turnkey residential construction",
        "Seismic-compliant reinforced concrete foundations and framing",
        "High-grade masonry, exterior facade cladding, and weatherproofing",
        "Sanitary, plumbing, and concealed electrical infrastructure",
        "Dedicated on-site engineering supervision and milestone billing",
      ]),
      imageUrl: "/placeholders/service-residential.jpg",
      sortOrder: 1,
    },
    {
      id: "srv-commercial",
      title: "Commercial Construction",
      slug: "commercial-construction",
      shortDescription:
        "Commercial buildings, corporate offices, retail spaces, and business premises.",
      fullDescription:
        "High-performance commercial facilities, business headquarters, and retail complexes optimized for functionality, durable aesthetics, and code compliance.",
      scopeBullets: JSON.stringify([
        "Corporate offices, commercial plazas, and mixed-use structures",
        "High-capacity structural engineering and open floor plates",
        "HVAC, fire safety, and modern building automation readiness",
        "Curtain wall glazing and commercial entrance facades",
        "Strict adherence to municipal approvals and completion schedules",
      ]),
      imageUrl: "/placeholders/service-commercial.jpg",
      sortOrder: 2,
    },
    {
      id: "srv-interiors",
      title: "Interior Design & Execution",
      slug: "interior-design",
      shortDescription:
        "Residential and commercial interiors, living rooms, designer kitchens, and custom woodwork.",
      fullDescription:
        "Bespoke interior transformations creating balanced, sophisticated spaces. Custom joinery, imported sanitaryware, acoustic planning, and refined material finishes.",
      scopeBullets: JSON.stringify([
        "Complete residential and commercial interior design execution",
        "Living areas, master bedrooms, custom kitchens, and luxury bathrooms",
        "Custom architectural cabinetry, wardrobes, and bespoke furniture",
        "Architectural false ceiling design and atmospheric lighting",
        "Imported marble, engineered hardwood, and premium paint finishes",
      ]),
      imageUrl: "/placeholders/service-interiors.jpg",
      sortOrder: 3,
    },
    {
      id: "srv-renovation",
      title: "Renovation & Remodeling",
      slug: "renovation-remodeling",
      shortDescription:
        "Complete house, room, kitchen, bathroom, and commercial property renovations.",
      fullDescription:
        "Structural remodeling and interior revitalization that upgrades older properties into contemporary architectural standards without compromising structural safety.",
      scopeBullets: JSON.stringify([
        "Structural reconfiguration and room expansion",
        "Kitchen, bathroom, and master suite modernizations",
        "Commercial fit-out updates and retail redesigns",
        "Plumbing, electrical, and waterproofing overhauls",
        "Exterior facade revitalization and roof restoration",
      ]),
      imageUrl: "/placeholders/service-renovation.jpg",
      sortOrder: 4,
    },
    {
      id: "srv-management",
      title: "Project Management & Consultation",
      slug: "project-management",
      shortDescription:
        "Initial consultation, budget planning, cost estimation, construction supervision, and quality control.",
      fullDescription:
        "Independent technical governance and supervision ensuring cost discipline, rigorous material verification, and schedule adherence for construction projects across Nepal.",
      scopeBullets: JSON.stringify([
        "Pre-construction feasibility analysis and BOQ formulation",
        "Detailed cost estimation and schedule planning",
        "On-site material testing and quality control inspections",
        "Contractor coordination and milestone delivery audits",
        "Handover inspection, snagging documentation, and warranties",
      ]),
      imageUrl: "/placeholders/service-management.jpg",
      sortOrder: 5,
    },
  ];

  for (const s of services) {
    await prisma.service.upsert({
      where: { slug: s.slug },
      update: {},
      create: s,
    });
  }
  console.log(`🔨 Seeded ${services.length} core services.`);

  // 5. Seed Project Categories
  const projectCategories = [
    { id: "cat-res", name: "Residential", slug: "residential", description: "Bespoke residences and luxury homes" },
    { id: "cat-com", name: "Commercial", slug: "commercial", description: "Corporate offices and commercial premises" },
    { id: "cat-int", name: "Interior", slug: "interior", description: "Architectural interiors and custom joinery" },
    { id: "cat-ren", name: "Renovation", slug: "renovation", description: "Structural remodeling and property renewals" },
  ];

  for (const pc of projectCategories) {
    await prisma.projectCategory.upsert({
      where: { slug: pc.slug },
      update: {},
      create: pc,
    });
  }
  console.log(`📁 Seeded ${projectCategories.length} project categories.`);

  // 6. Seed Blog Categories
  const blogCategories = [
    { id: "bcat-1", name: "Construction Guides", slug: "construction-guides" },
    { id: "bcat-2", name: "Interior Design", slug: "interior-design" },
    { id: "bcat-3", name: "Architecture", slug: "architecture" },
    { id: "bcat-4", name: "Home Planning", slug: "home-planning" },
    { id: "bcat-5", name: "Renovation", slug: "renovation" },
    { id: "bcat-6", name: "Materials & Finishes", slug: "materials-finishes" },
    { id: "bcat-7", name: "Commercial Spaces", slug: "commercial-spaces" },
  ];

  for (const bc of blogCategories) {
    await prisma.blogCategory.upsert({
      where: { slug: bc.slug },
      update: {},
      create: bc,
    });
  }
  console.log(`📚 Seeded ${blogCategories.length} blog categories.`);

  // 7. Seed Pricing Tiers & Categories (Safe Zero-Rate Fallback)
  const pricingTiers = [
    { id: "tier-std", name: "Standard", slug: "standard", description: "Quality domestic materials and solid standard finishes", sortOrder: 1 },
    { id: "tier-prem", name: "Premium", slug: "premium", description: "Upgraded architectural specifications and imported finishes", sortOrder: 2 },
    { id: "tier-lux", name: "Luxury", slug: "luxury", description: "Bespoke architectural execution, imported marble, and custom fittings", sortOrder: 3 },
  ];

  for (const pt of pricingTiers) {
    await prisma.pricingTier.upsert({
      where: { slug: pt.slug },
      update: {},
      create: pt,
    });
  }

  const pricingCategories = [
    { id: "pcat-res", name: "Residential Construction", slug: "residential-construction", sortOrder: 1 },
    { id: "pcat-com", name: "Commercial Construction", slug: "commercial-construction", sortOrder: 2 },
    { id: "pcat-int", name: "Interior Design & Execution", slug: "interior-design", sortOrder: 3 },
    { id: "pcat-ren", name: "Renovation & Remodeling", slug: "renovation-remodeling", sortOrder: 4 },
  ];

  for (const pcat of pricingCategories) {
    await prisma.pricingCategory.upsert({
      where: { slug: pcat.slug },
      update: {},
      create: pcat,
    });

    // Zero-rate safe fallback: rate is 0.0 with needsReview: true
    for (const pt of pricingTiers) {
      await prisma.pricingRate.upsert({
        where: {
          categoryId_tierId_version: {
            categoryId: pcat.id,
            tierId: pt.id,
            version: 1,
          },
        },
        update: {},
        create: {
          categoryId: pcat.id,
          tierId: pt.id,
          ratePerSqFt: 0.0, // Zero rate safe fallback
          spread: 0.10,
          needsReview: true,
          version: 1,
        },
      });
    }
  }
  console.log("💰 Seeded pricing categories and safe zero-rate tables (flagged needs_review).");

  // 8. Seed Additional Option Charges (Placeholder)
  const additionalCharges = [
    { id: "chg-false-ceiling", name: "False Ceiling & Recessed Lighting", code: "FALSE_CEILING", chargeType: "PER_SQFT", value: 0.0, needsReview: true },
    { id: "chg-custom-kitchen", name: "Custom Modular Kitchen & Stone Top", code: "MODULAR_KITCHEN", chargeType: "FIXED_LUMP_SUM", value: 0.0, needsReview: true },
    { id: "chg-smart-home", name: "Smart Automation & Security Package", code: "SMART_AUTOMATION", chargeType: "PERCENTAGE", value: 0.0, needsReview: true },
  ];

  for (const chg of additionalCharges) {
    await prisma.additionalCharge.upsert({
      where: { code: chg.code },
      update: {},
      create: chg,
    });
  }

  // 9. Seed Nepal Provinces & Districts
  const geoPath = path.join(process.cwd(), "prisma", "seed-data", "provinces-districts.json");
  if (fs.existsSync(geoPath)) {
    const geoData = JSON.parse(fs.readFileSync(geoPath, "utf8"));
    for (const prov of geoData) {
      await prisma.province.upsert({
        where: { id: prov.id },
        update: {},
        create: {
          id: prov.id,
          name: prov.name,
          nepaliName: prov.nepaliName,
          sortOrder: prov.sortOrder,
        },
      });

      for (const dist of prov.districts) {
        await prisma.district.upsert({
          where: { id: dist.id },
          update: {},
          create: {
            id: dist.id,
            provinceId: prov.id,
            name: dist.name,
          },
        });
      }
    }
    console.log("🗺️  Seeded 7 Provinces and 77 Districts of Nepal.");
  }

  console.log("✅ Seed completed successfully.");
}

main()
  .catch((e) => {
    console.error("❌ Seed failed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
