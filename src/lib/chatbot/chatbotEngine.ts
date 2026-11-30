export interface ProjectLeadContext {
  projectType?: string; // Residential, Commercial, Interior, Renovation, Consultation
  location?: string;
  floors?: string;
  scope?: string; // Full turnkey, structural civil only, finishes only, etc.
  designStatus?: string; // Has architectural drawings, Needs design & planning, etc.
  area?: string; // Land area or built-up area in sq ft / aana / ropani
  timeline?: string; // Immediate, 1-3 months, planning phase
  budgetNotes?: string;
}

export interface ChatbotResponse {
  reply: string;
  leadContext: ProjectLeadContext;
  shouldOfferWhatsApp: boolean;
  ctaText?: string;
  whatsappMessage?: string;
  suggestedQuestions?: string[];
}

/**
 * Normalizes input text for keyword and intent matching.
 */
function normalize(text: string): string {
  return text.toLowerCase().trim();
}

/**
 * Extracts and updates lead context from user conversation.
 */
export function extractLeadContext(
  userMessage: string,
  existingContext: ProjectLeadContext = {}
): ProjectLeadContext {
  const norm = normalize(userMessage);
  const context: ProjectLeadContext = { ...existingContext };

  // 1. Project Type
  if (
    norm.includes("interior") ||
    norm.includes("decor") ||
    norm.includes("furnish") ||
    norm.includes("fitout") ||
    norm.includes("kotha") ||
    norm.includes("room design") ||
    norm.includes("kitchen") ||
    norm.includes("modular")
  ) {
    context.projectType = context.projectType || "Interior Design & Fitout";
  } else if (
    norm.includes("renovat") ||
    norm.includes("remodel") ||
    norm.includes("marmat") ||
    norm.includes("old house") ||
    norm.includes("purano") ||
    norm.includes("extension") ||
    norm.includes("retrofitting")
  ) {
    context.projectType = context.projectType || "Renovation & Remodeling";
  } else if (
    norm.includes("commercial") ||
    norm.includes("office") ||
    norm.includes("restaurant") ||
    norm.includes("cafe") ||
    norm.includes("hotel") ||
    norm.includes("store") ||
    norm.includes("shop") ||
    norm.includes("hospital") ||
    norm.includes("clinic") ||
    norm.includes("showroom")
  ) {
    context.projectType = context.projectType || "Commercial Construction";
  } else if (
    norm.includes("build") ||
    norm.includes("construct") ||
    norm.includes("house") ||
    norm.includes("ghar") ||
    norm.includes("home") ||
    norm.includes("residence") ||
    norm.includes("bungalow") ||
    norm.includes("villa") ||
    norm.includes("apartment")
  ) {
    context.projectType = context.projectType || "Residential Construction";
  } else if (norm.includes("consult") || norm.includes("advice") || norm.includes("salah")) {
    context.projectType = context.projectType || "Architectural Consultation";
  }

  // 2. Location (Comprehensive Nepal cities and popular Valley zones)
  const nepaliCities = [
    "kathmandu",
    "lalitpur",
    "bhaktapur",
    "pokhara",
    "biratnagar",
    "chitwan",
    "butwal",
    "dharan",
    "birgunj",
    "hetauda",
    "nepalgunj",
    "damak",
    "itahari",
    "dhangadhi",
    "sanepa",
    "jhamsikhel",
    "bhaisepati",
    "budhanilkantha",
    "balkumari",
    "dhulikhel",
    "banepa",
    "kirtipur",
    "tokha",
    "thamel",
    "lazimpat",
    "baluwatar",
    "golfutar",
    "lubhu",
    "imadol",
  ];

  for (const city of nepaliCities) {
    if (norm.includes(city)) {
      context.location = city.charAt(0).toUpperCase() + city.slice(1) + ", Nepal";
      break;
    }
  }

  // 3. Floors / Storeys
  const floorMatch =
    norm.match(/(\d+(\.\d+)?)\s*(floor|storey|story|tala|flr)/i) ||
    norm.match(/(single|one|1)\s*(floor|storey|story|tala)/i) ||
    norm.match(/(two|double|2)\s*(floor|storey|story|tala)/i) ||
    norm.match(/(three|triple|3)\s*(floor|storey|story|tala)/i) ||
    norm.match(/(four|4)\s*(floor|storey|story|tala)/i) ||
    norm.match(/(five|5)\s*(floor|storey|story|tala)/i);

  if (floorMatch) {
    const val = floorMatch[1].toLowerCase();
    if (val === "single" || val === "1" || val === "one") {
      context.floors = "1 Storey";
    } else if (val === "two" || val === "2" || val === "double") {
      context.floors = "2 Storey";
    } else if (val === "three" || val === "3" || val === "triple") {
      context.floors = "3 Storey";
    } else if (val === "four" || val === "4") {
      context.floors = "4 Storey";
    } else {
      context.floors = `${floorMatch[1]} Storeys`;
    }
  } else if (norm === "3" || norm === "2" || norm === "1" || norm === "4" || norm === "2.5") {
    context.floors = `${norm} Storeys`;
  }

  // 4. Land Area / Plot Size (sq ft, aana, ropani)
  const areaMatch =
    norm.match(/(\d+(\.\d+)?)\s*(aana|ana|ropani|sq\s*ft|square\s*feet|sqft|dhur|kattha)/i);
  if (areaMatch) {
    context.area = `${areaMatch[1]} ${areaMatch[3]}`;
  }

  // 5. Design Status / Needs
  if (
    norm.includes("have design") ||
    norm.includes("already design") ||
    norm.includes("naksha cha") ||
    norm.includes("drawing ready") ||
    norm.includes("have drawing") ||
    norm.includes("passed") ||
    norm.includes("municipal pass")
  ) {
    context.designStatus = "Architectural drawings already finalized";
  } else if (
    norm.includes("need design") ||
    norm.includes("need planning") ||
    norm.includes("need everything") ||
    norm.includes("sabai") ||
    norm.includes("no design") ||
    norm.includes("naksha chaina") ||
    norm.includes("from scratch") ||
    norm.includes("turnkey")
  ) {
    context.designStatus = "Turnkey architectural & municipal planning required";
  }

  // 6. Scope
  if (
    norm.includes("turnkey") ||
    norm.includes("everything") ||
    norm.includes("sabai") ||
    norm.includes("complete") ||
    norm.includes("full") ||
    norm.includes("all in one")
  ) {
    context.scope = "Complete Turnkey Execution (Foundation to Interior Handover)";
  } else if (norm.includes("civil only") || norm.includes("structure only") || norm.includes("pillar only")) {
    context.scope = "Structural & Civil Construction Only";
  } else if (norm.includes("finishing") || norm.includes("interior only")) {
    context.scope = "Interior Fitout & Architectural Finishes Only";
  }

  // 7. Timeline
  if (norm.includes("immediately") || norm.includes("now") || norm.includes("asap") || norm.includes("urgent")) {
    context.timeline = "Ready to start immediately";
  } else if (norm.includes("month") || norm.includes("later") || norm.includes("planning")) {
    context.timeline = "In planning phase (1-3 months)";
  }

  return context;
}

