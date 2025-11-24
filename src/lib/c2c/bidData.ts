export interface BidRequirement {
  id: string;
  category: 'prequalification' | 'licensing' | 'financial' | 'technical' | 'management';
  title: string;
  description: string;
  deadline: string;
  priority: 'critical' | 'high' | 'medium' | 'low';
  completed: boolean;
  disqualifyingIfMissing: boolean;
}

export interface BidDocument {
  id: string;
  title: string;
  type: string;
  description: string;
  fileUrl: string;
  fileSize?: string;
  pageCount?: number;
}

export interface BidTimeline {
  id: string;
  milestone: string;
  date: string;
  time?: string;
  status: 'complete' | 'upcoming' | 'critical';
  required: boolean;
  description: string;
}

export interface BidContact {
  role: string;
  name?: string;
  organization: string;
  phone?: string;
  email?: string;
}

export interface BidSection {
  id: string;
  title: string;
  priority: 'critical' | 'high' | 'medium' | 'low';
  description: string;
  components: string[];
  requiredDocuments: string[];
  tips: string[];
  commonMistakes: string[];
}

export interface ScopeItem {
  division: string;
  title: string;
  items: string[];
}

// Project Information
export const projectInfo = {
  number: "FWC-02425150",
  name: "Roof Replacement (South Region HQ)",
  agency: "Florida Fish and Wildlife Conservation Commission",
  location: "8535 Northlake Blvd., West Palm Beach, FL 33412",
  value: 800000,
  owner: "Florida Department of Management Services",
  architect: "Williamson Design Associates",
  projectManager: {
    name: "Brian Lapointe",
    email: "brianl@wdastudio.com",
    phone: "(727) 725-0951"
  },
  bidDeadline: "2025-11-26T14:00:00",
  preBidDate: "2025-11-19T14:00:00"
};

// Timeline
export const timeline: BidTimeline[] = [
  {
    id: "itb-issue",
    milestone: "ITB Issue Date",
    date: "2025-04-29",
    status: "complete",
    required: false,
    description: "Initial ITB published"
  },
  {
    id: "questions",
    milestone: "Questions Submission Deadline",
    date: "2025-11-19",
    status: "upcoming",
    required: true,
    description: "Submit all written questions to REDMProcurement@dms.fl.gov (7 days prior to bid). Answers will be provided 3 days prior to bid due date"
  },
  {
    id: "prebid",
    milestone: "Mandatory Pre-Bid Conference",
    date: "2025-11-19",
    time: "2:00 PM",
    status: "critical",
    required: true,
    description: "MANDATORY attendance at project site - Non-attendance may result in disqualification"
  },
  {
    id: "bid-deadline",
    milestone: "Bid Submission Deadline",
    date: "2025-11-26",
    time: "2:00 PM",
    status: "critical",
    required: true,
    description: "Submit complete bid package to brianl@wdastudio.com"
  },
  {
    id: "bid-opening",
    milestone: "Public Bid Opening",
    date: "2025-11-26",
    time: "2:00 PM",
    status: "upcoming",
    required: false,
    description: "Virtual bid opening via Microsoft Teams"
  },
  {
    id: "award",
    milestone: "Award Notice Posting",
    date: "2025-11-27",
    status: "upcoming",
    required: false,
    description: "Posted within 48 hours of bid opening on DMS Vendor Bid System"
  }
];

