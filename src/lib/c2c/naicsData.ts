export interface Vendor {
  name: string;
  awards: number;
  totalValue: string;
  valueNumeric: number; // For chart calculations
}

export interface NAICSCategory {
  code: string;
  title: string;
  isPriority: boolean;
  overview: {
    industrySize: string;
    averageAwardRange?: string;
    topPerformers?: string;
    typicalContractSize?: string;
    highActivityAgencies?: string;
    typicalWork?: string;
  };
  summary: string;
  topVendorsByAwards: Vendor[];
  topVendorsByValue: Vendor[];
  keyTakeaways: string[];
}

export const naicsCategories: NAICSCategory[] = [
  {
    code: "236220",
    title: "Commercial & Institutional Building Construction",
    isPriority: false,
    overview: {
      industrySize: "Multi-billion-dollar market, led by large primes",
      averageAwardRange: "$5M–$100M",
      topPerformers: "Clark Construction, Hensel Phelps, BL Harbert",
    },
    summary: "This is the heavy-hitter category in federal construction — large primes dominate the big awards, while small businesses thrive in task orders and subcontracting under IDIQs/MATOCs.",
    topVendorsByAwards: [
      { name: "CCI Utility & Construction Services, LLC", awards: 615, totalValue: "$141.9M", valueNumeric: 141.9 },
      { name: "Olgoonik Enterprises, LLC", awards: 239, totalValue: "$73.1M", valueNumeric: 73.1 },
      { name: "Midnight Sun–Centennial JV, LLC", awards: 227, totalValue: "$42.1M", valueNumeric: 42.1 },
      { name: "Native American Services Corp.", awards: 185, totalValue: "$54.9M", valueNumeric: 54.9 },
      { name: "Etolin Strait Partners, LLC", awards: 162, totalValue: "$37.9M", valueNumeric: 37.9 },
    ],
    topVendorsByValue: [
      { name: "Clark Construction Group LLC", awards: 15, totalValue: "$1.63B", valueNumeric: 1630 },
      { name: "Hensel Phelps Construction Co.", awards: 50, totalValue: "$1.35B", valueNumeric: 1350 },
      { name: "BL Harbert International LLC", awards: 62, totalValue: "$1.01B", valueNumeric: 1010 },
      { name: "Caddell Construction Co. (DE), LLC", awards: 25, totalValue: "$979.3M", valueNumeric: 979.3 },
      { name: "Brasfield & Gorrie LLC", awards: 18, totalValue: "$586.9M", valueNumeric: 586.9 },
    ],
    keyTakeaways: [
      "Dominated by large primes and global GCs; smaller firms succeed via subcontracts on military/federal bases.",
      "Alaskan Native and 8(a) firms lead mid-tier awards — this is where C2C can find entry points.",
      "Use this NAICS for selective bidding and JV participation rather than lead contracting.",
    ],
  },
  {
    code: "238160",
    title: "Roofing Contractors",
    isPriority: true,
    overview: {
      industrySize: "~$500M+ annually in federal spending",
      typicalContractSize: "$250K–$5M",
      highActivityAgencies: "VA, USACE, GSA, FEMA",
    },
    summary: "Frequent, smaller task orders with a heavy emphasis on set-aside contracting. Perfect for SDVOSB and small business entrants like C2C.",
    topVendorsByAwards: [
      { name: "Pacific Tech Construction Inc.", awards: 56, totalValue: "$115.1M", valueNumeric: 115.1 },
      { name: "R&I Construction, Inc.", awards: 34, totalValue: "$4.4M", valueNumeric: 4.4 },
      { name: "S3 Contracting LLC", awards: 30, totalValue: "$4.3M", valueNumeric: 4.3 },
      { name: "Chatmon-VJR JV LLC", awards: 29, totalValue: "$2.0M", valueNumeric: 2.0 },
      { name: "Cypress-SBS JV LLC", awards: 28, totalValue: "$9.9M", valueNumeric: 9.9 },
    ],
    topVendorsByValue: [
      { name: "Pacific Tech Construction Inc.", awards: 56, totalValue: "$115.1M", valueNumeric: 115.1 },
      { name: "TABCON, Inc.", awards: 17, totalValue: "$17.7M", valueNumeric: 17.7 },
      { name: "Legacy JV Group LLC", awards: 24, totalValue: "$17.5M", valueNumeric: 17.5 },
      { name: "JR & Co. Inc.", awards: 4, totalValue: "$15.0M", valueNumeric: 15.0 },
      { name: "AAECon General Contracting LLC", awards: 7, totalValue: "$14.6M", valueNumeric: 14.6 },
    ],
    keyTakeaways: [
      "Pacific Tech dominates across volume and value — model their multi-trade approach (roofing + GC).",
      "High occurrence of joint ventures (Chatmon-VJR, Cypress-SBS) → C2C should form an SDVOSB-led JV.",
      "Prioritize fast mobilization, bonding readiness, and past performance packaging.",
      "Roofing contracts are high-turnover—C2C can build federal credibility quickly here.",
    ],
  },
  {
    code: "238310",
    title: "Drywall & Insulation Contractors",
    isPriority: false,
    overview: {
      industrySize: "Small, frequent task orders under $500K",
      typicalWork: "Renovations, facility retrofits, small-space improvements",
    },
    summary: "Fragmented field with numerous small awards, perfect for establishing past performance while pairing with roofing or GC scopes.",
    topVendorsByAwards: [
      { name: "Coastal Marine Services, Inc.", awards: 29, totalValue: "$0.93M", valueNumeric: 0.93 },
      { name: "USA Construction Co.", awards: 12, totalValue: "$15K", valueNumeric: 0.015 },
      { name: "PAE Design & Facility Management", awards: 9, totalValue: "$51K", valueNumeric: 0.051 },
      { name: "Specialty Distribution Group LLC", awards: 5, totalValue: "$5K", valueNumeric: 0.005 },
      { name: "The Claremont Sales Corp.", awards: 5, totalValue: "$50K", valueNumeric: 0.05 },
    ],
    topVendorsByValue: [
      { name: "Veterans Fire & Life Safety Corp.", awards: 3, totalValue: "$1.21M", valueNumeric: 1.21 },
      { name: "Coastal Marine Services, Inc.", awards: 29, totalValue: "$0.93M", valueNumeric: 0.93 },
      { name: "Apex Facility Services Group LLC", awards: 1, totalValue: "$695K", valueNumeric: 0.695 },
      { name: "Coles Group LLC", awards: 2, totalValue: "$292K", valueNumeric: 0.292 },
      { name: "BVK Mechanical Services Inc.", awards: 1, totalValue: "$188K", valueNumeric: 0.188 },
    ],
    keyTakeaways: [
      "A low-barrier entry point for federal work — ideal for experience-building.",
      "Cross-over opportunity: Roofing primes often include drywall or insulation work packages.",
      "Excellent training ground for proposal systems and task order management.",
      "Use this category to build relationships with larger GC primes.",
    ],
  },
  {
    code: "562910",
    title: "Remediation Services",
    isPriority: true,
    overview: {
      industrySize: "$3B+ annually (DOE, EPA, DOD)",
      averageAwardRange: "$500K–$900M (spans small task orders to megaprojects)",
      highActivityAgencies: "EPA, DOE, Army Corps of Engineers",
    },
    summary: "Dual-structure market: large firms handle massive DOE cleanups, while smaller environmental contractors dominate regional and technical task orders.",
    topVendorsByAwards: [
      { name: "Environmental Restoration LLC", awards: 426, totalValue: "$71.1M", valueNumeric: 71.1 },
      { name: "EA Engineering, Science & Tech., Inc.", awards: 302, totalValue: "$214.9M", valueNumeric: 214.9 },
      { name: "Environmental Quality Mgmt, Inc.", awards: 155, totalValue: "$46.3M", valueNumeric: 46.3 },
      { name: "HydroGeoLogic, Inc.", awards: 148, totalValue: "$175.9M", valueNumeric: 175.9 },
      { name: "CH2M Hill, Inc.", awards: 69, totalValue: "$58.0M", valueNumeric: 58.0 },
    ],
    topVendorsByValue: [
      { name: "Savannah River Mission Completion LLC", awards: 10, totalValue: "$885.6M", valueNumeric: 885.6 },
      { name: "United Cleanup Oak Ridge LLC", awards: 2, totalValue: "$592.3M", valueNumeric: 592.3 },
      { name: "Idaho Environmental Coalition LLC", awards: 2, totalValue: "$546.5M", valueNumeric: 546.5 },
      { name: "Central Plateau Cleanup Co. LLC", awards: 6, totalValue: "$531.7M", valueNumeric: 531.7 },
      { name: "Fluor-BWXT Portsmouth LLC", awards: 1, totalValue: "$511.5M", valueNumeric: 511.5 },
    ],
    keyTakeaways: [
      "EA Engineering and HydroGeoLogic are the role models for scalable environmental growth.",
      "C2C should target regional task orders under $5M and leverage SDVOSB status.",
      "Huge potential to JV or subcontract with prime environmental firms for federal remediation bids.",
      "Environmental services are expected to grow with climate resilience and disaster recovery spending.",
    ],
  },
  {
    code: "OTHER",
    title: "Other Supporting Codes (Lesser Focus)",
    isPriority: false,
    overview: {
      industrySize: "Limited federal activity",
      typicalWork: "236118 — Residential Remodelers, 238210 — Electrical Contractors",
    },
    summary: "Minor awards and limited opportunity. Keep for future multi-trade scope bundling.",
    topVendorsByAwards: [],
    topVendorsByValue: [],
    keyTakeaways: [
      "NAICS 236118 (Residential Remodelers): Low U.S. federal activity, mostly international base-housing projects. Not recommended for near-term pursuit.",
      "NAICS 238210 (Electrical Contractors): Minor awards, limited opportunity. Keep for future multi-trade scope bundling.",
    ],
  },
];

export const strategyActions = [
  {
    area: "Targeting",
    action: "Focus on 238160 (Roofing) and 562910 (Remediation)",
    benefit: "Low competition, recurring bids",
  },
  {
    area: "JV/Teaming",
    action: "Form SDVOSB-led JV for 236220 & 238160 projects",
    benefit: "Access larger awards",
  },
  {
    area: "Document Library",
    action: "Build compliance-ready templates (QA/QC, safety, past performance)",
    benefit: "Faster, compliant proposals",
  },
  {
    area: "Market Positioning",
    action: "Present as a multi-trade small business (roofing + drywall + light remediation)",
    benefit: "Increases versatility",
  },
  {
    area: "Relationship Building",
    action: "Attend Industry Days (USACE, NAVFAC, FEMA)",
    benefit: "Early access to pre-solicitations",
  },
  {
    area: "Intelligence Loop",
    action: "Track top 10 vendors' future awards in SAM.gov",
    benefit: "Reverse-engineer win patterns",
  },
];
