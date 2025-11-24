export interface Acronym {
  code: string;
  fullName: string;
}

export interface AcronymCategory {
  id: string;
  title: string;
  acronyms: Acronym[];
}

export const acronymCategories: AcronymCategory[] = [
  {
    id: 'registration',
    title: 'Registration & ID',
    acronyms: [
      { code: 'CAGE', fullName: 'Commercial and Government Entity' },
      { code: 'UEI', fullName: 'Unique Entity Identifier' },
      { code: 'SAM', fullName: 'System for Award Management' },
    ],
  },
  {
    id: 'certifications',
    title: 'Certifications & Types',
    acronyms: [
      { code: 'HUBZone', fullName: 'Historically Underutilized Business Zone' },
      { code: 'SB', fullName: 'Small Business' },
      { code: 'SDB', fullName: 'Small Disadvantaged Business' },
      { code: 'SDVOSB', fullName: 'Service-Disabled Veteran Owned Small Business' },
      { code: 'WOSB', fullName: 'Woman Owned Small Business' },
    ],
  },
  {
    id: 'solicitation',
    title: 'Solicitation & Bidding',
    acronyms: [
      { code: 'RFI', fullName: 'Request for Information' },
      { code: 'RFP', fullName: 'Request for Proposal' },
      { code: 'SOW', fullName: 'Statement of Work' },
      { code: 'SSN', fullName: 'Sources Sought Notice' },
    ],
  },
  {
    id: 'regulations',
    title: 'Regulations & Compliance',
    acronyms: [
      { code: 'FAR', fullName: 'Federal Acquisition Regulations' },
      { code: 'DFARS', fullName: 'Defense Federal Acquisition Regulations Supplement' },
      { code: 'FOCI', fullName: 'Foreign Ownership, Control, or Influence' },
      { code: 'CMMC', fullName: 'Cybersecurity Maturity Model Certification' },
    ],
  },
  {
    id: 'departments',
    title: 'Departments & Agencies',
    acronyms: [
      { code: 'DoD', fullName: 'Department of Defense' },
      { code: 'SBA', fullName: 'Small Business Administration' },
    ],
  },
  {
    id: 'platforms',
    title: 'Platforms & Systems',
    acronyms: [
      { code: 'DIBBS', fullName: 'DLA Internet Bid Board System' },
      { code: 'MFMP', fullName: 'MyFloridaMarketPlace' },
      { code: 'SBA SBS', fullName: 'SBA Small Business Search' },
      { code: 'WAWF', fullName: 'Wide Area Workflow' },
    ],
  },
  {
    id: 'programs',
    title: 'Programs & Support',
    acronyms: [
      { code: 'SBDC', fullName: 'Small Business Development Center' },
      { code: 'SBIR', fullName: 'Small Business Innovation Research' },
      { code: 'STTR', fullName: 'Small Business Technology Transfer' },
      { code: 'MPP', fullName: 'Mentor/Protégé Program' },
    ],
  },
  {
    id: 'industry',
    title: 'Industry & Market',
    acronyms: [
      { code: 'DIB', fullName: 'Defense Industrial Base' },
      { code: 'GIB', fullName: 'Government Industrial Base' },
      { code: 'NAICS', fullName: 'North American Industry Classification System' },
      { code: 'SLED', fullName: 'State, Local, Educational' },
    ],
  },
  {
    id: 'general',
    title: 'General Business',
    acronyms: [
      { code: 'KLT', fullName: 'Know, Like, Trust' },
      { code: 'KPI', fullName: 'Key Performance Indicators' },
      { code: 'POC', fullName: 'Point of Contact' },
    ],
  },
];