// Requirements Checklist
export const requirements: BidRequirement[] = [
  // Pre-Bid Requirements
  {
    id: "dms-preq",
    category: "prequalification",
    title: "DMS Prequalification",
    description: "Submit prequalification data to Florida DMS. Call (850) 413-9588 to verify current status.",
    deadline: "2025-11-21",
    priority: "critical",
    completed: false,
    disqualifyingIfMissing: true
  },
  {
    id: "fl-license",
    category: "licensing",
    title: "Florida Contractor License",
    description: "Valid Florida Certified General Contractor OR Certified Roofing Contractor license",
    deadline: "2025-11-26",
    priority: "critical",
    completed: false,
    disqualifyingIfMissing: true
  },
  {
    id: "corp-reg",
    category: "licensing",
    title: "Corporate Registration",
    description: "Florida corporate registration (if corporation, LLC, or limited partnership)",
    deadline: "2025-11-21",
    priority: "critical",
    completed: false,
    disqualifyingIfMissing: true
  },
  {
    id: "bid-bond",
    category: "financial",
    title: "Bid Bond ($40,000)",
    description: "5% bid bond from qualified surety with Florida Licensed Resident Agent signature",
    deadline: "2025-11-26",
    priority: "critical",
    completed: false,
    disqualifyingIfMissing: true
  },
  
  // Financial Requirements
  {
    id: "bonding-capacity",
    category: "financial",
    title: "Bonding Capacity Verification",
    description: "Verify bonding capacity of $1.64M total ($40K bid + $800K performance + $800K payment)",
    deadline: "2025-11-12",
    priority: "critical",
    completed: false,
    disqualifyingIfMissing: false
  },
  {
    id: "financial-statement",
    category: "financial",
    title: "Financial Statement",
    description: "Current financial statement (required within 7 days of low bid notice)",
    deadline: "Post-award",
    priority: "high",
    completed: false,
    disqualifyingIfMissing: false
  },
  {
    id: "insurance",
    category: "financial",
    title: "Insurance Certificates",
    description: "General liability insurance meeting Owner requirements",
    deadline: "Pre-contract",
    priority: "high",
    completed: false,
    disqualifyingIfMissing: false
  },
  
  // Subcontractor Management
  {
    id: "sub-list",
    category: "management",
    title: "Complete Subcontractor List",
    description: "All subcontractors with licenses, addresses, and contact information",
    deadline: "2025-11-26",
    priority: "critical",
    completed: false,
    disqualifyingIfMissing: true
  },
  {
    id: "sub-licenses",
    category: "licensing",
    title: "Subcontractor License Verification",
    description: "All subs must hold valid Florida licenses for their trade",
    deadline: "2025-11-26",
    priority: "critical",
    completed: false,
    disqualifyingIfMissing: true
  },
  
  // Technical Requirements
  {
    id: "past-performance",
    category: "technical",
    title: "Past Performance Portfolio",
    description: "3-5 similar projects ($500K-$1.5M) within 36 months with references",
    deadline: "Post-award (7 days)",
    priority: "high",
    completed: false,
    disqualifyingIfMissing: false
  },
  {
    id: "metal-roof-exp",
    category: "technical",
    title: "Metal Roofing Experience",
    description: "Documentation of metal roof replacement experience",
    deadline: "Post-award (7 days)",
    priority: "high",
    completed: false,
    disqualifyingIfMissing: false
  },
  
  // Management Requirements
  {
    id: "cpm-schedule",
    category: "management",
    title: "CPM Schedule Capability",
    description: "Critical Path Method scheduling capability required",
    deadline: "Pre-contract",
    priority: "medium",
    completed: false,
    disqualifyingIfMissing: false
  },
  {
    id: "documentation-plan",
    category: "management",
    title: "Daily Documentation Plan",
    description: "Plan for minimum 5 digital photos per day",
    deadline: "Pre-contract",
    priority: "medium",
    completed: false,
    disqualifyingIfMissing: false
  }
];

// Documents
export const documents: BidDocument[] = [
  {
    id: "itb",
    title: "FWC Roof Replacement ITB",
    type: "Bidding Document",
    description: "Complete invitation to bid with all requirements, terms, and conditions",
    fileUrl: "/c2c/bid/FWC_Roof_Replacement_ITB.pdf",
    fileSize: "2.5 MB"
  },
  {
    id: "drawings",
    title: "Full Permit Set (Drawings)",
    type: "Technical Plans",
    description: "Complete architectural and engineering drawings (16 pages)",
    fileUrl: "/c2c/bid/2500-10_Permit_Set_4-30-25_Full_set.pdf",
    fileSize: "8.3 MB",
    pageCount: 16
  },
  {
    id: "specifications",
    title: "Project Specifications (Signed)",
    type: "Technical Specs",
    description: "Full technical specifications covering all divisions",
    fileUrl: "/c2c/bid/DMS_FWC_Permit_Set_4-30-25_Spec_Signed.pdf",
    fileSize: "1.8 MB"
  }
];

// Contacts
export const contacts: BidContact[] = [
  {
    role: "Owner",
    organization: "Florida Department of Management Services",
    phone: "(850) 363-3007",
    email: "REDMProcurement@dms.fl.gov"
  },
  {
    role: "DMS Prequalification",
    organization: "DMS Qualification Office",
    phone: "(850) 413-9588"
  },
  {
    role: "Architect/Engineer",
    organization: "Williamson Design Associates",
    phone: "(727) 725-0951",
    email: "brianl@wdastudio.com"
  },
  {
    role: "Project Manager",
    name: "Brian Lapointe",
    organization: "Williamson Design Associates",
    phone: "(727) 725-0951",
    email: "brianl@wdastudio.com"
  },
  {
    role: "Procurement Officer",
    name: "Savannah Dunn",
    organization: "Florida DMS",
    email: "REDMProcurement@dms.fl.gov"
  }
];

