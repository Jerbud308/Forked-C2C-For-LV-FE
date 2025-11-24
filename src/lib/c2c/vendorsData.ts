export enum TradeCategory {
  ROOFING = 'Roofing',
  ELECTRICAL = 'Electrical',
  DRYWALL = 'Drywall',
  FLOORING = 'Flooring',
  DEMOLITION = 'Demolition',
  REMEDIATION = 'Remediation',
  PLUMBING = 'Plumbing',
  HVAC = 'HVAC',
  OTHER = 'Other'
}

export enum VendorStatus {
  APPROVED = 'Approved',
  PENDING_REVIEW = 'Pending Review',
  PROBATIONARY = 'Probationary',
  SUSPENDED = 'Suspended',
  UNDER_REVIEW = 'Under Review'
}

export enum ApplicationStatus {
  NEW = 'New Submission',
  UNDER_REVIEW = 'Under Review',
  AWAITING_DOCS = 'Awaiting Documents',
  BACKGROUND_CHECK = 'Background Check',
  INTERVIEW = 'Interview Scheduled',
  APPROVED = 'Approved',
  REJECTED = 'Rejected'
}

export interface VendorCertification {
  type: 'SDVOSB' | 'VBE' | 'Minority-Owned' | 'Woman-Owned' | 'HUBZone';
  verified: boolean;
  expirationDate?: string;
}

export interface VendorDocument {
  id: string;
  vendorId: string;
  vendorName: string;
  type: string;
  documentName: string;
  expirationDate?: string;
  status: 'Current' | 'Expiring Soon' | 'Expired';
  uploadedDate: string;
  fileUrl?: string;
}

export interface VendorPerformanceMetric {
  projectId: string;
  projectName: string;
  completionDate: string;
  qualityScore: number;
  timelinessScore: number;
  communicationScore: number;
  safetyScore: number;
  overallScore: number;
  issues?: string[];
}

export interface Vendor {
  id: string;
  companyName: string;
  tradePrimary: TradeCategory;
  tradeSecondary?: TradeCategory[];
  status: VendorStatus;
  
  contactName: string;
  phone: string;
  email: string;
  
  city: string;
  state: string;
  serviceRadius: number;
  
  certifications: VendorCertification[];
  license: {
    number: string;
    state: string;
    expirationDate: string;
  };
  
  insurance: {
    general: { amount: number; expirationDate: string; };
    workersComp: { expirationDate: string; };
    auto?: { expirationDate: string; };
  };
  bondingCapacity: number;
  
  overallRating: number;
  projectsCompleted: number;
  lastUsedDate?: string;
  avgResponseTime: string;
  
  yearsInBusiness: number;
  crewSize: string;
  specialties: string[];
  
  joinedDate: string;
  lastUpdated: string;
}

export interface VendorApplication {
  id: string;
  companyName: string;
  tradeType: TradeCategory;
  appliedDate: string;
  status: ApplicationStatus;
  documentsComplete: number;
  documentsTotal: number;
  contactEmail: string;
  contactPhone: string;
  notes?: string;
}

export const vendorKPIs = {
  activeVendors: {
    total: 47,
    trend: '+5',
    breakdown: {
      approved: 35,
      pendingReview: 8,
      expiringDocs: 4
    }
  },
  applicationPipeline: {
    total: 12,
    newSubmissions: 5,
    underReview: 4,
    awaitingDocs: 3
  },
  documentCompliance: {
    rate: 89,
    expiringCount: 6,
    expiringNext30Days: 3
  },
  vendorUtilization: {
    usedLast90Days: 23,
    topCategories: [
      { category: 'Roofing', count: 12 },
      { category: 'Electrical', count: 6 },
      { category: 'Drywall', count: 5 }
    ],
    averageRating: 4.6
  }
};

