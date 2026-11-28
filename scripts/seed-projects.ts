import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function seedProjects() {
  console.log("Seeding initial published portfolio projects for Phase 4...");

  const resCat = await prisma.projectCategory.findUnique({ where: { slug: "residential" } });
  const comCat = await prisma.projectCategory.findUnique({ where: { slug: "commercial" } });
  const intCat = await prisma.projectCategory.findUnique({ where: { slug: "interior" } });
  const renCat = await prisma.projectCategory.findUnique({ where: { slug: "renovation" } });

  const kathmandu = await prisma.district.findFirst({ where: { name: "Kathmandu" } });
  const lalitpur = await prisma.district.findFirst({ where: { name: "Lalitpur" } });

  if (!resCat || !comCat || !intCat || !renCat) {
    console.error("Categories not found!");
    return;
  }

  const projectsData = [
    {
      title: "Budhanilkantha Contemporary Villa",
      slug: "budhanilkantha-contemporary-villa",
      categoryId: resCat.id,
      coverImageUrl: "/placeholders/project-1.jpg",
      districtId: kathmandu?.id,
      locationArea: "Budhanilkantha, Kathmandu",
      completionYear: 2025,
      areaValue: 4200,
      areaUnit: "sq ft",
      servicesProvided: JSON.stringify([
        "Turnkey Residential Construction",
        "Seismic Structural Engineering",
        "Interior Design & Custom Millwork",
      ]),
      overview:
        "A private luxury residence featuring cantilevered concrete volumes, floor-to-ceiling double-glazed openings, and integrated sustainable drainage engineered to withstand seismic zone standards.",
      clientRequirements:
        "The client required an open architectural layout maximizing valley light while maintaining strict privacy from neighboring parcels, accompanied by bespoke interior joinery.",
      designPlanning:
        "Engineered with a reinforced concrete shear wall framework, spatial continuity across split levels, and energy-efficient thermal insulation.",
      executionProcess:
        "Executed in five disciplined phases: foundation excavation in rock, seismic framing, waterproof masonry envelope, concealed MEP installation, and fine European plastering.",
      finalOutcome:
        "Delivered on schedule with complete architectural sign-offs, zero snagging defects, and seamless handover.",
      featured: true,
      published: true,
      caseStudy: {
        challenge:
          "Complex sloped terrain requiring extensive reinforced retaining walls without compromising building orientation.",
        solution:
          "Stepped foundation design with anchored micropiles and subterranean drainage channels.",
        results:
          "100% seismic compliance achieved with optimized structural material efficiency.",
        beforeImageUrl: "/placeholders/case-study-before-1.jpg",
        afterImageUrl: "/placeholders/case-study-after-1.jpg",
        beforeLabel: "Raw Sloped Site",
        afterLabel: "Completed Villa",
      },
      images: [
        {
          imageUrl: "/placeholders/project-1-gallery-1.jpg",
          altText: "Exterior facade showing concrete cantilever and floor-to-ceiling glass",
          caption: "North facade with cantilevered bedroom suite",
          sortOrder: 1,
        },
        {
          imageUrl: "/placeholders/project-1-gallery-2.jpg",
          altText: "Interior living area with double-height ceiling and custom joinery",
          caption: "Double-height main living room",
          sortOrder: 2,
        },
        {
          imageUrl: "/placeholders/project-1-gallery-3.jpg",
          altText: "Architectural staircase crafted from seasoned hardwood and steel stringers",
          caption: "Floating hardwood architectural staircase",
          sortOrder: 3,
        },
      ],
    },
    {
      title: "Jhamsikhel Commercial Corporate Annex",
      slug: "jhamsikhel-commercial-corporate-annex",
      categoryId: comCat.id,
      coverImageUrl: "/placeholders/project-2.jpg",
      districtId: lalitpur?.id,
      locationArea: "Jhamsikhel, Lalitpur",
      completionYear: 2024,
      areaValue: 8500,
      areaUnit: "sq ft",
      servicesProvided: JSON.stringify([
        "Commercial Construction",
        "HVAC & Fire Safety Infrastructure",
        "Curtain Wall Glazing",
      ]),
      overview:
        "A multi-tenant corporate headquarters featuring open-span structural floor plates, acoustic zoning, high-performance curtain wall glazing, and integrated rooftop solar infrastructure.",
      clientRequirements:
        "Maximum usable commercial floor area under municipal setback constraints with high energy performance.",
      designPlanning:
        "Post-tensioned concrete slab design reducing internal columns and expanding clear daylight spans.",
      executionProcess:
        "Precision casting of structural frames followed by unitized facade installation and modern electrical distribution panels.",
      finalOutcome:
        "Turnkey commercial facility occupied ahead of projected tenant move-in date.",
      featured: true,
      published: true,
      caseStudy: {
        challenge:
          "Restricted urban access street requiring night-time logistics for large concrete pours and steel delivery.",
        solution:
          "Detailed staging schedule coordinated with municipal authorities and off-site prefabrication.",
        results:
          "Zero neighborhood disruption and construction completed within target timeline.",
        beforeImageUrl: "/placeholders/case-study-before-2.jpg",
        afterImageUrl: "/placeholders/case-study-after-2.jpg",
        beforeLabel: "Urban Plot",
        afterLabel: "Corporate Annex",
      },
      images: [
        {
          imageUrl: "/placeholders/project-2-gallery-1.jpg",
          altText: "Commercial building glass facade reflecting evening sky",
          caption: "Front elevation with curtain wall glazing",
          sortOrder: 1,
        },
        {
          imageUrl: "/placeholders/project-2-gallery-2.jpg",
          altText: "Open plan corporate office floor with acoustic ceiling baffles",
          caption: "First floor open-plan work area",
          sortOrder: 2,
        },
      ],
    },
    {
      title: "Sanepa Penthouse Interior Transformation",
      slug: "sanepa-penthouse-interior-transformation",
      categoryId: intCat.id,
      coverImageUrl: "/placeholders/project-3.jpg",
      districtId: lalitpur?.id,
      locationArea: "Sanepa, Lalitpur",
      completionYear: 2025,
      areaValue: 2800,
      areaUnit: "sq ft",
      servicesProvided: JSON.stringify([
        "Architectural Interior Architecture",
        "Custom Walnut Joinery",
        "Acoustic & False Ceiling Lighting",
      ]),
      overview:
        "Comprehensive architectural interior execution combining seasoned walnut wall paneling, imported marble flooring, concealed linear lighting, and custom bathroom stone basins.",
      clientRequirements:
        "A calm, minimalist sanctuary prioritizing natural tactile textures and architectural lighting balance.",
      designPlanning:
        "Harmonious alignments where joinery reveals line up with architectural window mullions and recessed shadow gaps.",
      executionProcess:
        "Off-site precision joinery fabrication followed by laser-aligned on-site installation and low-VOC finishing.",
      finalOutcome:
        "An enduring residential interior that blends modern minimalism with warm organic materials.",
      featured: true,
      published: true,
      caseStudy: {
        challenge:
          "Uneven base slab levels and complex existing utility chases.",
        solution:
          "Self-leveling acoustic screed and custom engineered perimeter service chases concealed within walnut baseboards.",
        results:
          "Flawless flush transitions across all living zones and bedrooms.",
      },
      images: [
        {
          imageUrl: "/placeholders/project-3-gallery-1.jpg",
          altText: "Minimalist living space with bespoke walnut cabinetry and subtle linear lighting",
          caption: "Living room with bespoke joinery",
          sortOrder: 1,
        },
        {
          imageUrl: "/placeholders/project-3-gallery-2.jpg",
          altText: "Custom designer kitchen with granite waterfall island",
          caption: "Minimalist kitchen and dining zone",
          sortOrder: 2,
        },
      ],
    },
    {
      title: "Patan Heritage Modernization & Remodeling",
      slug: "patan-heritage-modernization-remodeling",
      categoryId: renCat.id,
      coverImageUrl: "/placeholders/project-4.jpg",
      districtId: lalitpur?.id,
      locationArea: "Patan, Lalitpur",
      completionYear: 2024,
      areaValue: 3100,
      areaUnit: "sq ft",
      servicesProvided: JSON.stringify([
        "Structural Remediation & Jacketing",
        "Heritage Facade Restoration",
        "Complete Plumbing & Electrical Overhaul",
      ]),
      overview:
        "Sensitive architectural remodeling of a heritage-adjacent brick property, introducing seismic steel frames inside while preserving traditional exterior brickwork and timber cornices.",
      clientRequirements:
        "Modern living comfort and seismic safety without compromising traditional Newari facade elements.",
      designPlanning:
        "Internal independent steel moment frame tied to new micropile foundations, leaving historic exterior envelope intact.",
      executionProcess:
        "Underpinning existing foundations section by section, inserting structural steel, and upgrading all plumbing and electrical networks.",
      finalOutcome:
        "Fully modernized, seismically safe historic home with heritage aesthetic preserved.",
      featured: true,
      published: true,
      caseStudy: {
        challenge:
          "Deteriorated load-bearing brick walls with active settlement cracks.",
        solution:
          "Structural grout injection and internal steel portal frame reinforcement.",
        results:
          "Substantial seismic upgrade exceeding standard municipal remediation guidelines.",
        beforeImageUrl: "/placeholders/case-study-before-4.jpg",
        afterImageUrl: "/placeholders/case-study-after-4.jpg",
        beforeLabel: "Cracked Traditional Masonry",
        afterLabel: "Restored & Reinforced Structure",
      },
      images: [
        {
          imageUrl: "/placeholders/project-4-gallery-1.jpg",
          altText: "Restored heritage brick exterior with seasoned timber windows",
          caption: "Preserved Newari brick and timber facade",
          sortOrder: 1,
        },
      ],
    },
  ];

  for (const proj of projectsData) {
    const { caseStudy, images, ...pData } = proj;

    const createdProject = await prisma.project.upsert({
      where: { slug: pData.slug },
      update: pData,
      create: pData,
    });

    if (caseStudy) {
      await prisma.caseStudy.upsert({
        where: { projectId: createdProject.id },
        update: caseStudy,
        create: {
          ...caseStudy,
          projectId: createdProject.id,
        },
      });
    }

    if (images && images.length > 0) {
      // Clear old images and reinsert
      await prisma.projectImage.deleteMany({ where: { projectId: createdProject.id } });
      for (const img of images) {
        await prisma.projectImage.create({
          data: {
            ...img,
            projectId: createdProject.id,
          },
        });
      }
    }
  }

  console.log("Successfully seeded 4 published portfolio projects with case studies and gallery images.");
}

seedProjects()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