// Bid Sections
export const bidSections: BidSection[] = [
  {
    id: "administrative",
    title: "Administrative Requirements",
    priority: "critical",
    description: "Essential documentation and registrations required before bid submission",
    components: [
      "DMS prequalification documentation",
      "Florida contractor license certificate",
      "Business licenses and insurance certificates",
      "Corporate registration (if applicable)",
      "Bid bond with proper surety signatures"
    ],
    requiredDocuments: [
      "Current contractor license certificate",
      "DMS prequalification confirmation",
      "Corporate charter (if applicable)",
      "Bid bond ($40,000 = 5% of contract value)",
      "Surety's Power of Attorney"
    ],
    tips: [
      "Verify DMS prequalification 5 days before bid opening",
      "Ensure surety agent is Florida Licensed Resident Agent",
      "Power of Attorney must be attached to bid bond",
      "Corporate registration must be current in Florida"
    ],
    commonMistakes: [
      "Missing or expired DMS prequalification",
      "Bid bond not signed by licensed resident agent",
      "Power of Attorney not attached to bid bond",
      "Corporate registration not verified"
    ]
  },
  {
    id: "technical",
    title: "Technical Proposal",
    priority: "high",
    description: "Demonstration of technical capability and past performance",
    components: [
      "Project approach and methodology",
      "Past performance (3-5 similar projects)",
      "Key personnel qualifications",
      "Metal roofing experience documentation",
      "Quality control plan"
    ],
    requiredDocuments: [
      "Past performance portfolio",
      "Superintendent/project manager resumes",
      "Similar project references ($500K-$1.5M range)",
      "Quality control SOPs",
      "Metal roof installation experience"
    ],
    tips: [
      "Focus on projects within 36 months",
      "Include client contact information for references",
      "Document metal roof panel installation experience",
      "Show experience with state government contracts"
    ],
    commonMistakes: [
      "Past performance projects too old (>36 months)",
      "Projects not similar in size or scope",
      "Missing client contact information",
      "No metal roofing experience documented"
    ]
  },
  {
    id: "management",
    title: "Management Approach",
    priority: "high",
    description: "Project management capabilities and organizational structure",
    components: [
      "Organizational structure",
      "CPM schedule (Critical Path Method required)",
      "Project management plan",
      "Daily documentation procedures (min 5 photos/day)",
      "Monthly status reporting procedures"
    ],
    requiredDocuments: [
      "Organizational chart",
      "Sample CPM schedule",
      "Photography/documentation plan",
      "Project management procedures",
      "Schedule of Values template"
    ],
    tips: [
      "CPM schedule is mandatory - not just a Gantt chart",
      "Daily photo requirement is 5 minimum per day",
      "Monthly status reports required throughout project",
      "Schedule of Values must be itemized by spec section"
    ],
    commonMistakes: [
      "Using Gantt chart instead of CPM schedule",
      "Inadequate documentation plan",
      "Missing daily photography procedures",
      "Schedule of Values not properly formatted"
    ]
  },
  {
    id: "pricing",
    title: "Pricing/Cost Proposal",
    priority: "critical",
    description: "Complete cost breakdown with all required components",
    components: [
      "Schedule of Values (itemized by spec section)",
      "Labor rates and estimated hours",
      "Materials and equipment costs",
      "Profit and overhead",
      "Performance/Payment bonds as line item"
    ],
    requiredDocuments: [
      "Detailed cost breakdown",
      "Material quotes from suppliers",
      "Subcontractor quotes (all trades)",
      "Bid bond (5% of total bid)",
      "Schedule of Values draft"
    ],
    tips: [
      "Award goes to lowest responsive, qualified bidder",
      "Schedule of Values must separate labor and materials",
      "Include bonds as separate line item",
      "All subcontractor quotes must be from licensed Florida contractors"
    ],
    commonMistakes: [
      "Incomplete Schedule of Values",
      "Missing subcontractor quotes",
      "Bid bond not included with submission",
      "Labor and materials not separated"
    ]
  }
];