export const vendors: Vendor[] = [
  {
    id: 'v1',
    companyName: 'Elite Roofing Contractors',
    tradePrimary: TradeCategory.ROOFING,
    tradeSecondary: [],
    status: VendorStatus.APPROVED,
    contactName: 'John Martinez',
    phone: '(305) 555-0123',
    email: 'john@eliteroofing.com',
    city: 'Miami',
    state: 'FL',
    serviceRadius: 100,
    certifications: [
      { type: 'SDVOSB', verified: true, expirationDate: '2026-08-15' }
    ],
    license: {
      number: 'CCC1234567',
      state: 'FL',
      expirationDate: '2026-06-30'
    },
    insurance: {
      general: { amount: 2000000, expirationDate: '2026-08-15' },
      workersComp: { expirationDate: '2026-08-15' },
      auto: { expirationDate: '2026-08-15' }
    },
    bondingCapacity: 2000000,
    overallRating: 4.8,
    projectsCompleted: 15,
    lastUsedDate: '2025-10-15',
    avgResponseTime: '4 hours',
    yearsInBusiness: 12,
    crewSize: '15-20 employees',
    specialties: ['Commercial Roofing', 'TPO Systems', 'Emergency Repairs'],
    joinedDate: '2024-01-15',
    lastUpdated: '2025-10-15'
  },
  {
    id: 'v2',
    companyName: 'Sunshine Electric Co',
    tradePrimary: TradeCategory.ELECTRICAL,
    tradeSecondary: [],
    status: VendorStatus.APPROVED,
    contactName: 'Maria Rodriguez',
    phone: '(954) 555-0456',
    email: 'maria@sunshineelectric.com',
    city: 'Fort Lauderdale',
    state: 'FL',
    serviceRadius: 75,
    certifications: [
      { type: 'Woman-Owned', verified: true }
    ],
    license: {
      number: 'EC13007890',
      state: 'FL',
      expirationDate: '2026-03-31'
    },
    insurance: {
      general: { amount: 1000000, expirationDate: '2026-01-31' },
      workersComp: { expirationDate: '2026-01-31' }
    },
    bondingCapacity: 1000000,
    overallRating: 4.7,
    projectsCompleted: 8,
    lastUsedDate: '2025-10-28',
    avgResponseTime: '3 hours',
    yearsInBusiness: 8,
    crewSize: '8-12 employees',
    specialties: ['Commercial Electrical', 'Panel Upgrades', 'Emergency Service'],
    joinedDate: '2024-03-20',
    lastUpdated: '2025-10-28'
  },
  {
    id: 'v3',
    companyName: 'Premier Drywall Solutions',
    tradePrimary: TradeCategory.DRYWALL,
    tradeSecondary: [],
    status: VendorStatus.APPROVED,
    contactName: 'Robert Chen',
    phone: '(561) 555-0789',
    email: 'robert@premierdrywall.com',
    city: 'West Palm Beach',
    state: 'FL',
    serviceRadius: 50,
    certifications: [],
    license: {
      number: 'CGC1567890',
      state: 'FL',
      expirationDate: '2026-09-15'
    },
    insurance: {
      general: { amount: 1000000, expirationDate: '2026-05-20' },
      workersComp: { expirationDate: '2026-05-20' }
    },
    bondingCapacity: 750000,
    overallRating: 4.6,
    projectsCompleted: 12,
    lastUsedDate: '2025-11-02',
    avgResponseTime: '6 hours',
    yearsInBusiness: 15,
    crewSize: '10-15 employees',
    specialties: ['Commercial Drywall', 'Metal Framing', 'Acoustical Ceilings'],
    joinedDate: '2024-02-10',
    lastUpdated: '2025-11-02'
  },
  {
    id: 'v4',
    companyName: 'Atlantic Remediation Services',
    tradePrimary: TradeCategory.REMEDIATION,
    tradeSecondary: [TradeCategory.DEMOLITION],
    status: VendorStatus.APPROVED,
    contactName: 'David Thompson',
    phone: '(786) 555-0234',
    email: 'david@atlanticremediation.com',
    city: 'Miami',
    state: 'FL',
    serviceRadius: 150,
    certifications: [
      { type: 'VBE', verified: true, expirationDate: '2026-12-31' }
    ],
    license: {
      number: 'CFC1428901',
      state: 'FL',
      expirationDate: '2026-07-30'
    },
    insurance: {
      general: { amount: 3000000, expirationDate: '2026-04-15' },
      workersComp: { expirationDate: '2026-04-15' },
      auto: { expirationDate: '2026-04-15' }
    },
    bondingCapacity: 2500000,
    overallRating: 4.9,
    projectsCompleted: 20,
    lastUsedDate: '2025-10-20',
    avgResponseTime: '2 hours',
    yearsInBusiness: 18,
    crewSize: '20-25 employees',
    specialties: ['Mold Remediation', 'Asbestos Abatement', 'Water Damage', 'Emergency Response'],
    joinedDate: '2024-01-05',
    lastUpdated: '2025-10-20'
  },
  {
    id: 'v5',
    companyName: 'Coastal Flooring Pros',
    tradePrimary: TradeCategory.FLOORING,
    tradeSecondary: [],
    status: VendorStatus.APPROVED,
    contactName: 'Jennifer Williams',
    phone: '(239) 555-0567',
    email: 'jennifer@coastalflooring.com',
    city: 'Naples',
    state: 'FL',
    serviceRadius: 60,
    certifications: [
      { type: 'Woman-Owned', verified: true }
    ],
    license: {
      number: 'CBC1258901',
      state: 'FL',
      expirationDate: '2026-11-30'
    },
    insurance: {
      general: { amount: 1000000, expirationDate: '2026-02-28' },
      workersComp: { expirationDate: '2026-02-28' }
    },
    bondingCapacity: 500000,
    overallRating: 4.5,
    projectsCompleted: 10,
    lastUsedDate: '2025-09-15',
    avgResponseTime: '5 hours',
    yearsInBusiness: 10,
    crewSize: '6-10 employees',
    specialties: ['Commercial Flooring', 'VCT', 'Carpet', 'Epoxy'],
    joinedDate: '2024-04-12',
    lastUpdated: '2025-09-15'
  },
  {
    id: 'v6',
    companyName: 'Budget Demo & Hauling',
    tradePrimary: TradeCategory.DEMOLITION,
    tradeSecondary: [],
    status: VendorStatus.PROBATIONARY,
    contactName: 'Mike Johnson',
    phone: '(954) 555-0890',
    email: 'mike@budgetdemo.com',
    city: 'Fort Lauderdale',
    state: 'FL',
    serviceRadius: 80,
    certifications: [],
    license: {
      number: 'CGC1678901',
      state: 'FL',
      expirationDate: '2026-01-15'
    },
    insurance: {
      general: { amount: 1000000, expirationDate: '2025-12-15' },
      workersComp: { expirationDate: '2025-12-15' }
    },
    bondingCapacity: 300000,
    overallRating: 3.8,
    projectsCompleted: 5,
    lastUsedDate: '2025-09-30',
    avgResponseTime: '8 hours',
    yearsInBusiness: 5,
    crewSize: '5-8 employees',
    specialties: ['Interior Demolition', 'Debris Removal', 'Site Cleanup'],
    joinedDate: '2024-06-01',
    lastUpdated: '2025-09-30'
  },
  {
    id: 'v7',
    companyName: 'Pro HVAC Systems',
    tradePrimary: TradeCategory.HVAC,
    tradeSecondary: [],
    status: VendorStatus.APPROVED,
    contactName: 'Carlos Mendez',
    phone: '(305) 555-0345',
    email: 'carlos@prohvac.com',
    city: 'Miami',
    state: 'FL',
    serviceRadius: 100,
    certifications: [
      { type: 'Minority-Owned', verified: true }
    ],
    license: {
      number: 'CAC1819012',
      state: 'FL',
      expirationDate: '2026-05-31'
    },
    insurance: {
      general: { amount: 2000000, expirationDate: '2026-06-30' },
      workersComp: { expirationDate: '2026-06-30' }
    },
    bondingCapacity: 1500000,
    overallRating: 4.7,
    projectsCompleted: 18,
    lastUsedDate: '2025-10-25',
    avgResponseTime: '3 hours',
    yearsInBusiness: 14,
    crewSize: '12-18 employees',
    specialties: ['Commercial HVAC', 'Chiller Systems', 'Preventive Maintenance'],
    joinedDate: '2024-02-15',
    lastUpdated: '2025-10-25'
  }
];