/**
 * Builds an intelligent, personalized WhatsApp message containing only provided facts.
 */
export function buildPersonalizedWhatsAppMessage(context: ProjectLeadContext): string {
  const lines: string[] = [
    "Hello CATWALL Team!",
    "",
    "I was on your website and would like to discuss my project with your senior engineers and designers.",
    "",
  ];

  const hasAnyDetails =
    context.projectType ||
    context.location ||
    context.floors ||
    context.area ||
    context.scope ||
    context.designStatus ||
    context.timeline;

  if (hasAnyDetails) {
    lines.push("Project details:");
    if (context.projectType) lines.push(`- Project type: ${context.projectType}`);
    if (context.location) lines.push(`- Location: ${context.location}`);
    if (context.area) lines.push(`- Land / Space Area: ${context.area}`);
    if (context.floors) lines.push(`- Planned storeys: ${context.floors}`);
    if (context.designStatus) lines.push(`- Architectural drawings: ${context.designStatus}`);
    if (context.scope) lines.push(`- Scope of work: ${context.scope}`);
    if (context.timeline) lines.push(`- Target timeline: ${context.timeline}`);
    lines.push("");
  }

  lines.push("I would like to receive technical advice, discuss site feasibility, and explore the next steps. Thank you!");

  return lines.join("\n");
}