// Scope of Work
export const scopeOfWork: ScopeItem[] = [
  {
    division: "Division 02",
    title: "Sitework",
    items: [
      "Demolition of existing roof systems",
      "Disposal of debris and materials",
      "Site protection during demolition"
    ]
  },
  {
    division: "Division 07",
    title: "Thermal and Moisture Protection",
    items: [
      "Metal roof panel installation (Section 07411)",
      "Sheet metal flashing and trim (Section 07620)",
      "Joint sealants (Section 07920)",
      "Seam metal repair/replacement",
      "Fascia and wood soffit work"
    ]
  },
  {
    division: "Division 09",
    title: "Finishes",
    items: [
      "Painting (Section 09910)",
      "Siding repair and refinishing"
    ]
  },
  {
    division: "Additional",
    title: "Documentation Requirements",
    items: [
      "Daily digital photography (minimum 5 photos per day)",
      "Construction photography and video per Section 01380",
      "Quality control testing and inspections per Section 01400"
    ]
  }
];

// Preparation Phases
export interface PreparationPhase {
  id: string;
  phase: string;
  deadline: string;
  tasks: Array<{
    id: string;
    task: string;
    completed: boolean;
    critical: boolean;
  }>;
}

export const preparationPhases: PreparationPhase[] = [
  {
    id: "phase1",
    phase: "Immediate Actions",
    deadline: "2025-11-12",
    tasks: [
      { id: "p1-1", task: "Verify DMS prequalification status - Call (850) 413-9588", completed: false, critical: true },
      { id: "p1-2", task: "Confirm Florida contractor license is current", completed: false, critical: true },
      { id: "p1-3", task: "Contact surety for bonding capacity ($1.64M)", completed: false, critical: true },
      { id: "p1-4", task: "Request bid documents from WDA - (727) 725-0951", completed: false, critical: false },
      { id: "p1-5", task: "Review complete drawings and specifications", completed: false, critical: false },
      { id: "p1-6", task: "Identify potential subcontractors for each trade", completed: false, critical: false },
      { id: "p1-7", task: "Prepare written questions for submission", completed: false, critical: false }
    ]
  },
  {
    id: "phase2",
    phase: "Pre-Bid Conference Preparation",
    deadline: "2025-11-19",
    tasks: [
      { id: "p2-1", task: "Schedule attendance confirmation for 2:00 PM site visit", completed: false, critical: true },
      { id: "p2-2", task: "Assign qualified superintendent/estimator to attend", completed: false, critical: true },
      { id: "p2-3", task: "Prepare site inspection tools (camera, measuring tools)", completed: false, critical: false },
      { id: "p2-4", task: "Develop list of clarification questions", completed: false, critical: false },
      { id: "p2-5", task: "Submit all written questions to REDMProcurement@dms.fl.gov", completed: false, critical: true }
    ]
  },
  {
    id: "phase3",
    phase: "Bid Development",
    deadline: "2025-11-25",
    tasks: [
      { id: "p3-1", task: "Conduct detailed material takeoffs from drawings", completed: false, critical: true },
      { id: "p3-2", task: "Obtain pricing from metal roof panel suppliers", completed: false, critical: true },
      { id: "p3-3", task: "Obtain all subcontractor quotes (all trades)", completed: false, critical: true },
      { id: "p3-4", task: "Develop detailed cost estimate", completed: false, critical: true },
      { id: "p3-5", task: "Prepare Schedule of Values draft", completed: false, critical: false },
      { id: "p3-6", task: "Develop preliminary CPM schedule", completed: false, critical: false },
      { id: "p3-7", task: "Request 5% bid bond from surety ($40,000)", completed: false, critical: true },
      { id: "p3-8", task: "Complete Contractor Proposal form", completed: false, critical: true },
      { id: "p3-9", task: "Prepare complete Subcontractor List with all info", completed: false, critical: true }
    ]
  },
  {
    id: "phase4",
    phase: "Final Submission",
    deadline: "2025-11-26 2:00 PM",
    tasks: [
      { id: "p4-1", task: "Conduct final bid review and verification", completed: false, critical: true },
      { id: "p4-2", task: "Obtain authorized signatures on all bid documents", completed: false, critical: true },
      { id: "p4-3", task: "Attach bid bond with surety signatures and Power of Attorney", completed: false, critical: true },
      { id: "p4-4", task: "Verify DMS prequalification documentation is included", completed: false, critical: true },
      { id: "p4-5", task: "Submit complete bid to brianl@wdastudio.com", completed: false, critical: true },
      { id: "p4-6", task: "Request email confirmation of receipt", completed: false, critical: true },
      { id: "p4-7", task: "Prepare representative for 2:00 PM virtual bid opening", completed: false, critical: false }
    ]
  }
];