export const vendorApplications: VendorApplication[] = [
  {
    id: 'app1',
    companyName: 'ABC Roofing LLC',
    tradeType: TradeCategory.ROOFING,
    appliedDate: '2025-11-01',
    status: ApplicationStatus.UNDER_REVIEW,
    documentsComplete: 8,
    documentsTotal: 10,
    contactEmail: 'contact@abcroofing.com',
    contactPhone: '(954) 555-0199',
    notes: 'Strong references from commercial projects'
  },
  {
    id: 'app2',
    companyName: 'Modern Electric Co',
    tradeType: TradeCategory.ELECTRICAL,
    appliedDate: '2025-10-28',
    status: ApplicationStatus.AWAITING_DOCS,
    documentsComplete: 5,
    documentsTotal: 10,
    contactEmail: 'info@modernelectric.com',
    contactPhone: '(305) 555-0877',
    notes: 'Missing insurance documentation'
  },
  {
    id: 'app3',
    companyName: 'Rapid Plumbing Solutions',
    tradeType: TradeCategory.PLUMBING,
    appliedDate: '2025-10-25',
    status: ApplicationStatus.BACKGROUND_CHECK,
    documentsComplete: 10,
    documentsTotal: 10,
    contactEmail: 'contact@rapidplumbing.com',
    contactPhone: '(561) 555-0445',
    notes: 'All docs complete, background check in progress'
  },
  {
    id: 'app4',
    companyName: 'Excellence Drywall',
    tradeType: TradeCategory.DRYWALL,
    appliedDate: '2025-10-20',
    status: ApplicationStatus.NEW,
    documentsComplete: 3,
    documentsTotal: 10,
    contactEmail: 'admin@excellencedrywall.com',
    contactPhone: '(786) 555-0223',
    notes: 'Just submitted, needs initial review'
  },
  {
    id: 'app5',
    companyName: 'Green Remediation LLC',
    tradeType: TradeCategory.REMEDIATION,
    appliedDate: '2025-10-18',
    status: ApplicationStatus.INTERVIEW,
    documentsComplete: 10,
    documentsTotal: 10,
    contactEmail: 'operations@greenremediation.com',
    contactPhone: '(239) 555-0998',
    notes: 'Interview scheduled for Nov 15'
  }
];