/**
 * Generates the intelligent chatbot sales conversation and contextual WhatsApp conversion CTA.
 */
export function processChatbotMessage(
  userMessage: string,
  history: { sender: "user" | "bot"; text: string }[] = [],
  currentContext: ProjectLeadContext = {}
): ChatbotResponse {
  const norm = normalize(userMessage);
  const updatedContext = extractLeadContext(userMessage, currentContext);

  // 1. Human Handoff / Direct WhatsApp Request
  if (
    norm.includes("human") ||
    norm.includes("person") ||
    norm.includes("agent") ||
    norm.includes("talk to someone") ||
    norm.includes("call me") ||
    norm.includes("phone number") ||
    norm.includes("whatsapp") ||
    norm.includes("contact person") ||
    norm.includes("real person") ||
    norm.includes("manche") ||
    norm.includes("kura garna") ||
    norm.includes("speak to")
  ) {
    return {
      reply:
        "I would be glad to connect you directly with our senior project team! We can transition your requirements directly to WhatsApp so our team can review your site specifics and discuss next steps in real time.",
      leadContext: updatedContext,
      shouldOfferWhatsApp: true,
      ctaText: "Continue on WhatsApp",
      whatsappMessage: buildPersonalizedWhatsAppMessage(updatedContext),
    };
  }

  // 2. Cost / Pricing / Quotation Inquiries
  if (
    norm.includes("price") ||
    norm.includes("cost") ||
    norm.includes("rate") ||
    norm.includes("paisa") ||
    norm.includes("estimate") ||
    norm.includes("quotation") ||
    norm.includes("budget") ||
    norm.includes("katti lagcha") ||
    norm.includes("charges")
  ) {
    return {
      reply:
        "Construction and interior rates in Nepal vary according to structural engineering standards (seismic frame design, reinforcement quality) and interior finish tier (Standard, Premium, or Luxury finishes):\n\n" +
        "• Civil & Structural: Typically ranges from NPR 2,800 to 3,600+ per sq ft depending on soil conditions and structural depth.\n" +
        "• Turnkey Complete: Typically NPR 4,200 to 7,500+ per sq ft including complete architectural finishes, custom cabinetry, sanitaryware, and electrical installations.\n\n" +
        "Would you like our engineering team to calculate a custom estimate based on your exact square footage on WhatsApp?",
      leadContext: updatedContext,
      shouldOfferWhatsApp: true,
      ctaText: "Discuss Rates on WhatsApp",
      whatsappMessage: buildPersonalizedWhatsAppMessage(updatedContext),
    };
  }

  // 3. Materials / Standards / Earthquake Safety
  if (
    norm.includes("material") ||
    norm.includes("quality") ||
    norm.includes("cement") ||
    norm.includes("steel") ||
    norm.includes("earthquake") ||
    norm.includes("safety") ||
    norm.includes("seismic") ||
    norm.includes("standard")
  ) {
    return {
      reply:
        "At CATWALL, architectural integrity and seismic safety are paramount. We strictly build in accordance with Nepal National Building Code (NBC 105:2020) and IS codes:\n\n" +
        "• High-grade Fe 500D TMT reinforcement steel from approved rolling mills\n" +
        "• OPC 43/53 grade cement for structural columns and beam frameworks\n" +
        "• Dedicated on-site civil engineers overseeing concrete slump testing and cube compression checks\n" +
        "• Transparent material logs and batch test reports delivered directly to clients.\n\n" +
        "Would you like to review our material grade sheets and engineering specifications on WhatsApp?",
      leadContext: updatedContext,
      shouldOfferWhatsApp: true,
      ctaText: "Discuss Specifications on WhatsApp",
      whatsappMessage: buildPersonalizedWhatsAppMessage(updatedContext),
    };
  }

  // 4. Municipal Drawing & Building Permit Process
  if (
    norm.includes("permit") ||
    norm.includes("pass") ||
    norm.includes("naksha") ||
    norm.includes("municipal") ||
    norm.includes("approval") ||
    norm.includes("government") ||
    norm.includes("drawing")
  ) {
    return {
      reply:
        "CATWALL provides full turnkey municipal coordination across Kathmandu Valley and major municipalities in Nepal. We handle:\n\n" +
        "1. Complete architectural layout & 3D elevations\n" +
        "2. Structural engineering calculations & seismic analysis\n" +
        "3. MEP (Electrical, Plumbing & Drainage) drawings\n" +
        "4. Municipal permit processing (Ijazat Patra) and completion certificate (Nirman Sampanna Patra).\n\n" +
        "Do you already have land surveyed, or should our team coordinate a site inspection?",
      leadContext: updatedContext,
      shouldOfferWhatsApp: false,
    };
  }

  // 4b. Site Visit / Inspection / Land Survey
  if (
    norm.includes("site visit") ||
    norm.includes("inspection") ||
    norm.includes("land survey") ||
    norm.includes("soil test") ||
    norm.includes("ground check") ||
    norm.includes("visit garna") ||
    norm.includes("site herna") ||
    norm.includes("jamin") ||
    norm.includes("topograph")
  ) {
    return {
      reply:
        "CATWALL conducts thorough preliminary site assessments before any project commencement. Our site evaluation includes:\n\n" +
        "• Topographical survey & land boundary verification\n" +
        "• Soil bearing capacity test (Standard Penetration Test)\n" +
        "• Drainage evaluation & water table assessment\n" +
        "• Access road and utility availability review\n\n" +
        "Would you like to schedule a site inspection with our engineering team?",
      leadContext: updatedContext,
      shouldOfferWhatsApp: true,
      ctaText: "Schedule Site Visit on WhatsApp",
      whatsappMessage: buildPersonalizedWhatsAppMessage(updatedContext),
    };
  }

  // 4c. Timeline / Duration / How Long
  if (
    norm.includes("how long") ||
    norm.includes("timeline") ||
    norm.includes("duration") ||
    norm.includes("time take") ||
    norm.includes("kati din") ||
    norm.includes("kati mahina") ||
    norm.includes("months") ||
    norm.includes("kati samay") ||
    norm.includes("completion time")
  ) {
    return {
      reply:
        "Construction timelines in Nepal depend on project scale, municipal approval speed, site conditions, and monsoon scheduling. Typical durations:\n\n" +
        "• 2.5 BHK Residential: 8–12 months\n" +
        "• 3-Storey Residential: 12–18 months\n" +
        "• Commercial / Institutional: 18–30 months\n\n" +
        "These include architectural planning, municipal approval, structural casting, and interior handover. Monsoon season (June–September) may affect outdoor concreting schedules.\n\n" +
        "What type of project are you planning?",
      leadContext: updatedContext,
      shouldOfferWhatsApp: false,
      suggestedQuestions: ["Residential house", "Commercial building", "What about interior work timeline?"],
    };
  }

  // 4d. Supervision / Project Management / Quality
  if (
    norm.includes("supervision") ||
    norm.includes("project manager") ||
    norm.includes("monitoring") ||
    norm.includes("site engineer") ||
    norm.includes("quality check") ||
    norm.includes("progress report") ||
    norm.includes("herchah") ||
    norm.includes("engineer basne")
  ) {
    return {
      reply:
        "Every CATWALL project is assigned a dedicated site engineer and project manager who ensures strict quality governance:\n\n" +
        "• Weekly progress reports with photo documentation\n" +
        "• Concrete cube compression test results at 7-day and 28-day intervals\n" +
        "• Steel reinforcement inspection before every pour\n" +
        "• Daily construction log accessible to clients\n" +
        "• Transparent material procurement and batch tracking\n\n" +
        "Our clients receive real-time project visibility from foundation to handover.",
      leadContext: updatedContext,
      shouldOfferWhatsApp: false,
      suggestedQuestions: ["What materials do you use?", "What about warranty?", "How long does construction take?"],
    };
  }

  // 4e. Warranty / Guarantee / After Construction
  if (
    norm.includes("warranty") ||
    norm.includes("guarantee") ||
    norm.includes("after service") ||
    norm.includes("maintenance") ||
    norm.includes("guarantee kati") ||
    norm.includes("barsa") ||
    norm.includes("post construction") ||
    norm.includes("defect") ||
    norm.includes("leakage")
  ) {
    return {
      reply:
        "CATWALL stands behind the quality of our construction with structured warranties:\n\n" +
        "• Structural warranty on RCC framework and load-bearing elements\n" +
        "• Waterproofing warranty on terraces and wet areas\n" +
        "• Post-completion support for plumbing, electrical, and joinery adjustments\n" +
        "• Transparent defect liability period documented in contract\n\n" +
        "Specific warranty durations are discussed during the contract phase based on project scope. Would you like to discuss warranty specifics for your project?",
      leadContext: updatedContext,
      shouldOfferWhatsApp: true,
      ctaText: "Discuss Warranty on WhatsApp",
      whatsappMessage: buildPersonalizedWhatsAppMessage(updatedContext),
    };
  }

  // 4f. Payment Terms / Installment / EMI
  if (
    norm.includes("payment") ||
    norm.includes("installment") ||
    norm.includes("emi") ||
    norm.includes("kista") ||
    norm.includes("advance") ||
    norm.includes("down payment") ||
    norm.includes("tirne") ||
    norm.includes("milestone")
  ) {
    return {
      reply:
        "CATWALL structures transparent milestone-based payment schedules aligned with construction progress:\n\n" +
        "• Booking advance upon contract signing\n" +
        "• Foundation completion milestone\n" +
        "• Superstructure (column, beam, slab) milestone\n" +
        "• Interior finishing & MEP milestone\n" +
        "• Final handover and documentation\n\n" +
        "Each payment is released against verified construction milestones with photographic evidence. No hidden charges or unscheduled demands.",
      leadContext: updatedContext,
      shouldOfferWhatsApp: true,
      ctaText: "Discuss Payment Terms on WhatsApp",
      whatsappMessage: buildPersonalizedWhatsAppMessage(updatedContext),
    };
  }

  // 4g. What Does CATWALL Do / About / Company Info
  if (
    norm.includes("what do you do") ||
    norm.includes("about catwall") ||
    norm.includes("company") ||
    norm.includes("ke garne") ||
    norm.includes("service haru") ||
    norm.includes("what services") ||
    norm.includes("who are you") ||
    norm.includes("tell me about")
  ) {
    return {
      reply:
        "CATWALL is a Nepal-based construction and interior design firm providing complete turnkey building solutions:\n\n" +
        "• Architectural planning & 3D visualization\n" +
        "• Municipal coordination & permit processing\n" +
        "• Structural engineering & seismic-resilient construction\n" +
        "• Luxury interior fitouts & custom joinery\n" +
        "• Project supervision & quality management\n\n" +
        "We operate across Kathmandu Valley, Pokhara, Biratnagar, Chitwan, and other major municipalities in Nepal.\n\n" +
        "What type of project are you considering?",
      leadContext: updatedContext,
      shouldOfferWhatsApp: false,
      suggestedQuestions: ["I want to build a house", "Interior design", "Renovation", "What are your rates?"],
    };
  }

  // 4h. Thank You / Appreciation
  if (
    norm.includes("thank") ||
    norm.includes("dhanyabad") ||
    norm.includes("dhanyabaad") ||
    norm === "thanks" ||
    norm === "ok thanks" ||
    norm === "great thanks"
  ) {
    return {
      reply:
        "Thank you for your interest in CATWALL! We truly appreciate your time. Our team is always available to assist you with any construction or interior project across Nepal.\n\n" +
        "Feel free to reach out anytime — whether here or directly on WhatsApp.",
      leadContext: updatedContext,
      shouldOfferWhatsApp: true,
      ctaText: "Talk to CATWALL on WhatsApp",
      whatsappMessage: buildPersonalizedWhatsAppMessage(updatedContext),
    };
  }

  // 4b. Site Visit / Inspection / Land Survey
  if (
    norm.includes("site visit") ||
    norm.includes("inspection") ||
    norm.includes("land survey") ||
    norm.includes("soil test") ||
    norm.includes("ground check") ||
    norm.includes("site check") ||
    norm.includes("site inspect") ||
    norm.includes("topograph") ||
    norm.includes("bearing capacity") ||
    norm.includes("drainage check")
  ) {
    return {
      reply:
        "CATWALL conducts comprehensive preliminary site assessments before any construction begins. Our evaluation includes:\n\n" +
        "• Topographical survey of the land and surrounding terrain\n" +
        "• Soil bearing capacity test to determine foundation engineering requirements\n" +
        "• Drainage evaluation and water table analysis\n" +
        "• Access road and construction logistics assessment\n\n" +
        "Would you like to schedule a site inspection with our engineering team on WhatsApp?",
      leadContext: updatedContext,
      shouldOfferWhatsApp: true,
      ctaText: "Schedule Site Visit on WhatsApp",
      whatsappMessage: buildPersonalizedWhatsAppMessage(updatedContext),
      suggestedQuestions: [
        "How much does a site inspection cost?",
        "What happens after the site visit?",
        "How long does a soil test take?",
      ],
    };
  }

  // 4c. Timeline / Duration / How Long
  if (
    norm.includes("how long") ||
    norm.includes("duration") ||
    norm.includes("timeline") ||
    norm.includes("kati din") ||
    norm.includes("kati mahina") ||
    norm.includes("time take") ||
    norm.includes("time frame") ||
    norm.includes("how many month") ||
    norm.includes("completion time") ||
    (norm.includes("kati") && norm.includes("time"))
  ) {
    return {
      reply:
        "Construction timelines in Nepal depend on project scale, municipal approval speed, site access, and monsoon scheduling. Here are typical durations for CATWALL projects:\n\n" +
        "• 2.5 BHK Residential: 8–12 months\n" +
        "• 3-Storey Residential Building: 12–18 months\n" +
        "• Commercial / Institutional Projects: 18–30 months\n\n" +
        "We provide detailed Gantt-chart scheduling at the planning phase so you have full visibility into milestones. What type of project are you planning?",
      leadContext: updatedContext,
      shouldOfferWhatsApp: false,
      suggestedQuestions: [
        "I want to build a house",
        "What about during monsoon season?",
        "Can you fast-track construction?",
      ],
    };
  }

  // 4d. Supervision / Project Management
  if (
    norm.includes("supervision") ||
    norm.includes("project manager") ||
    norm.includes("monitoring") ||
    norm.includes("site engineer") ||
    norm.includes("quality check") ||
    norm.includes("quality control") ||
    norm.includes("supervise") ||
    norm.includes("who will manage") ||
    norm.includes("progress report") ||
    norm.includes("oversight")
  ) {
    return {
      reply:
        "CATWALL assigns a dedicated site engineer and project manager to every project. Our supervision framework includes:\n\n" +
        "• Daily on-site engineering oversight during active construction phases\n" +
        "• Weekly progress reports with photographic documentation shared directly with clients\n" +
        "• Concrete cube test results and structural compliance verification at every critical milestone\n" +
        "• Transparent communication channel so you are informed at every stage\n\n" +
        "Would you like to know more about our construction process or discuss your project specifics?",
      leadContext: updatedContext,
      shouldOfferWhatsApp: false,
      suggestedQuestions: [
        "What materials do you use?",
        "How long does construction take?",
        "I want to build a house",
      ],
    };
  }

  // 4e. Warranty / Guarantee / After Construction
  if (
    norm.includes("warranty") ||
    norm.includes("guarantee") ||
    norm.includes("after service") ||
    norm.includes("maintenance") ||
    norm.includes("after construction") ||
    norm.includes("post completion") ||
    norm.includes("guarantee kati barsa") ||
    norm.includes("kati barsa") ||
    norm.includes("defect") ||
    norm.includes("after handover")
  ) {
    return {
      reply:
        "CATWALL stands behind the quality of every project we deliver. Our post-completion assurance includes:\n\n" +
        "• Structural warranty on RCC frameworks covering columns, beams, and slab integrity\n" +
        "• Waterproofing warranty on terraces and wet areas\n" +
        "• Post-completion support for any construction-related concerns during the warranty period\n\n" +
        "For specific warranty durations and coverage details tailored to your project scope, we recommend discussing directly with our project team on WhatsApp.",
      leadContext: updatedContext,
      shouldOfferWhatsApp: false,
      suggestedQuestions: [
        "Discuss warranty details on WhatsApp",
        "What materials do you use?",
        "What is your construction process?",
      ],
    };
  }

  // 4f. Payment / Installment / EMI
  if (
    norm.includes("payment") ||
    norm.includes("installment") ||
    norm.includes("emi") ||
    norm.includes("kista") ||
    norm.includes("advance") ||
    norm.includes("down payment") ||
    norm.includes("pay schedule") ||
    norm.includes("payment term") ||
    norm.includes("how to pay") ||
    norm.includes("financing")
  ) {
    return {
      reply:
        "CATWALL structures transparent milestone-based payments so you always know exactly what you are paying for. Our typical payment schedule follows these phases:\n\n" +
        "1. Booking Advance — upon signing the construction agreement\n" +
        "2. Foundation Completion — after pile/footing and plinth construction\n" +
        "3. Superstructure — upon completion of columns, beams, and slab casting\n" +
        "4. Finishes — during interior and exterior finishing work\n" +
        "5. Final Handover — balance payment on project completion and handover\n\n" +
        "Would you like to discuss a detailed payment schedule customized to your project on WhatsApp?",
      leadContext: updatedContext,
      shouldOfferWhatsApp: true,
      ctaText: "Discuss Payment Terms on WhatsApp",
      whatsappMessage: buildPersonalizedWhatsAppMessage(updatedContext),
      suggestedQuestions: [
        "What are your construction rates?",
        "How long does construction take?",
        "I want to build a house",
      ],
    };
  }

  // 4g. Thank You / Appreciation
  if (
    norm.includes("thank you") ||
    norm.includes("thanks") ||
    norm.includes("dhanyabad") ||
    norm.includes("dhanyabaad") ||
    norm === "ty" ||
    norm === "thx" ||
    norm.includes("appreciate")
  ) {
    return {
      reply:
        "Thank you for your time and interest! It has been a pleasure assisting you. CATWALL is committed to delivering architectural excellence and construction integrity across Nepal.\n\n" +
        "Feel free to come back anytime you have questions — we are always here to help with your building journey!",
      leadContext: updatedContext,
      shouldOfferWhatsApp: false,
      suggestedQuestions: [
        "I want to build a house",
        "What are your construction rates?",
        "Tell me about CATWALL",
      ],
    };
  }

  // 4h. What Does CATWALL Do / Who Are You / About
  if (
    norm.includes("what do you do") ||
    norm.includes("what services") ||
    norm.includes("ke garne ho") ||
    norm.includes("about catwall") ||
    norm.includes("company info") ||
    norm.includes("who are you") ||
    norm.includes("tell me about") ||
    norm.includes("what is catwall") ||
    norm.includes("your services") ||
    norm.includes("ke garnu huncha")
  ) {
    return {
      reply:
        "CATWALL is a Nepal-based construction and interior design firm providing complete turnkey building solutions. Our expertise spans:\n\n" +
        "• Architectural planning and 3D visualization\n" +
        "• Municipal drawing coordination and permit processing\n" +
        "• Structural engineering and seismic-compliant construction\n" +
        "• Luxury interior fitouts, modular kitchens, and custom joinery\n" +
        "• Renovation and structural retrofitting\n\n" +
        "We operate across Kathmandu Valley, Pokhara, Biratnagar, Chitwan, and other major municipalities in Nepal. How can we help you today?",
      leadContext: updatedContext,
      shouldOfferWhatsApp: false,
      suggestedQuestions: [
        "I want to build a house",
        "Interior design for my apartment",
        "What are your construction rates?",
        "I need a renovation",
      ],
    };
  }

  // 5. Interior Design & Turnkey Fitout
  if (norm.includes("interior") && !updatedContext.floors) {
    return {
      reply:
        `That's wonderful! CATWALL specializes in bespoke luxury and contemporary architectural interiors in ${updatedContext.location || "Nepal"}.\n\n` +
        "Are you planning interiors for a newly constructed space, or an existing home/commercial space?",
      leadContext: updatedContext,
      shouldOfferWhatsApp: false,
    };
  }

  // 5b. Renovation & Remodeling
  if (norm.includes("renovat") && !updatedContext.floors) {
    return {
      reply:
        `Great! Remodeling and structural renovation in ${updatedContext.location || "Nepal"} can dramatically elevate living comfort and seismic safety.\n\n` +
        "Are you looking to upgrade full structural elements, or primarily interior finishes and layout refactoring?",
      leadContext: updatedContext,
      shouldOfferWhatsApp: false,
    };
  }

  // 6. Natural Sales Funnel (Step-by-Step Qualification)
  // Step A: Known Project Type, need location & storeys
  if (updatedContext.projectType && !updatedContext.location) {
    return {
      reply: `That is great! CATWALL has engineered residential and commercial landmarks across Nepal. In which city or area is your project site located (e.g., Kathmandu, Pokhara, Biratnagar, Lalitpur)?`,
      leadContext: updatedContext,
      shouldOfferWhatsApp: false,
    };
  }

  // Step B: Known Location, need storeys or size
  if (updatedContext.projectType && updatedContext.location && !updatedContext.floors && !updatedContext.area) {
    return {
      reply: `Excellent, ${updatedContext.location} is an active region for our engineering operations. What is the scale of your build—how many storeys or what total square footage / aana plot are you envisioning?`,
      leadContext: updatedContext,
      shouldOfferWhatsApp: false,
    };
  }

  // Step C: Known Storeys or Area, need design status
  if ((updatedContext.floors || updatedContext.area) && !updatedContext.designStatus) {
    return {
      reply: `Got it! A ${updatedContext.floors || updatedContext.area} build in ${updatedContext.location || "Nepal"}. Do you already have approved architectural drawings ready, or would you need CATWALL's design team to start from conceptual planning?`,
      leadContext: updatedContext,
      shouldOfferWhatsApp: false,
    };
  }

  // Step D: Qualified Lead (Has Project Type, Location, Storeys/Area, and Design Status)
  if (updatedContext.designStatus || (updatedContext.projectType && updatedContext.floors && updatedContext.location)) {
    return {
      reply:
        `Thank you for providing those key project parameters. We have a clear understanding of your requirements for ${updatedContext.projectType} in ${updatedContext.location}.\n\n` +
        `Our senior project engineers can provide a structured feasibility review, schedule a site assessment, and discuss preliminary timeline and milestones. Shall we connect directly on WhatsApp?`,
      leadContext: updatedContext,
      shouldOfferWhatsApp: true,
      ctaText: "Continue on WhatsApp",
      whatsappMessage: buildPersonalizedWhatsAppMessage(updatedContext),
    };
  }

  // 7. General Greetings
  if (
    norm === "hi" ||
    norm === "hello" ||
    norm === "namaste" ||
    norm === "hey" ||
    norm.includes("good morning") ||
    norm.includes("good afternoon")
  ) {
    return {
      reply:
        "Namaste! Welcome to CATWALL. We specialize in bespoke turnkey construction, architecture, and luxury interior fitouts across Nepal.\n\n" +
        "Are you planning a new residential home, commercial structure, interior transformation, or structural renovation?",
      leadContext: updatedContext,
      shouldOfferWhatsApp: false,
      suggestedQuestions: ["I want to build a house", "Interior design for my apartment", "What are your construction rates?", "I need a renovation"],
    };
  }

  // 8. General Informative Fallback
  return {
    reply:
      "Thank you for sharing your thoughts! CATWALL manages projects from conceptual 3D architecture and municipal approval through to structural handover and bespoke interior joinery.\n\n" +
      "To give you precise information tailored to your plot, our project managers are ready to assist you directly on WhatsApp.",
    leadContext: updatedContext,
    shouldOfferWhatsApp: true,
    ctaText: "Talk to CATWALL on WhatsApp",
    whatsappMessage: buildPersonalizedWhatsAppMessage(updatedContext),
    suggestedQuestions: ["What do you do?", "How long does construction take?", "What materials do you use?"],
  };
}