export const vendorDocuments: VendorDocument[] = [
  {
    id: 'doc1',
    vendorId: 'v1',
    vendorName: 'Elite Roofing Contractors',
    type: 'General Liability Insurance',
    documentName: 'GL-Insurance-2025.pdf',
    expirationDate: '2026-08-15',
    status: 'Current',
    uploadedDate: '2025-01-10'
  },
  {
    id: 'doc2',
    vendorId: 'v2',
    vendorName: 'Sunshine Electric Co',
    type: 'General Liability Insurance',
    documentName: 'Insurance-Certificate.pdf',
    expirationDate: '2026-01-31',
    status: 'Current',
    uploadedDate: '2025-02-01'
  },
  {
    id: 'doc3',
    vendorId: 'v6',
    vendorName: 'Budget Demo & Hauling',
    type: 'General Liability Insurance',
    documentName: 'GL-Policy-2025.pdf',
    expirationDate: '2025-12-15',
    status: 'Expiring Soon',
    uploadedDate: '2024-12-15'
  },
  {
    id: 'doc4',
    vendorId: 'v3',
    vendorName: 'Premier Drywall Solutions',
    type: 'Business License',
    documentName: 'Business-License-FL.pdf',
    expirationDate: '2026-09-15',
    status: 'Current',
    uploadedDate: '2024-09-15'
  },
  {
    id: 'doc5',
    vendorId: 'v6',
    vendorName: 'Budget Demo & Hauling',
    type: 'Workers Compensation',
    documentName: 'WC-Insurance.pdf',
    expirationDate: '2025-11-20',
    status: 'Expired',
    uploadedDate: '2024-11-20'
  },
  {
    id: 'doc6',
    vendorId: 'v4',
    vendorName: 'Atlantic Remediation Services',
    type: 'Trade License',
    documentName: 'FL-Remediation-License.pdf',
    expirationDate: '2026-07-30',
    status: 'Current',
    uploadedDate: '2024-07-30'
  }
];

export const qualificationRequirements = {
  initialApplication: [
    'W-9 Form',
    'Company Overview',
    'Services Offered & NAICS Codes',
    'Service Area/Geographic Coverage',
    'Rate Sheet/Pricing Structure',
    'References (minimum 3)'
  ],
  requiredDocumentation: [
    'Business License (state/local)',
    'General Liability Insurance ($1M minimum)',
    'Workers Compensation Insurance',
    'Auto Insurance (if applicable)',
    'Bonding Capacity Letter',
    'Trade-Specific Licenses',
    'Certifications (SDVOSB, VBE, etc.)',
    'Financial Statements or Bank Reference',
    'OSHA Safety Training Records',
    'Drug Testing Policy'
  ],
  verificationSteps: [
    'License verification with state board',
    'Insurance verification (direct with carrier)',
    'Reference checks (minimum 3)',
    'Background check (company & principals)',
    'BBB rating check',
    'Legal search (liens, lawsuits, judgments)'
  ],
  interviewAssessment: [
    'Video/in-person interview scheduled',
    'Safety program review',
    'Quality control process discussion',
    'Equipment/fleet assessment',
    'Crew size & availability',
    'Government contracting experience',
    'Cultural fit evaluation'
  ]
};

export const performanceMetrics = {
  overall: {
    score: 4.6,
    breakdown: {
      quality: 4.7,
      timeliness: 4.5,
      communication: 4.6,
      safety: 4.8,
      costControl: 4.4
    }
  },
  topPerformers: [
    { vendorId: 'v4', name: 'Atlantic Remediation Services', rating: 4.9, projects: 20 },
    { vendorId: 'v1', name: 'Elite Roofing Contractors', rating: 4.8, projects: 15 },
    { vendorId: 'v2', name: 'Sunshine Electric Co', rating: 4.7, projects: 8 }
  ],
  issues: [
    {
      vendorId: 'v6',
      vendorName: 'Budget Demo & Hauling',
      project: 'VA Hospital Renovation',
      issueType: 'Missed Deadline',
      date: '2025-10-15',
      resolution: 'Performance Plan',
      status: 'Monitoring'
    }
  ]
};
