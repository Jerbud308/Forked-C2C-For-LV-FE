export interface MeetingAttendees {
  c2c: string[];
  external: string[];
}

export interface DiscussionPoint {
  title: string;
  items: string[];
}

export interface ActionItem {
  task: string;
  assignee: string;
  status: 'pending' | 'in-progress' | 'complete';
  dueDate?: string;
}

export interface FollowUpMeeting {
  date: string;
  time?: string;
  purpose: string;
}

export interface Meeting {
  id: number;
  number: number;
  date: string;
  duration: string;
  type: string;
  status: 'complete' | 'in-progress' | 'upcoming';
  attendees: MeetingAttendees;
  purpose: string;
  keyDiscussionPoints: DiscussionPoint[];
  actionItems: ActionItem[];
  followUp?: FollowUpMeeting;
  strategicTakeaways: string[];
  technicalNotes?: string[];
  decisions?: string[];
}

export interface Contact {
  name: string;
  role: string;
  phone?: string;
  email: string;
  company: string;
  services?: string;
  availability?: string;
}

export interface DocumentItem {
  name: string;
  completed: boolean;
}

export const meetings: Meeting[] = [
  {
    id: 1,
    number: 1,
    date: "10/10/25",
    duration: "43 minutes",
    type: "Vendor Training (GovExpert)",
    status: "complete",
    attendees: {
      c2c: ["Blake Harkcom", "Phil Wright"],
      external: ["Justin Miller (Government Services Exchange/GovExpert)"]
    },
    purpose: "Initial platform training and account setup for GovExpert government contracting database. First meeting after C2C received SDVOSB certification.",
    keyDiscussionPoints: [
      {
        title: "Company Background & Services",
        items: [
          "C2C's main focus is emergency restoration and roofing",
          "Also provides general construction services",
          "Blake is the veteran owner with SDVOSB certification",
          "Just received SDVOSB certification on Tuesday of that week (early October 2025)",
          "Company operates from Sunrise, Florida",
          "Blake will be the main account user initially"
        ]
      },
      {
        title: "SDVOSB Certification & Set-Asides",
        items: [
          "SDVOSB (Service-Disabled Veteran-Owned Small Business) is federal-level certification",
          "VBE (Veteran Business Enterprise) is state/national level",
          "SDVOSB set-aside contracts provide the highest preference/leg up",
          "Federal agencies can sometimes direct award to SDVOSB companies",
          "Competition is typically lower - rare to see 10+ SDVOSB companies bidding on same contract",
          "Significant federal money is set aside specifically for SDVOSB contractors",
          "These certifications open doors to exclusive bidding opportunities"
        ]
      },
      {
        title: "GovExpert Platform Features",
        items: [
          "Justin Miller will be their dedicated advisor for the 30-day trial period",
          "Platform aggregates government contracting opportunities",
          "Updates every 6 hours with new opportunities",
          "\"Just My Opportunities\" feature provides personalized daily feed",
          "Can export data to Excel for CRM integration",
          "Shows NAICS codes, set-aside status, contracting officer info",
          "Includes contractor database for finding subcontractors",
          "Award history research available to see what competitors have won",
          "Multi-state search capabilities"
        ]
      },
      {
        title: "Capability Statements",
        items: [
          "Discussed the importance of having a capability statement",
          "This document showcases company capabilities for contracting officers",
          "Will be needed for marketing to contracting officers",
          "Can be used whether acting as prime or subcontractor"
        ]
      },
      {
        title: "Networking Strategy",
        items: [
          "Justin recommended reaching out to contracting officers even on projects they don't bid",
          "Building relationships with contracting officers leads to direct awards",
          "Getting on vendor lists is valuable for future opportunities",
          "RFI (Request for Information) responses are good networking opportunities"
        ]
      }
    ],
    actionItems: [
      {
        task: "Justin to email both Blake and Phil with his direct contact line",
        assignee: "Justin Miller",
        status: "complete"
      },
      {
        task: "Blake and Phil to explore the GovExpert website before next meeting",
        assignee: "Blake Harkcom, Phil Wright",
        status: "complete"
      },
      {
        task: "Team to prepare questions about platform usage for follow-up",
        assignee: "C2C Team",
        status: "complete"
      },
      {
        task: "Creating profile with company information",
        assignee: "C2C Team",
        status: "complete"
      },
      {
        task: "Setting up keywords for their services",
        assignee: "C2C Team",
        status: "complete"
      },
      {
        task: "Configuring NAICS codes for automated searches",
        assignee: "C2C Team",
        status: "complete"
      }
    ],
    followUp: {
      date: "10/17/25",
      time: "1:00 PM",
      purpose: "Review platform usage, answer questions, dive deeper into database navigation"
    },
    strategicTakeaways: [
      "C2C should prioritize SDVOSB set-aside opportunities (highest success rate)",
      "Federal contracts marked \"SDVOSB Set-Aside\" are most beneficial",
      "Lower competition in SDVOSB space means better odds of winning contracts",
      "C2C can bid as prime contractor and subcontract to local contractors",
      "Can bid on contracts in any state (not limited to Florida)",
      "Direct outreach to contracting officers is critical",
      "Being on vendor lists opens doors to future direct awards"
    ],
    technicalNotes: [
      "Meeting had some technical difficulties with Phil's connection dropping briefly",
      "Justin will be main point of contact going forward",
      "GovExpert provides marketing email templates for contracting officer outreach",
      "Platform recommendations for events and networking opportunities available"
    ]
  },
  {
    id: 2,
    number: 2,
    date: "10/21/25",
    duration: "26 minutes",
    type: "Project Discovery (EverpeakAI)",
    status: "complete",
    attendees: {
      c2c: ["Phil Wright", "Blake (via phone)"],
      external: ["Andy Suarez (EverpeakAI)"]
    },
    purpose: "Initial discovery call to scope an automation system for scraping government contract opportunities, extracting key information, and managing bid workflows. Discussion of both government contracting automation and a separate roofing retail invoice management project.",
    keyDiscussionPoints: [
      {
        title: "Current Situation & Pain Points",
        items: [
          "C2C just received SDVOSB certification, brand new to government contracting",
          "Currently using GovExpert platform which aggregates opportunities from SAM.gov",
          "Overwhelming amount of information to process manually",
          "SAM.gov has federal opportunities, plus 2,000+ state/county/local portals exist",
          "Bid packages often exceed 100 pages with 10+ addendums",
          "No standardization across federal, state, and county formats",
          "Risk of missing opportunities or submitting outdated information"
        ]
      },
      {
        title: "Business Goals & Targets",
        items: [
          "Target: 5-10 high-quality bids per month (not high volume, but high value)",
          "Want to start slow and grow into it to avoid ruining relationships prematurely",
          "May expand into other service areas like painting as they gain experience",
          "Focus on getting opportunities \"on their desk\" that they can evaluate",
          "Need a \"nice foundation\" in place before actively bidding at scale",
          "Want to do 1-2 test bids first to feel it out before ramping up"
        ]
      },
      {
        title: "Project 1: Government Contracting Automation (Primary Focus)",
        items: [
          "Scrape and aggregate opportunities from SAM.gov and other sources",
          "Filter by NAICS codes (roofing, remediation, demolition, etc.)",
          "Extract key information from bid packages automatically",
          "Track addendums and modifications",
          "Organize opportunities in accessible format",
          "Focus on SDVOSB set-aside opportunities first"
        ]
      },
      {
        title: "Project 2: Roofing Retail Invoice Management (Secondary)",
        items: [
          "Different from government contracting side",
          "Meeting with suppliers Thursday to lock down pricing",
          "Need system to audit invoices and check prices automatically",
          "Don't want office staff manually scrubbing invoices",
          "System should identify credits owed and flag pricing discrepancies",
          "Separate project for residential/retail roofing department"
        ]
      },
      {
        title: "Information Shared",
        items: [
          "Phill sent SAM.gov login credentials",
          "Phill sent GovExpert meeting recordings (from October 10 session)",
          "Andy needs to review these materials to understand the full workflow",
          "Login works without two-factor authentication",
          "Confirmed email is everpeak@gmail.com"
        ]
      },
      {
        title: "Other Companies & Competitive Intelligence",
        items: [
          "Phill knows other companies having great success with government contracting",
          "These companies are keeping their processes \"close to their vest\" (confidential)",
          "There's a company in Ohio (Outlast Roofing) that Phill has contact with using a similar system",
          "Andy might be able to reverse-engineer publicly available systems"
        ]
      },
      {
        title: "Technical Requirements - Three Phases",
        items: [
          "Input Phase: What C2C enters into SAM.gov and GovExpert",
          "Processing Phase: How opportunities are filtered, extracted, organized",
          "Output Phase: Bid packages and what gets submitted"
        ]
      },
      {
        title: "Key Features Needed",
        items: [
          "Automated scraping from SAM.gov filtered by NAICS codes",
          "SDVOSB set-aside flagging (highest priority)",
          "Key information extraction from bid documents",
          "Addendum tracking and notifications",
          "Deadline monitoring",
          "Organized database/spreadsheet output",
          "Daily email digest of new opportunities"
        ]
      },
      {
        title: "Critical Success Factors",
        items: [
          "Every day that goes by is money missed (urgency)",
          "System needs to catch 100% of relevant opportunities",
          "Must detect updates/modifications quickly",
          "Focus on 3-4 primary NAICS codes initially",
          "Start with Florida, expand to other states later",
          "Build foundation that scales with business growth"
        ]
      }
    ],
    actionItems: [
      {
        task: "Resend SAM.gov login to andy@everpeakai.com (not everpeak@gmail)",
        assignee: "Phil Wright",
        status: "complete"
      },
      {
        task: "Review GovExpert training recording from October 10 meeting",
        assignee: "Andy Suarez",
        status: "complete"
      },
      {
        task: "Access SAM.gov with credentials provided",
        assignee: "Andy Suarez",
        status: "complete"
      },
      {
        task: "Investigate technical feasibility of SAM.gov scraping/API access",
        assignee: "Andy Suarez",
        status: "complete"
      },
      {
        task: "Analyze sample bid packages (4-5 examples)",
        assignee: "Andy Suarez",
        status: "in-progress"
      },
      {
        task: "Look into Outlast Roofing's system if publicly accessible",
        assignee: "Andy Suarez",
        status: "in-progress"
      },
      {
        task: "Send NAICS code list (3-4 primary codes)",
        assignee: "C2C Team",
        status: "complete"
      },
      {
        task: "Provide sample bid packages for analysis",
        assignee: "C2C Team",
        status: "pending"
      }
    ],
    followUp: {
      date: "10/28/25",
      purpose: "Review findings, discuss architecture proposal, provide estimates"
    },
    strategicTakeaways: [
      "This is Phase 1: Foundation - \"Start Bidding\" (estimated 4-6 weeks)",
      "Focus on enabling C2C to identify, evaluate, and organize opportunities",
      "Government contracting automation is primary/urgent project",
      "C2C wants to move quickly but methodically",
      "Automation will be a \"technology moat\" against competitors",
      "Other contractors are successfully doing this but keeping it confidential"
    ],
    technicalNotes: [
      "Will likely use N8N for workflow automation",
      "Need to investigate SAM.gov API vs. scraping options",
      "Spreadsheet or Airtable for opportunity tracking initially",
      "Daily email digest automation",
      "May need OCR for scanned bid documents",
      "System must handle multiple document formats"
    ]
  },
  {
    id: 3,
    number: 3,
    date: "10/24/25",
    duration: "Email Communication",
    type: "Written Q&A (Email Communication)",
    status: "complete",
    attendees: {
      c2c: ["C2C Team"],
      external: ["Justin Miller (GovExpert)"]
    },
    purpose: "Detailed written responses to C2C's questionnaire about GovExpert platform features, capabilities, and workflows. This information supports both C2C's platform usage and Andy's automation system design.",
    keyDiscussionPoints: [
      {
        title: "Excel Data Export Capability",
        items: [
          "Yes, GovExpert allows data export to Excel across nearly every tab",
          "Most commonly used to convert vendor lists into spreadsheets",
          "Also used for government contractor databases",
          "Purpose: Easy import into CRM systems",
          "Supports building contact databases for outreach"
        ]
      },
      {
        title: "Bid Listing Update Frequency",
        items: [
          "Bid listings refresh every 6 hours automatically",
          "Ensures users receive latest and most active solicitations",
          "Minimizes need for manual checking",
          "Important caveat: GovExpert aggregates data from public bid markets",
          "Delays or inaccuracies may occur if contracting officers don't promptly update",
          "Data quality depends on source accuracy"
        ]
      },
      {
        title: "\"Just My Opportunities\" Automation",
        items: [
          "Feature automatically updates every 6 hours",
          "Can be configured with any combination of NAICS codes, keywords, and set-asides",
          "Each morning, users receive a link via email",
          "Link shows new or recently added listings matching selected criteria",
          "Customizable to C2C's specific service offerings"
        ]
      },
      {
        title: "Bid Information Details",
        items: [
          "Each bid record includes varying levels of detail depending on source",
          "Common fields: NAICS code, contracting officer info, contact details",
          "Job description, set-asides (SDVOSB, VOSB, etc.), PSC code",
          "Job location information",
          "Detail level varies by source portal",
          "Federal sources typically more complete than local sources"
        ]
      },
      {
        title: "System Integrations and Updates",
        items: [
          "Major integrations or system changes: Direct client notification",
          "Smaller feature additions: Less formal notification",
          "Non-system-altering updates: \"NEW\" indicator within relevant tabs",
          "Brief email announcements for updates",
          "Ensures users stay informed without notification overload"
        ]
      }
    ],
    actionItems: [],
    strategicTakeaways: [
      "6-hour refresh cycle is good but not instant",
      "System depends on source data quality",
      "C2C should still check SAM.gov directly for critical opportunities",
      "Excel export feature supports CRM integration",
      "\"Just My Opportunities\" email could be enhanced with Andy's system",
      "Variable detail levels mean extraction logic needs to be flexible"
    ],
    technicalNotes: [
      "Export to Excel feature suggests structured data available",
      "6-hour update cycle sets baseline for automation frequency",
      "Multiple data sources mean varying formats/completeness",
      "Email notification system already in place to potentially enhance",
      "PSC codes and NAICS codes are consistent identifiers across sources"
    ]
  },
  {
    id: 4,
    number: 4,
    date: "10/26/25",
    duration: "42 minutes",
    type: "Consultant Discovery Call",
    status: "complete",
    attendees: {
      c2c: ["Andy Suarez (EverpeakAI/SKG Consulting Group)"],
      external: ["David Altfeder (RFP/Government Proposal Consultant)"]
    },
    purpose: "Initial discovery call to evaluate David Altfeder as a potential RFP consultant for the C2C Restoration government contracting project. Assessment of expertise, approach, and fit for Phase 1 foundation work including manual bid qualification, proposal development, and strategic consultation.",
    keyDiscussionPoints: [
      {
        title: "David Altfeder - Background & Qualifications",
        items: [
          "20+ years in government contracting and RFP/proposal writing",
          "Has written proposals ranging from 5 pages to 300+ pages across multiple industries",
          "Developer background with strong technical understanding",
          "Works with multiple clients across various government contracting verticals",
          "Extensive experience with federal, state, and local procurement processes",
          "Advanced user of AI tools: Grok, Gemini, ChatGPT, Claude",
          "Uses AI strategically for proposal development and compliance scoring",
          "Performs side-by-side tool comparisons for optimal results",
          "Uses iterative scoring methodology to improve proposal compliance ratings",
          "Recently completed complex international proposal (barge services in Philippines)"
        ]
      },
      {
        title: "C2C Restoration - Company Assessment",
        items: [
          "40 years in business demonstrates stability and credibility",
          "Strong operational infrastructure (multiple locations, equipment fleet)",
          "Geographic coverage across Florida",
          "Two veteran owners, one disabled veteran",
          "Solid track record with good customer reviews",
          "Diverse service capabilities (roofing, remediation, demolition, general construction)",
          "SDVOSB certification recently obtained",
          "Should explore additional certifications for maximum leverage (women-owned, minority-owned if applicable)",
          "Strong positioning for VA (Veterans Affairs) opportunities",
          "SDVOSB provides significant competitive advantage for set-aside contracts"
        ]
      },
      {
        title: "Government Contracting Market Insights",
        items: [
          "VA (Veterans Affairs) conducts most SDVOSB set-asides - should be primary initial focus",
          "Federal opportunities posted on SAM.gov",
          "Florida has numerous state and local contracting opportunities",
          "Roofing and remediation services frequently needed by municipalities",
          "Not all opportunities are federal - state/local markets are substantial",
          "Typical roofing/remediation RFPs: 5-10 pages, responses: 10-15 pages",
          "Much more manageable than large-scale proposals (which can exceed 300 pages)",
          "Turnaround time: Less than one week per proposal once systems are in place",
          "Industry standard: 10-25% win rate",
          "Some contractors achieve higher (up to 60%) but this is exceptional",
          "Volume strategy required: Submit 4-5 proposals to expect wins",
          "First few proposals are learning opportunities to refine approach"
        ]
      },
      {
        title: "Proposal Development Strategy",
        items: [
          "Template-based approach with reusable content sections",
          "Company background, employee qualifications, organizational structure",
          "Management philosophy, safety procedures, quality control",
          "Insurance and bonding information, past performance and references",
          "Project-specific variables: location, weather, materials, pricing, timeline, logistics",
          "First 1-2 proposals must be 'polished and exactly right'",
          "Establish template foundation for all future proposals",
          "Once templates built, can efficiently produce variations",
          "Quality over speed initially, then scale with templates",
          "Initial proposals (from template): Less than one week",
          "Template development: 2-3 proposals to establish solid foundation"
        ]
      },
      {
        title: "Phase 1 Foundation - Immediate Priorities",
        items: [
          "Capability Statement Development - absolute first priority",
          "Required for all bidding activities",
          "Professional document showcasing company strengths",
          "Demonstrates credibility to contracting officers",
          "Initial Opportunity Discovery - manual search in primary NAICS codes",
          "Focus on SDVOSB set-asides, geographic focus: Florida initially",
          "Identify where viable opportunities exist",
          "Document findings to inform system design",
          "Determine optimal sources (federal, state, local)",
          "Identify best aggregation tools and methods"
        ]
      },
      {
        title: "Portal & Automation Strategy",
        items: [
          "System should incorporate expert knowledge, not just aggregate data",
          "AI-powered but guided by proven proposal development practices",
          "Focus on usability for operational team members",
          "Build intelligence into qualification and prioritization",
          "Automated aggregation from multiple sources",
          "Intelligent filtering by NAICS codes and set-asides",
          "Geographic filtering capabilities, deadline tracking and notifications",
          "AI-assisted opportunity qualification, priority ranking system",
          "Template library access, content management system",
          "Manual process documentation informs automation design",
          "Capture actual workflow requirements through initial proposals",
          "Build portal based on proven processes"
        ]
      },
      {
        title: "Team Collaboration Model",
        items: [
          "David Altfeder: Initial opportunity discovery and market assessment",
          "Proposal development guidance and quality assurance",
          "Template strategy and content development",
          "Strategic consultation on portal functionality",
          "Andy Suarez: Portal/dashboard development and implementation",
          "AI integration and optimization",
          "API connections and data aggregation",
          "System architecture and technical execution",
          "Project management and client coordination",
          "Weekly or bi-weekly consultation sessions",
          "Regular progress reviews, strategic planning and adjustments"
        ]
      },
      {
        title: "Success Metrics & Timeline",
        items: [
          "Phase 1 Foundation Goals (30 days): Capability statement completed",
          "2-3 quality proposals submitted",
          "Template library established",
          "Opportunity pipeline identified",
          "Search and qualification processes documented",
          "Team trained on basic procedures",
          "Phase 2 Automation Goals (30-60 days): Portal operational with core functionality",
          "Automated opportunity identification working",
          "Template system integrated, pipeline tracking active",
          "AI-assisted qualification functioning",
          "Long-Term: Consistent proposal submissions (5-10 per month)",
          "Win rate tracking (targeting 10-25% initially)",
          "Contract awards and project execution"
        ]
      }
    ],
    actionItems: [
      {
        task: "Discovery session: Manual opportunity search demonstration",
        assignee: "David Altfeder",
        status: "pending",
        dueDate: "October 28, 2025 at 4:00 PM"
      },
      {
        task: "Review NAICS codes and filtering strategies",
        assignee: "David Altfeder & Andy Suarez",
        status: "pending",
        dueDate: "10/28/25"
      },
      {
        task: "Identify viable opportunities for C2C",
        assignee: "David Altfeder",
        status: "pending",
        dueDate: "10/28/25"
      },
      {
        task: "Document search process and findings",
        assignee: "David Altfeder & Andy Suarez",
        status: "pending",
        dueDate: "10/28/25"
      },
      {
        task: "Discuss portal functionality requirements",
        assignee: "Andy Suarez & David Altfeder",
        status: "pending",
        dueDate: "10/28/25"
      },
      {
        task: "Gather company information for capability statement from C2C",
        assignee: "C2C Team",
        status: "pending"
      },
      {
        task: "Collect project examples and past performance references",
        assignee: "C2C Team",
        status: "pending"
      },
      {
        task: "Compile employee qualifications and certifications",
        assignee: "C2C Team",
        status: "pending"
      },
      {
        task: "Prepare equipment and resource inventory documentation",
        assignee: "C2C Team",
        status: "pending"
      },
      {
        task: "Research additional certification eligibility (women-owned, minority-owned)",
        assignee: "C2C Team",
        status: "pending"
      },
      {
        task: "Begin capability statement development",
        assignee: "David Altfeder",
        status: "pending"
      },
      {
        task: "Present comprehensive project approach to C2C",
        assignee: "Andy Suarez & David Altfeder",
        status: "pending",
        dueDate: "October 29, 2025 at 9:00 AM"
      }
    ],
    followUp: {
      date: "10/28/25",
      time: "4:00 PM",
      purpose: "Discovery session with David - Manual opportunity search demonstration, NAICS review, identify viable opportunities, document findings"
    },
    strategicTakeaways: [
      "Expert RFP consultant brings 20+ years of experience to accelerate learning curve",
      "Capability statement is absolute first priority - required for all bidding",
      "Template-based proposal approach enables scaling after initial foundation",
      "Realistic 10-25% win rate requires volume strategy (4-5 proposals to expect wins)",
      "First 2-3 proposals establish foundation, then efficient scaling possible",
      "C2C has excellent fundamentals: 40 years, SDVOSB cert, strong infrastructure",
      "VA opportunities should be primary focus for SDVOSB contractors",
      "Portal should incorporate expert knowledge, not just aggregate data",
      "Manual process documentation (first proposals) informs intelligent automation",
      "Phase 1 (30 days): Foundation work - capability statement, 2-3 proposals, templates",
      "Phase 2 (30-60 days): Automation operational with expert-guided intelligence",
      "Quality over speed initially - get first proposals 'polished and exactly right'"
    ],
    technicalNotes: [
      "David uses multiple AI tools strategically: Grok, Gemini, ChatGPT, Claude",
      "Side-by-side AI tool comparisons for optimal results",
      "Iterative scoring methodology for compliance improvement",
      "Roofing/remediation proposals are 5-10 pages (manageable vs 300+ page proposals)",
      "Less than one week turnaround once templates established",
      "Portal should have intelligent qualification (not just filtering)",
      "Priority ranking system needed for opportunity management",
      "Template library with version control required",
      "Content management system for reusable sections",
      "Geographic filtering and deadline tracking critical features"
    ],
    decisions: [
      "Engage David Altfeder as RFP consultant for Phase 1 foundation work",
      "Capability statement development is immediate priority #1",
      "Focus on manual opportunity discovery first to inform automation design",
      "Target 2-3 initial proposals to establish template foundation",
      "Weekly or bi-weekly consultation cadence with David",
      "Explore additional certifications beyond SDVOSB for competitive advantage",
      "Build expert knowledge into portal (not just data aggregation)",
      "Document manual processes thoroughly before automating",
      "Phase 1: 30 days for foundation (capability statement, proposals, templates)",
      "Phase 2: 30-60 days for portal automation based on proven processes"
    ]
  },
  {
    id: 5,
    number: 5,
    date: "10/27/25",
    duration: "32 minutes",
    type: "Consultant Discovery (David Altfeder)",
    status: "complete" as const,
    attendees: {
      c2c: ["Andy Suarez (EverpeakAI)"],
      external: ["David Altfeder (Government Contracting Consultant)"]
    },
    purpose: "Comprehensive evaluation of consultant services for government contracting support. Assessment of timeline and feasibility for bid submission, review of available opportunities in roofing sector, and establishment of scope of work and engagement structure.",
    keyDiscussionPoints: [
      {
        title: "Consultant Background & Qualifications",
        items: [
          "Extensive experience in government contract proposals with previous roofing bid projects completed (multiple western states and Alaska)",
          "Access to 50+ procurement tools and databases",
          "Works with Word/Google Docs and follows RFP-provided structures",
          "Does not use proprietary templates; customizes to vendor instructions"
        ]
      },
      {
        title: "Strategic Recommendations - Market Entry Strategy",
        items: [
          "Primary Recommendation: Prioritize state and local contracts over federal initially",
          "Rationale: Build government contract history and references before pursuing highly competitive federal opportunities",
          "Reference Building: Federal RFPs require 3-5 past performance examples with dates, amounts, and outcomes",
          "Government contract references carry more weight than private sector work"
        ]
      },
      {
        title: "Opportunity Assessment",
        items: [
          "Initial search identified 30+ active Florida roofing opportunities via BidNet Direct",
          "Historical data shows 557 roofing bids in Florida over past 12 months",
          "Opportunities require winnowing based on: fit with company capabilities, competition level, SDVOSB set-aside availability, company differentiation factors, project size and scope alignment"
        ]
      },
      {
        title: "Bid Requirements & Considerations",
        items: [
          "Bid guarantees exist for certain opportunities (via cashier's check or bid bond)",
          "Bid bonds available through bonding companies at reduced cost",
          "Not all opportunities require bid guarantees - serves to filter for credible, qualified bidders",
          "Submission Methods: Email submission for some opportunities, web-based portals (varies by contracting entity), specific submission instructions provided in each RFP, BidNet Direct and similar platforms used by state/local governments"
        ]
      },
      {
        title: "Phase 1: Discovery Deliverables (1-2 weeks)",
        items: [
          "Comprehensive opportunity search across multiple platforms",
          "Analysis and filtering of opportunities by NAICS codes, SDVOSB set-asides, geographic location, project scope alignment",
          "Winnowing opportunity list to 2-3 highest-priority bids",
          "Capability statement review and SEO optimization (approximately 1 hour)",
          "Documentation of search methodology for automation planning",
          "Client must provide all required documentation and company information",
          "Complete capability statement draft (if not already prepared)",
          "Provide key personnel resumes and past performance information",
          "Clarify project preferences and constraints"
        ]
      },
      {
        title: "Phase 2: Proposal Development (Within 30-day target)",
        items: [
          "Goal: Submit 2-3 complete bids within 30 days of engagement start",
          "Components: Full proposal writing (typically 90% reusable content for roofing sector), project-specific customization (10% of proposal), final review and quality assurance, submission coordination",
          "Accelerated Timeline Capability: Standard turnaround: 1-2 weeks per proposal",
          "Expedited turnaround: 5 days possible when needed",
          "Parallel processing of multiple opportunities feasible"
        ]
      },
      {
        title: "Engagement Structure & Communication",
        items: [
          "Weekly standing meetings once engagement begins",
          "Consultant works independently on opportunity searches during documentation gathering",
          "Collaborative reviews at key milestones",
          "Progress tracking through project management portal",
          "Client-consultant information flow managed by Everpeak AI",
          "Direct client meetings scheduled at appropriate project milestones",
          "All project stakeholders (Phil, Blake) to be introduced after initial phase approval"
        ]
      },
      {
        title: "Market Intelligence - Florida Roofing Market",
        items: [
          "Active and consistent opportunity flow with 557 opportunities in past 12 months via BidNet Direct alone",
          "Multiple sourcing platforms available",
          "Mix of federal, state, and local opportunities",
          "SDVOSB certification provides competitive advantage",
          "Fleet capacity indicates ability to handle multiple simultaneous projects",
          "Current phase: Building credibility and track record",
          "Strategic approach: Accept diverse opportunities initially to establish portfolio"
        ]
      }
    ],
    actionItems: [
      {
        task: "Client review of consultant proposal",
        assignee: "C2C Team",
        status: "pending" as const,
        dueDate: "11/01/25"
      },
      {
        task: "Approval decision for David Altfeder engagement",
        assignee: "C2C Team (Phil Wright, Blake Harkcom)",
        status: "pending" as const,
        dueDate: "11/01/25"
      },
      {
        task: "Gather all required company documentation for proposals",
        assignee: "C2C Team",
        status: "pending" as const,
        dueDate: "Upon approval"
      },
      {
        task: "Begin comprehensive opportunity search across platforms",
        assignee: "David Altfeder",
        status: "pending" as const,
        dueDate: "Upon engagement approval"
      },
      {
        task: "Capability statement review and optimization",
        assignee: "David Altfeder",
        status: "pending" as const,
        dueDate: "Week 1 of engagement"
      },
      {
        task: "Document search methodology for automation planning",
        assignee: "David Altfeder & Andy Suarez",
        status: "pending" as const,
        dueDate: "During Phase 1"
      },
      {
        task: "Introduce Phil and Blake to David Altfeder",
        assignee: "Andy Suarez",
        status: "pending" as const,
        dueDate: "After initial phase approval"
      }
    ],
    followUp: {
      date: "11/04/25",
      time: "TBD",
      purpose: "Check-in on approval decision and initiate Phase 1 if approved"
    },
    strategicTakeaways: [
      "State and local contracts recommended as starting point to build government contract track record",
      "Federal RFPs require 3-5 past performance references with specific details",
      "Government contract references carry significantly more weight than private sector work",
      "30+ active Florida roofing opportunities currently available via BidNet Direct",
      "557 roofing opportunities in Florida over past 12 months demonstrates strong market",
      "Consultant has access to 50+ procurement tools and databases for comprehensive coverage",
      "90% of roofing proposal content is reusable; 10% requires project-specific customization",
      "2-3 complete bid submissions achievable within 30-day timeline",
      "Consultant process documentation will directly inform automation system requirements",
      "Engagement runs parallel to automation development for optimal efficiency"
    ],
    technicalNotes: [
      "BidNet Direct identified as primary platform for state/local opportunities in Florida",
      "Bid guarantees (cashier's check or bid bond) required for certain opportunities",
      "Multiple submission methods: email, web portals, platform-specific processes",
      "Capability statement SEO optimization takes approximately 1 hour",
      "Manual workflow documentation is prerequisite for successful automation design"
    ],
    decisions: [
      "Prioritize state and local government contracts before pursuing federal opportunities",
      "Target 2-3 bid submissions within 30-day engagement period",
      "Phase 1: 1-2 weeks for discovery and opportunity qualification",
      "Phase 2: Remaining time for proposal development and submission",
      "Weekly standing meetings to be established upon engagement approval",
      "Consultant works independently during client documentation gathering phase",
      "EverpeakAI manages client-consultant information flow and coordination",
      "Formal approval decision required before engagement commences"
    ]
  },
  {
    id: 6,
    number: 6,
    date: "10/28/25",
    duration: "56 minutes",
    type: "Proposal Presentation (EverpeakAI)",
    status: "complete" as const,
    attendees: {
      c2c: ["Phil Wright", "Blake (iPhone 3)"],
      external: ["Andy Suarez (EverpeakAI)"]
    },
    purpose: "Present comprehensive three-tier automation solution for government contracting, showcase custom dashboard portal, review consultant recommendations, and establish implementation approach for getting C2C bid-ready within 30 days.",
    keyDiscussionPoints: [
      {
        title: "Three-Tier Service Packages",
        items: [
          "Foundation Package: $3,900, 1-2 weeks timeline",
          "Complete SAM.gov registration and document submission",
          "Capability statement creation with consultant David",
          "Profile optimization for all NAICS codes",
          "Bid opportunity scoping and organization",
          "Market intelligence reports included",
          "Launch System Package: $14,900, 12-16 weeks with 30-day milestone ⭐ CLIENT PREFERENCE",
          "Everything in Foundation plus 2-3 high-quality bids submitted within 30 days",
          "Complete AI automation system (MVP)",
          "Custom bidding dashboard (as demoed)",
          "10 hours of consultant time (David @ $80/hr)",
          "Bid package analysis automation, change detection & notification system",
          "Template library creation, bid qualification scoring engine",
          "Elite Scale Package: $29,000+, 16+ weeks",
          "Everything in Launch System plus 15 hours across multiple consultants",
          "Advanced proposal writing assistance, multi-state expansion planning",
          "Recommended after proving ROI with initial wins"
        ]
      },
      {
        title: "Dashboard Demonstration",
        items: [
          "Custom portal walkthrough (password: 'granola Ebola')",
          "Readiness Score: Visual indicator showing progress toward bid-ready status (goal: 100)",
          "Opportunity Tracking: 42 new opportunities identified across target NAICS codes",
          "Active Bids Dashboard: Monthly submissions, pipeline value, average prep time, win rate",
          "Priority Flagging: High-priority opportunities clearly marked",
          "Daily Task List: Deadlines, modified solicitations, document reviews",
          "Code-Specific Views: Opportunities organized by NAICS code with total values",
          "Update Alerts: Automatic notifications for bid package modifications",
          "Search Functionality: Traditional database search plus AI filtering"
        ]
      },
      {
        title: "Intelligence Reports Included",
        items: [
          "Gov Expert Competitive Intelligence: Deep dive on all NAICS codes by geographic area and vendor",
          "Market Analysis: Top vendors, medium-tier competitors, upcoming players",
          "Example: Pacific Tech - 56 awards totaling $115M in roofing category",
          "Contractor Database: Begin building relationships with other SDVOSB contractors",
          "Top 10 Competitors: Analysis of social media, AdWords, strategies",
          "First Year Bid Calendar: Strategic planning for 2026"
        ]
      },
      {
        title: "Consultant Recommendations",
        items: [
          "David (Primary Recommendation) - $80/hr",
          "Experience: 500+ million in awarded proposals",
          "Specialty: Government contracting, multiple roofing proposal templates ready",
          "Key Strength: Urgency - 'We need to bid on these fast, get your clients running'",
          "Roofing Expertise: Has worked with several roofing contractors",
          "10 hours allocated in Launch System package",
          "Mary (High-Volume Specialist): Bring in when scaling to 10+ proposals/month",
          "Harry Edelman: AI automation specialist, veteran, technical review backup",
          "Richard: Backup option to Harry"
        ]
      },
      {
        title: "Strategic Approach & Timing",
        items: [
          "Start State & Local First: Build 5 successful projects with references before pursuing federal",
          "Speed Over Perfection: Submit quality bids quickly rather than perfect bids slowly",
          "Quality Over Quantity: Focus on 5-10 high-quality bids vs. 50 'spray and pray' attempts",
          "Officer Relationships Critical: Capability statement distribution, industry day attendance",
          "Small business events, pre-bid conferences, contracting officer database development",
          "Holiday Timing: Everything slows after Thanksgiving",
          "Use holiday period for system building",
          "Launch ready Q1 2026 - Blake: 'I don't think it's something we need to rush'",
          "Goal: Be ready to roll at beginning of year"
        ]
      },
      {
        title: "C2C's Operational Model",
        items: [
          "Prime Contractor Model: C2C wins bids, then subcontracts work to specialized contractors",
          "Not partnering with other primes or serving as subcontractor initially",
          "Blake: 'We need to learn how to win them first... then focus on other avenues'",
          "Pricing System: Use Roofr CRM for estimates",
          "Product Library: Will build technical specs library (like competitor 'Outlast Roofing')",
          "Templates: Create bid packages in Roofr using a la carte approach",
          "Competitor Intelligence: Japanese company winning most awards by subcontracting to US workers"
        ]
      },
      {
        title: "Roles & Responsibilities",
        items: [
          "C2C's Role: Provide documents for capability statement and registration (first few calls)",
          "Review opportunities together as learning process",
          "Pick which opportunities to pursue based on feasibility, sourcing labor/subcontractors, confirming ability to perform",
          "Andy's Team Role: Document collection and organization, bid prospecting and filtering",
          "Template creation: Build 2-3 roofing-specific proposal templates with consultant",
          "Automation: Build and maintain system, QA & submission review with consultant",
          "Ongoing management: All communications and coordination with consultants",
          "Future VA: Hire for officer relationship building activities (letter writing, email campaigns, event follow-up)"
        ]
      },
      {
        title: "Long-Term Vision & Partnership",
        items: [
          "Phil's perspective: 'If you see this, we see the potential... if this is something where we can both grow together'",
          "'Your organizational skills... we're always open to that'",
          "'Our ultimate goal might be do we just grow it and profit from it, or do we grow it to duplicate it or sell it?'",
          "Potential Outcomes: Scale within C2C only, offer as SaaS to other contractors",
          "Position for equity firm acquisition/rollup, build enterprise-level system comparable to GovDash",
          "Monthly post-launch support: $300-$1,200 depending on complexity",
          "System Ownership: Built on C2C's infrastructure, they own all systems and SOPs"
        ]
      }
    ],
    actionItems: [
      {
        task: "C2C internal discussion on package selection (Foundation/Launch/Elite)",
        assignee: "Phil Wright, Blake Harkcom",
        status: "pending" as const,
        dueDate: "11/01/25"
      },
      {
        task: "Determine kickoff timing (this week/next week/post-holidays)",
        assignee: "C2C Team",
        status: "pending" as const,
        dueDate: "11/01/25"
      },
      {
        task: "Send dashboard access link and password to C2C",
        assignee: "Andy Suarez",
        status: "complete" as const
      },
      {
        task: "Establish weekly 1-hour standing meetings during implementation",
        assignee: "Andy Suarez & C2C Team",
        status: "pending" as const,
        dueDate: "Upon kickoff"
      },
      {
        task: "Schedule initial 1-2 hour document gathering sessions (2 meetings)",
        assignee: "Andy Suarez & C2C Team",
        status: "pending" as const,
        dueDate: "Upon kickoff"
      },
      {
        task: "Finalize payment structure decision",
        assignee: "C2C Team",
        status: "pending" as const,
        dueDate: "11/01/25"
      },
      {
        task: "Review detailed intelligence reports in portal",
        assignee: "Phil Wright, Blake Harkcom",
        status: "pending" as const,
        dueDate: "10/31/25"
      },
      {
        task: "Consultant introduction: David to C2C",
        assignee: "Andy Suarez",
        status: "pending" as const,
        dueDate: "Upon package approval"
      },
      {
        task: "SAM.gov registration completion",
        assignee: "C2C Team with David Altfeder",
        status: "pending" as const,
        dueDate: "Week 1 of engagement"
      },
      {
        task: "Capability statement creation",
        assignee: "David Altfeder with C2C input",
        status: "pending" as const,
        dueDate: "Week 1-2 of engagement"
      },
      {
        task: "Profile optimization for NAICS codes",
        assignee: "Andy's Team",
        status: "pending" as const,
        dueDate: "Week 1-2 of engagement"
      },
      {
        task: "First 2-3 bid submissions within 30 days",
        assignee: "David Altfeder with C2C review",
        status: "pending" as const,
        dueDate: "Day 30 milestone"
      }
    ],
    followUp: {
      date: "TBD",
      purpose: "Kickoff meeting for chosen package, document gathering session, establish implementation timeline (pending C2C's package selection decision)"
    },
    strategicTakeaways: [
      "C2C's SDVOSB certification = 'gold' competitive advantage (70% fewer bidders)",
      "Roofing state-level: 6 active SDVOSB set-asides worth $8.2M",
      "Remediation state-level: 12 opportunities worth $24.7M",
      "Start state/local to build 5 references before federal",
      "Target small contracts ($50K-$250K) initially",
      "Government contracting = C2C's 'greatest opportunity' - Phil",
      "Transitioning from insurance work being regulated out",
      "SAM.gov updates every 6 hours - missing details = automatic disqualification",
      "Federal bids require bid guarantees ($6K-$8K)",
      "70-80% reduction in manual work with automation",
      "Q1 2026 launch timing optimal (build through holidays)",
      "Custom solution advantage: built for 2-person team from day one",
      "GovDash competitor requires 30-50+ employees, $10K/month minimum - Phil: 'Their website sucks'",
      "Blake: 'We're just too small for them to take on as a client'",
      "Focus Florida/Texas initially, expand later",
      "Pricing library needs to be built (commercial vs insurance approach)",
      "90% of roofing proposal content is reusable; 10% requires project-specific customization",
      "2-3 complete bid submissions achievable within 30-day timeline",
      "Success guarantee: If 5 quality bids in 90 days = NO wins, Phase 3 AI features provided free"
    ],
    technicalNotes: [
      "Dashboard portal: password 'granola Ebola'",
      "42 new opportunities identified across NAICS codes",
      "Andy's Upwork experience: 742 projects over 12 years",
      "System built on C2C's infrastructure (they own it)",
      "Post-launch support: $300-$1,200/month depending on complexity",
      "All consultant coordination handled by Andy's team",
      "Consultant overage absorbed by Andy if needed",
      "Template creation: 2-3 roofing-specific proposal templates",
      "Competitor insight: Japanese company subcontracting to US workers",
      "Roofr CRM integration for estimates and pricing",
      "Automation Goals: 70-80% reduction in manual work",
      "Every 6-hour update cycle automatically monitored",
      "AI-powered opportunity filtering",
      "Automatic change detection and notification",
      "Dashboard aggregation of all critical data"
    ],
    decisions: [
      "C2C leaning toward Launch System package ($14,900)",
      "Phil and Blake to discuss internally before proceeding",
      "Not rushing implementation - prefer to build it right",
      "Holiday period: Use for system building, launch Q1 2026",
      "Prime contractor model confirmed (not partnering initially)",
      "David as primary consultant (10 hours allocated)",
      "Weekly 1-hour calls during implementation",
      "Flexible payment options available (split payment or monthly installments)"
    ]
  },
  {
    id: 7,
    number: 7,
    date: "11/04/25",
    duration: "60 minutes",
    type: "Consultant Onboarding (Harry Edelman) - 12:00 PM",
    status: "complete" as const,
    attendees: {
      c2c: ["Andy Suarez (EverpeakAI)"],
      external: ["Harry Edelman (SDVOSB Consultant)"]
    },
    purpose: "Discuss onboarding of consultant Harry Edelman to support C2C Restoration's government contracting readiness, bid identification, and proposal preparation. Review his background, outline deliverables, and define the next steps toward making C2C fully bid-ready.",
    keyDiscussionPoints: [
      {
        title: "Consultant Background",
        items: [
          "Former U.S. Army officer with over 10 years of experience in federal contracting",
          "Specialist in Service-Disabled Veteran-Owned Small Business (SDVOSB), 8(a), and Women-Owned certifications",
          "Experienced in proposal writing, capture management, and developing contracting systems for small and mid-sized companies",
          "Strong focus on process improvement and operational systems, not just proposal preparation"
        ]
      },
      {
        title: "Project Goals",
        items: [
          "Review and organize all documents and certifications to ensure C2C is ready to bid",
          "Identify and shortlist contracting opportunities in roofing and restoration",
          "Establish a step-by-step plan to submit 2–3 quality bids in the first 30 days",
          "Provide guidance on building and maintaining relationships with Contracting Officers (COs)",
          "Create a tracking process for ongoing bids and CO outreach"
        ]
      },
      {
        title: "Key Consultant Insights",
        items: [
          "Building relationships with contracting officers is the most important factor for long-term success",
          "Past performance is the 'currency' in government contracting — start with smaller subcontracting opportunities to build a track record",
          "Federal and state contracts can be pursued simultaneously; one is not a prerequisite for the other",
          "Each bid should be evaluated using a 'Probability to Win' (P-Win) score to focus efforts on the best opportunities",
          "SBA and government training resources are useful for information but limited in execution — success requires hands-on, proactive effort"
        ]
      }
    ],
    actionItems: [
      {
        task: "Review current C2C documentation and certifications for completeness",
        assignee: "Harry Edelman",
        status: "pending" as const
      },
      {
        task: "Verify SAM.gov registration and login credentials",
        assignee: "Harry Edelman & C2C Team",
        status: "pending" as const
      },
      {
        task: "Create a summary of active roofing and restoration opportunities",
        assignee: "Harry Edelman",
        status: "pending" as const
      },
      {
        task: "Filter and rank opportunities by SDVOSB eligibility, location, and scope",
        assignee: "Harry Edelman",
        status: "pending" as const
      },
      {
        task: "Identify Contracting Officers related to each opportunity",
        assignee: "Harry Edelman",
        status: "pending" as const
      },
      {
        task: "Build a CO relationship tracker for consistent outreach",
        assignee: "Harry Edelman & Andy Suarez",
        status: "pending" as const
      },
      {
        task: "Develop a basic bid pipeline report showing opportunity status and due dates",
        assignee: "Harry Edelman",
        status: "pending" as const
      },
      {
        task: "Outline required documents for upcoming bids",
        assignee: "Harry Edelman",
        status: "pending" as const
      },
      {
        task: "Establish timeline for first three submissions",
        assignee: "Harry Edelman & C2C Team",
        status: "pending" as const
      },
      {
        task: "Provide clear onboarding instructions for C2C's internal assistant or VA",
        assignee: "Harry Edelman",
        status: "pending" as const
      },
      {
        task: "Prepare initial written summary of 3–5 opportunities with notes and links",
        assignee: "Harry Edelman",
        status: "pending" as const
      },
      {
        task: "Schedule review call to evaluate and prioritize bids",
        assignee: "Harry Edelman & Andy Suarez",
        status: "pending" as const
      }
    ],
    followUp: {
      date: "To be confirmed",
      time: "Within one week of initial report delivery",
      purpose: "Review Harry's findings and recommendations, confirm next steps, and approve the first bids to move forward with"
    },
    strategicTakeaways: [
      "The first 30 days will focus on setup and identification of qualified bid opportunities",
      "Relationship-building with government officers is essential to long-term success",
      "A consistent bid-tracking and follow-up system will be central to sustaining growth",
      "C2C's SDVOSB certification gives a significant competitive advantage when used strategically",
      "Early wins (even small ones) will create the foundation for scaling into larger federal contracts"
    ],
    technicalNotes: [
      "The dashboard will track: Active bids and deadlines, Contracting Officer contacts and communication status, Pipeline metrics (number of bids, average prep time, win rate), Opportunity tagging by NAICS codes and regions",
      "Each opportunity record will include: Agency name, due date, eligibility type, scope summary, Links to official solicitation pages (e.g., SAM.gov)"
    ],
    decisions: [
      "Harry will begin with a short discovery and analysis phase to review existing documents and identify immediate bid opportunities",
      "Initial focus: Florida-based opportunities aligned with C2C's roofing and restoration services",
      "C2C will organize internal files for easy access and share necessary documentation",
      "A follow-up review meeting will be scheduled after the initial report is delivered"
    ]
  },
  {
    id: 8,
    number: 8,
    date: "11/03/25",
    duration: "60 minutes",
    type: "Bid Strategy & Discovery Session (David Altfeder) - 4:00 PM",
    status: "complete" as const,
    attendees: {
      c2c: ["Phil Wright (Owner)", "Blake", "Andy Suarez (EverpeakAI)"],
      external: ["David Altfeder (Government Contracting Consultant)"]
    },
    purpose: "Consultation with David Altfeder to evaluate his expertise in identifying, filtering, and managing government contracting opportunities for C2C Restoration. Review dashboard, identify viable opportunities, and establish engagement scope.",
    keyDiscussionPoints: [
      {
        title: "Dashboard Review & Bid Process",
        items: [
          "Reviewed C2C's dashboard showing bid-readiness and contracting data",
          "David confirmed that mastering manual bid processes is crucial before automating",
          "Clarified proposal formats (Word/Google Docs based on RFP instructions)"
        ]
      },
      {
        title: "Opportunity Identification",
        items: [
          "Found 30+ active roofing bids in Florida via BidNet Direct",
          "Recommended starting with state and local contracts to build past performance",
          "Discussed 30-day target to submit 2–3 qualified bids"
        ]
      },
      {
        title: "Strategic Recommendations",
        items: [
          "Advised SEO optimization for Capability Statement visibility",
          "Outlined bid bonding and guarantee processes",
          "Recommended starting with state and local projects for faster wins",
          "Emphasized reuse of proposal templates for future bids to increase efficiency"
        ]
      }
    ],
    actionItems: [
      {
        task: "Review and update C2C's Capability Statement",
        assignee: "David Altfeder & C2C Team",
        status: "pending" as const
      },
      {
        task: "Identify and categorize 30+ roofing bids in Florida",
        assignee: "David Altfeder",
        status: "pending" as const
      },
      {
        task: "Filter and rank top 5–10 viable opportunities",
        assignee: "David Altfeder",
        status: "pending" as const
      },
      {
        task: "Prepare 2–3 complete proposals for submission",
        assignee: "David Altfeder & C2C Team",
        status: "pending" as const
      },
      {
        task: "Establish weekly progress meetings",
        assignee: "Andy Suarez & David Altfeder",
        status: "pending" as const
      },
      {
        task: "Train C2C assistant on bid monitoring and follow-ups",
        assignee: "David Altfeder",
        status: "pending" as const
      }
    ],
    followUp: {
      date: "To be confirmed",
      time: "Weekly progress meetings to be established",
      purpose: "Track bid preparation progress, review Capability Statement updates, and monitor submission timeline for first 2-3 proposals"
    },
    strategicTakeaways: [
      "Begin with state and local projects for faster wins",
      "Reuse proposal templates for future bids to increase efficiency",
      "Optimize company visibility with targeted Capability Statement edits",
      "Use the 30-day milestone to demonstrate measurable progress and ROI"
    ],
    technicalNotes: [
      "Bid sources: BidNet Direct, SAM.gov, and local government portals",
      "Deliverables include: Opportunity list with details (agency, due date, amount, eligibility), Updated Capability Statement, Three ready-to-submit proposal templates",
      "Tracking through C2C's dashboard (bid count, deadlines, win rate)"
    ],
    decisions: [
      "Engage David for the Discovery and Proposal Prep phase",
      "Begin opportunity research immediately",
      "Target: 2–3 bid submissions within 30 days"
    ]
  },
  {
    id: 9,
    number: 9,
    date: "11/04/25",
    duration: "20 minutes",
    type: "Consultant Interview (Bertram Imo) - 1:00 PM",
    status: "complete" as const,
    attendees: {
      c2c: ["Phil Wright (Owner)", "Blake", "Andy Suarez (EverpeakAI)"],
      external: ["Bertram Imo (Government Contracting Consultant)"]
    },
    purpose: "Interview consultant Bertram to evaluate his process for identifying and tracking government contracting opportunities for C2C Restoration.",
    keyDiscussionPoints: [
      {
        title: "SAM.gov Search Process",
        items: [
          "Demonstrated knowledge of SAM.gov opportunity search process",
          "Filters solicitations by NAICS code, set-aside type, and due date",
          "Recommends focusing on bids due 15–30 days out to allow preparation time",
          "Capable of producing recorded walkthroughs showing his search workflow"
        ]
      },
      {
        title: "Proposal & Tracking Capabilities",
        items: [
          "Familiar with proposal templates, cover letters, and contractor outreach emails",
          "Uses structured tracking spreadsheets for opportunities and deadlines",
          "Suggests C2C use a secondary SAM.gov user account (no password sharing)"
        ]
      }
    ],
    actionItems: [
      {
        task: "Bertram to prepare a short video demo of his SAM.gov search process",
        assignee: "Bertram Imo",
        status: "pending" as const
      },
      {
        task: "Highlight steps for filtering and identifying C2C-relevant opportunities",
        assignee: "Bertram Imo",
        status: "pending" as const
      },
      {
        task: "Provide sample output of 3–5 active solicitations as proof of process",
        assignee: "Bertram Imo",
        status: "pending" as const
      },
      {
        task: "C2C to review and confirm alignment with internal expectations",
        assignee: "Phil Wright & C2C Team",
        status: "pending" as const
      },
      {
        task: "Decide whether to engage Bertram for ongoing bid sourcing support",
        assignee: "Phil Wright & Andy Suarez",
        status: "pending" as const
      }
    ],
    followUp: {
      date: "To be scheduled after demo review",
      time: "TBD",
      purpose: "Evaluate Bertram's search results and determine whether to move forward with his continued support"
    },
    strategicTakeaways: [
      "Filtering and timing are critical — avoid last-minute solicitations",
      "Using the SDVOSB certification filter will surface best-fit opportunities",
      "C2C can delegate bid tracking to a trained assistant once process is in place",
      "This system can operate continuously, ensuring fresh bid flow weekly"
    ],
    technicalNotes: [
      "All searches will be done via SAM.gov (primary) and DIBBS (as secondary)",
      "Uses NAICS-based filtering for roofing, restoration, and construction sectors",
      "Will provide downloadable spreadsheets of open solicitations",
      "Each entry will include: Opportunity title, Agency name, Response deadline, Type (Solicitation / Sources Sought / Presolicitation), SDVOSB eligibility"
    ],
    decisions: [
      "Proceed with Bertram's demonstration phase before full engagement",
      "Confirm whether his system aligns with C2C's internal tools and preferences",
      "Integration with other consultant workflows to be considered after testing"
    ]
  },
  {
    id: 10,
    number: 10,
    date: "11/07/25",
    duration: "90 minutes",
    type: "Dashboard Review & Bid Strategy Session (EverPeakAI) - 9:00 AM",
    status: "complete",
    attendees: {
      c2c: ["Blake Harkcom (Co-owner)", "Phill Wright (Co-owner)"],
      external: ["Andy Suarez (EverPeakAI - Project Lead)", "Matt K (EverPeakAI)"]
    },
    purpose: "Comprehensive review of dashboard features including bid package analyzer, consultant findings from Harry Edelman, FWC bid opportunity discussion, capability statement development, and strategic planning for first bid submissions.",
    keyDiscussionPoints: [
      {
        title: "Critical Bidding Requirements & Lessons Learned",
        items: [
          "Missing any required document results in immediate disqualification - no second chances",
          "Phil and Blake emphasized the importance of complete bid packages",
          "Need for quality assurance checklists to ensure nothing is missed",
          "Bids move quickly: typically 10 days to bid meeting, then 5-6 days to submission deadline",
          "Every bid package is different, requiring careful review",
          "Common disqualification reasons: Missing verification documents, wrong proposal format (marketing brochure vs. technical), exceeding page limits or wrong font size, expired SAM.gov registration, missing mandatory site visits, wrong NAICS code self-certification, incomplete pricing schedules (blank lines = rejection), late submissions (strictly enforced), proposing alternate products without pre-approval"
        ]
      },
      {
        title: "Dashboard Development & Bid Package Analysis",
        items: [
          "Andy demonstrated new dashboard features including Bid Package Breakdown Tool",
          "Tool automatically extracts critical data from bid PDFs: contract value, timeline, bid readiness requirements",
          "Lists required documents (official bid documents available)",
          "Breaks down technical and administrative requirements",
          "Provides scope of work overview by division",
          "Creates mandatory requirement checklist with critical/disqualifying items flagged",
          "Extracts all contact information from bid documents",
          "Includes risk assessment and compliance checks",
          "Document Management: One-time documents (licenses, certifications) stored centrally, project-specific documents handled separately",
          "Once uploaded, documents auto-populate for future bids",
          "Phil suggested creating template packages (pre-qualification package, license package, etc.)"
        ]
      },
      {
        title: "Consultant Updates & Findings (Harry Edelman)",
        items: [
          "Harry Edelman's Research (SDVOSB specialist): Identified 109 current opportunities",
          "Win probability on SDVOSB set-asides: 80-85%",
          "Recommends focusing on VA Medical Centers (statutory preference for veterans)",
          "Identified top 5 priority opportunities in VA center portfolio",
          "Contract Sweet Spot - Current capacity: $100,000 - $500,000 range",
          "Phase 1 (Months 1-6): Win 2-3 contracts at $100K-$300K",
          "Phase 2 (Months 7-12): Scale to $300K-$750K range",
          "Geographic Focus: Initially stick to Florida (where C2C has licenses and relationships)",
          "Some states like Texas don't require contractor licenses for certain work types",
          "Can expand to other states for work that doesn't require specialty licenses"
        ]
      },
      {
        title: "IDIQ Contracts Discussion",
        items: [
          "IDIQ = Indefinite Delivery, Indefinite Quantity",
          "Single award, multiple task orders over 3-5 year duration",
          "Described as 'golden tickets' for steady government work",
          "Phil compared to university painting contract: year-long contract where jobs are bid as needed"
        ]
      },
      {
        title: "Strategic Priorities & Next Steps",
        items: [
          "Immediate Actions - Days 1-3: Verify SAM.gov registration, confirm SBA certification shows as verified, add missing NAICS codes to SAM.gov",
          "Days 4-7: Contact surety company for bonding capacity letter, select 2-3 target opportunities from Harry's top 5 list, download solicitation packages for review, register for mandatory site visits",
          "Current Bid Opportunity: C2C wants to bid on an FWC (Florida Fish & Wildlife) project",
          "Blake sent bid package to Andy for dashboard processing",
          "Requirements include background checks for all workers",
          "Partnered with roofing company that has W-2 employees (vs. subcontractors)",
          "Plan to engage consultant (Harry) to help prepare first bid submission",
          "Andy will coordinate call for Monday or Tuesday (avoiding Tuesday at 10am)"
        ]
      },
      {
        title: "Capability Statement Development",
        items: [
          "Andy's team preparing capability statement with copy and design",
          "Sent to Harry Edelman for review",
          "Need 10 pieces of information from C2C: UEI number (from SAM.gov registration), CAGE code (from SAM.gov), other company details",
          "Blake confirmed SAM.gov registration complete (required before SDVOSB application)",
          "Must include SDVOSB logo prominently",
          "Critical importance: improperly formatted capability statements get 'pushed to the side'"
        ]
      },
      {
        title: "Subcontractor & Vendor Management",
        items: [
          "Current Approach: C2C plans to hold prime contracts and subcontract most work",
          "Blake: 'We want to submit the bid, hold the paper, and sub all the work out'",
          "Existing Partnerships: Roofing - Strong relationships in Florida, Texas, California, Carolinas, Georgia",
          "Electrical: Have contractors, Demo: In-house labor capability",
          "Painting: Need to bring in subcontractors, Asbestos: Need to bring in specialists",
          "Key Insight: SDVOSB certification only matters for prime contractor status. Using SDVOSB as subcontractor provides no advantage to the prime if prime isn't SDVOSB certified",
          "Vendor Vetting Requirements: Some jobs require background checks for all workers (like FWC project)",
          "This will be 'critical issue' for vetting vendors ahead of time",
          "Vendor management tool shown in dashboard but not prioritized yet",
          "Pricing Strategy Decision: Blake/Phil decided against documenting subcontractor costs - every job is too specific",
          "Each roof system is different, pricing varies by project",
          "Better to get quick quotes from contractors who want the work",
          "Exception: Will build technical specification library (not cost data)"
        ]
      },
      {
        title: "Contract Officer (CO) Relationship Building",
        items: [
          "Discussion of CO relationship tracker deferred to later",
          "Phil: 'Don't want to blow our load too early and not be prepared'",
          "Want to complete work with consultant first",
          "Phil plans to initially handle in-person relationship building himself",
          "Need to understand the process before engaging contract officers",
          "Will develop systematic approach after first bid experiences",
          "Potential hiring discussed: Andy suggested hiring virtual assistant or in-person staff for CO relationship management",
          "Would create job description and pre-interview agent",
          "Dashboard would show all applicants with analysis",
          "C2C decided to defer this until more organized and consultant-trained"
        ]
      },
      {
        title: "Company Background & Certification Journey",
        items: [
          "Timeline: Blake wanted SDVOSB certification for 14 years",
          "Decided to pursue it about a year ago",
          "Application process was lengthy and document-intensive",
          "Received SDVOSB certification in October 2025",
          "Decision Drivers: Once decided to enter roofing sector, saw government contracting opportunity",
          "Recognized SDVOSB certification as competitive advantage",
          "Phil: 'There's a lot of chill out there for roofing appealing to us'"
        ]
      },
      {
        title: "Technical Library Development",
        items: [
          "Phil's Plan (Back burner for now): Build library of technical specifications for bid submissions",
          "Working with manufacturers (like GAF) for technical data",
          "Need specs for: Flat roof systems (~10 different options), Metal roofing systems (4-5 options), Shingle, tile, etc., Adhesives, fasteners, underlayment",
          "Why Important: Bid packages require submitting all technical specs for materials",
          "Metal, underlayment, fasteners, roof systems all need documentation",
          "Example: 'TPO roofing system' requires all associated technical data",
          "Engineers/architects specify exact products or 'approved equal'",
          "Current Approach: Extract specs from each bid package as needed, build library over time rather than upfront",
          "Many specs already laid out in bid request from engineers/architects"
        ]
      },
      {
        title: "Consultant Strategy",
        items: [
          "Moving Forward with Two Consultants: Harry Edelman - SDVOSB specialist, already delivered research; David Altfeder - To be engaged",
          "Consultant Comparison Available: Dashboard shows strengths/weaknesses of three consultants evaluated",
          "Harry's Positioning: Harry was excited about the dashboard presentation, never seen bid opportunities presented this way",
          "Suggested white-labeling the system",
          "Competitor systems charge $10,000+ for similar capabilities",
          "Blake's Question: Consider finding Florida-specific consultant with state/local experience (Harry is based in Washington)",
          "Immediate Need: Consultant guidance for first bid submission to ensure proper document handling and submission"
        ]
      },
      {
        title: "Bid Preparation Strategy & Learning Approach",
        items: [
          "First Bid Philosophy - Blake: 'I think we get on it as, hey, we're not going to win this. But let's go through all the motions.'",
          "Goals: Meet people doing this daily, get feedback from bidding officer",
          "Learn the process firsthand before expecting to win",
          "Phil: Need to learn personally, hard to just read about it",
          "Send bid package to subs for pricing estimates",
          "Phil's Approach: Needs consultant to 'hold my hand' through first bid",
          "'I don't even know what some of that is' (referring to required documents)",
          "Wants to understand exactly what documents are before uploading",
          "Blake's Concern: Wants to make sure they can actually deliver on what they bid",
          "'I don't want to go in there and obviously mess it up'",
          "Willing to bid if consultant says they can prepare package quickly",
          "Consensus: Would like to submit actual bid on FWC project, not just attend meetings, if consultant can support preparation"
        ]
      },
      {
        title: "Documentation from Webinars & Training",
        items: [
          "Materials C2C Forwarded: Acronyms guide (will be easily accessible in dashboard), Capability Statement Primer (from Florida APEX Accelerator)",
          "GovExpert presentation attended by Blake and Shannon",
          "Business Basics and Best Practice Checklist",
          "SAM.gov primers and GCO materials",
          "Blake's Takeaways from Webinar: Presentation was 'pretty dry', more focused on companies not yet certified",
          "Ran through A-Z certification process",
          "Key learning: Capability statement is 'super important'",
          "Must have SDVOSB logo next to company logo prominently",
          "If not put together properly, 'just going to get pushed to the side'"
        ]
      },
      {
        title: "Understanding Set-Aside Advantages",
        items: [
          "Blake's Question: If 6 bids come in and 2 are from SDVOSB companies, can government award to both companies to work side by side?",
          "Andy committed to asking Harry for clarification",
          "Phil: Could build relationships with other SDVOSB contractors for mutual support",
          "Prime vs. Sub Status: Critical rule - Set-aside determination based on prime contractor status only",
          "Blake: 'If I'm SDVOSB certified and prime contractor is not, he can't win these set-asides by using us'",
          "Subcontractor status is irrelevant for eligibility",
          "Phil: Government gives preference points for using SDVOSB subs, but not a guarantee to win",
          "Scope Expansion: Matt asked about electrical and plumbing work in other states",
          "Phil: 'We're not afraid to go after anything... we're going to be subbing it out, so it really doesn't make a difference'",
          "Would need to vet electrical and plumbing contractors in new areas",
          "For roofing in other states, already have vetted partnerships",
          "Biggest Competitor Insight: Largest government contractor is Japanese company doing $50M/year, also subbing everything out - 'just had the systems in place'"
        ]
      }
    ],
    actionItems: [
      {
        task: "Schedule consultant call for Monday or Tuesday (not Tuesday 10am) to discuss FWC bid feasibility",
        assignee: "Andy Suarez (EverPeakAI)",
        status: "pending"
      },
      {
        task: "Get consultant cost estimate for helping prepare FWC bid",
        assignee: "Andy Suarez (EverPeakAI)",
        status: "pending"
      },
      {
        task: "Send capability statement questions via email (10 questions listed)",
        assignee: "Andy Suarez (EverPeakAI)",
        status: "pending"
      },
      {
        task: "Share Harry Edelman's full research document and Excel file with 109 opportunities",
        assignee: "Andy Suarez (EverPeakAI)",
        status: "pending"
      },
      {
        task: "Process additional bid packages Blake will send (3-5 samples for dashboard)",
        assignee: "Andy Suarez (EverPeakAI)",
        status: "pending"
      },
      {
        task: "Ask Harry about multiple SDVOSB awards on same project",
        assignee: "Andy Suarez (EverPeakAI)",
        status: "pending"
      },
      {
        task: "Continue capability statement development (copy and design)",
        assignee: "Andy Suarez (EverPeakAI)",
        status: "pending"
      },
      {
        task: "Gather UEI number and CAGE code from SAM.gov registration",
        assignee: "Blake Harkcom & Phil Wright",
        status: "pending"
      },
      {
        task: "Answer 10 capability statement questions for Andy",
        assignee: "Blake Harkcom & Phil Wright",
        status: "pending"
      },
      {
        task: "Verify SAM.gov registration and SBA certification status",
        assignee: "Blake Harkcom & Phil Wright",
        status: "pending"
      },
      {
        task: "Add missing NAICS codes to SAM.gov",
        assignee: "Blake Harkcom & Phil Wright",
        status: "pending"
      },
      {
        task: "Contact surety company for bonding capacity letter",
        assignee: "Blake Harkcom & Phil Wright",
        status: "pending"
      },
      {
        task: "Select 2-3 target opportunities from Harry's top 5 list",
        assignee: "Blake Harkcom & Phil Wright",
        status: "pending"
      },
      {
        task: "Download solicitation packages and register for mandatory site visits",
        assignee: "Blake Harkcom & Phil Wright",
        status: "pending"
      },
      {
        task: "Send 3-5 additional bid package samples to Andy",
        assignee: "Blake Harkcom & Phil Wright",
        status: "pending"
      },
      {
        task: "Confirm availability for consultant calls next week",
        assignee: "Blake Harkcom & Phil Wright",
        status: "pending"
      }
    ],
    followUp: {
      date: "To be scheduled (Monday or Tuesday of following week)",
      time: "TBD (Not Tuesday 10am)",
      purpose: "Consultant call to discuss FWC bid feasibility and preparation support"
    },
    strategicTakeaways: [
      "30-day goal to become bid-ready with consultant support for FWC project",
      "Dashboard automation provides significant competitive advantage - Harry never seen opportunities presented this way",
      "Harry's 109 opportunities provide strong pipeline with 80-85% win probability on SDVOSB set-asides",
      "Focus on VA Medical Centers for statutory preference advantages",
      "Contract sweet spot: $100K-$500K range initially, scaling to $300K-$750K in Phase 2",
      "Geographic focus: Start in Florida, expand strategically to states without licensing barriers",
      "Building template library and processes for scale - learn from first bid, then systematize",
      "Phil enthusiastic about collaboration: 'I love all this stuff, bro. So just keep on doing. We trust you.'",
      "Largest competitor doing $50M/year by subbing everything - validation of C2C's strategy",
      "SDVOSB certification only matters at prime contractor level - subcontractor status irrelevant for set-asides"
    ],
    technicalNotes: [
      "Dashboard features demonstrated: Bid package breakdown tool with automatic PDF data extraction",
      "Auto-extracts: contract value, timeline, requirements, scope by division, mandatory checklist, contact info, risk assessment",
      "Document management: one-time vs project-specific with auto-population for future bids",
      "Harry's research: 109 opportunities identified, delivered in Excel file format",
      "Consultant comparison dashboard available showing strengths/weaknesses of three evaluated consultants",
      "White-label opportunity mentioned - competitor systems charge $10,000+ for similar capabilities",
      "Template package system suggested: pre-qualification package, license package, etc.",
      "Technical specification library to be built over time from bid packages (not upfront)",
      "Vendor management tool exists in dashboard but not prioritized yet",
      "Background check requirements flagged as critical for certain projects (FWC example)"
    ],
    decisions: [
      "Will submit actual bid on FWC project (not just attend meetings) if consultant can provide preparation support",
      "Need consultant to guide first bid preparation - Phil needs hand-holding through process",
      "Will build technical specification library over time from actual bids (not upfront investment)",
      "Decided against documenting subcontractor costs - too project-specific, will get quotes as needed",
      "Deferred CO relationship tracking and systematic outreach until after consultant training and first bid experience",
      "Deferred hiring VA/staff for CO management until more organized and consultant-trained",
      "Moving forward with both Harry Edelman (SDVOSB specialist) and David Altfeder (to be engaged)",
      "Will create template packages for commonly required document sets",
      "Geographic expansion strategy: Start Florida, expand to states without licensing barriers for specific work types",
      "Pricing strategy: Get quick quotes from contractors who want the work rather than maintaining cost database"
    ]
  },
  {
    id: 11,
    number: 11,
    date: "11/12/25",
    duration: "60 minutes",
    type: "Strategy Session (Harry Edelman) - 10:00 AM",
    status: "complete",
    attendees: {
      c2c: ["Blake Harkcom (Co-owner)"],
      external: ["Harry Edelman (Government Contracting Consultant)"]
    },
    purpose: "Strategy session with Harry Edelman to establish bid-readiness roadmap following SDVOSB certification. Meeting focused on transitioning from certification to active bidding phase with structured systems and consultant support.",
    keyDiscussionPoints: [
      {
        title: "Harry's Background & Expertise",
        items: [
          "Former U.S. Army officer with 10+ years federal contracting experience",
          "Specializes in SDVOSB, 8(a), and Women-Owned business development",
          "Experience helping veteran-owned businesses transition into government contracting"
        ]
      },
      {
        title: "Current Readiness Assessment",
        items: [
          "Documentation gaps identification needed",
          "SAM.gov registration status review",
          "Certification profiles evaluation",
          "Baseline assessment of C2C's bid-readiness"
        ]
      },
      {
        title: "Opportunity Identification Process",
        items: [
          "Filtering by SDVOSB eligibility requirements",
          "Florida/regional location prioritization",
          "Appropriate project size and scope matching",
          "Strategic opportunity selection criteria"
        ]
      },
      {
        title: "Relationship-Building Strategy",
        items: [
          "Contracting Officers (COs) relationship development emphasized as critical",
          "CO relationships as success multiplier",
          "Direct award potential through CO connections",
          "Long-term relationship management approach"
        ]
      },
      {
        title: "P-Win Framework",
        items: [
          "Probability to Win (P-Win) evaluation methodology",
          "Opportunity prioritization based on win likelihood",
          "Resource allocation strategy using P-Win scores",
          "Focusing efforts on winnable opportunities"
        ]
      },
      {
        title: "Dashboard & System Integration",
        items: [
          "Document management system requirements",
          "Bid tracking system needs",
          "Integration with existing tools discussion",
          "Workflow automation opportunities"
        ]
      }
    ],
    actionItems: [
      {
        task: "Organize and share all current documentation and registrations (SAM.gov, certifications, company profile)",
        assignee: "Blake Harkcom (C2C)",
        status: "pending"
      },
      {
        task: "Conduct initial opportunity analysis and provide summary report with specific bid recommendations",
        assignee: "Harry Edelman",
        status: "in-progress"
      },
      {
        task: "Deliver eligibility notes, links, and missing document requirements for each opportunity",
        assignee: "Harry Edelman",
        status: "pending"
      },
      {
        task: "Establish CO Contact Tracker system for relationship management",
        assignee: "C2C Team, EverPeakAI",
        status: "pending"
      },
      {
        task: "Schedule follow-up review meeting after Harry's initial analysis completion",
        assignee: "C2C Team, Harry Edelman",
        status: "pending"
      }
    ],
    followUp: {
      date: "To be scheduled",
      time: "TBD",
      purpose: "Review Harry's initial analysis report with recommended opportunities and prioritization guidance. Timeline targets: bid-ready within 30 days, first submissions within 60 days, first wins within 90 days."
    },
    strategicTakeaways: [
      "Start small with local/state bids before pursuing federal opportunities; need 5 successful projects with recommendations before federal level",
      "Quality over quantity: 5-10 well-qualified monthly bids outperform high-volume approaches",
      "Past performance is leverageable even from small completed jobs for building track record",
      "Relationships with COs can increase win rates by 40% and lead to direct awards",
      "Document readiness critical for rapid response when opportunities appear",
      "System should support transition from subcontracting to prime contracting as company grows"
    ],
    technicalNotes: [
      "Integration considerations between bid tracking dashboard and submission platforms (Florida Bid.Net, etc.)",
      "Document upload workflow from internal system to external bidding platforms needs streamlining",
      "AI automation potential for opportunity screening and compliance checking identified",
      "Front-load preparation hours before bid deadlines to avoid last-minute rushes"
    ],
    decisions: [
      "Approved Harry's involvement for initial discovery and opportunity analysis phase",
      "Agreed to prioritize bid-ready documentation completion before aggressive bidding",
      "Confirmed focus on relationship-building approach versus purely automated opportunity discovery",
      "Established consultant role as system reviewer and strategic advisor, not just proposal writer"
    ]
  },
  {
    id: 12,
    number: 12,
    date: "11/18/25",
    duration: "90 minutes",
    type: "Progress Review Meeting (Full Team) - 11:00 AM",
    status: "complete",
    attendees: {
      c2c: ["Phil Wright (Co-owner)", "Blake Harkcom (Co-owner)"],
      external: ["Andy Suarez (EverpeakAI)", "Matt (EverpeakAI)", "Brandon (Go High Level)", "Harry Edelman (Government Contracting Consultant)"]
    },
    purpose: "Progress review covering active bidding progress, critical dashboard data accuracy issues, and comprehensive voice agent implementation. Primary objectives: validate SDVOSB set-aside strategy, resolve RFP date discrepancies causing missed deadlines, and finalize 24/7 automated call handling system architecture. Voice agent ready for production deployment pending final approval with $4,500 setup fee waived.",
    keyDiscussionPoints: [
      {
        title: "Active Bids & Upcoming Opportunities",
        items: [
          "FWC project pre-bid meeting scheduled for tomorrow with roofer and electrician confirmed",
          "Strategy: building GC relationships and exploring subcontracting to 'make a little margin, get our feet wet'",
          "Goal: establishing government contracting history through strategic partnerships",
          "New Florida Department of Corrections roofing maintenance contract identified (IDIQ or multi-year structure)"
        ]
      },
      {
        title: "Documentation Status & Deadlines",
        items: [
          "Phil working on C2C past performance docs (deadline Nov 17-18)",
          "Electrician past performance received and processing",
          "Blake handling asbestos certification renewal with qualifier (must complete before Nov 30)",
          "Capability statement draft in progress awaiting additional C2C information"
        ]
      },
      {
        title: "Critical Dashboard Problems Identified",
        items: [
          "Dates showing incorrectly throughout system - past performance deadline showing Monday/Tuesday (Nov 18-19) instead of actual dates (Nov 17-18)",
          "Final submission showing December instead of November 26",
          "November 19 labeled Monday instead of Wednesday",
          "Root cause: RFPs modified by contracting offices every 6 hours during bid periods",
          "Solution required: cross-reference scraped data with originals, implement change tracking showing what changed when, add notifications for RFP modifications and new document uploads"
        ]
      },
      {
        title: "Voice Agent Architecture & Implementation",
        items: [
          "80% receptionist/20% qualifier role, target under 90 seconds per call, never oversells or gives technical advice",
          "Call flow: greeting → service identification (roofing, water damage, fire, mold, asbestos, demolition) → one question at a time (name, callback number, zip code, issue summary) → routing logic (East Florida→Blake, West Florida→Dave, by service type, billing→accounts) → confirmation with SMS to caller and internal team",
          "Built on Vapi platform at $0.12/minute, running in sandbox, ready to migrate to C2C's Vapi account",
          "$4,500 setup fee waived, ready for production deployment pending final approval"
        ]
      },
      {
        title: "Emergency Protocol Gap Analysis",
        items: [
          "No current 24/7 response system for water damage emergencies (2 AM active leaks)",
          "Three options evaluated: (1) SMS+web chat handoff where AI collects info, sends SMS link to caller for chat widget, notifies on-call team; (2) on-call rotation with direct routing and escalation; (3) round-robin transfer calling designated numbers sequentially",
          "Team consensus: start simple routing most calls to Brandon, collect data from first 50-100 calls, analyze patterns before over-engineering",
          "Key principle established: 'Someone calling as a new customer - we can't just take a message or we'll lose them'"
        ]
      },
      {
        title: "Strategic Confirmation & Expansion",
        items: [
          "SBA 'Coffee and Contracting' session reinforced SDVOSB set-asides as best path forward",
          "Blake exploring other states for asbestos/mold work where Florida licenses may not apply",
          "Quality over quantity approach: 5-10 qualified monthly bids with high win probability beats high-volume low-quality spray-and-pray"
        ]
      }
    ],
    actionItems: [
      {
        task: "Complete past performance documentation by Nov 17-18 deadline",
        assignee: "Phil Wright",
        status: "pending"
      },
      {
        task: "Finalize capability statement information for draft Harry is reviewing",
        assignee: "Phil Wright",
        status: "pending"
      },
      {
        task: "Confirm phone numbers to keep/replace - main 844-4C2C-DRY is priority to avoid IP phone system complications",
        assignee: "Phil Wright",
        status: "pending"
      },
      {
        task: "Attend FWC pre-bid meeting tomorrow",
        assignee: "Phil Wright",
        status: "pending"
      },
      {
        task: "Provide final approval for voice agent production deployment",
        assignee: "Phil Wright",
        status: "pending"
      },
      {
        task: "Complete asbestos certification renewal with qualifier before November 30 deadline",
        assignee: "Blake Harkcom",
        status: "pending"
      },
      {
        task: "Research out-of-state SDVOSB opportunities in states where Florida-specific licenses aren't required for asbestos/mold remediation work",
        assignee: "Blake Harkcom",
        status: "pending"
      },
      {
        task: "Fix all dashboard date discrepancies immediately - correct Nov 19 to Wednesday, fix deadline months",
        assignee: "Andy/Matt (EverpeakAI)",
        status: "pending"
      },
      {
        task: "Implement date change tracking system with audit trail showing original vs updated RFP dates",
        assignee: "Andy/Matt (EverpeakAI)",
        status: "pending"
      },
      {
        task: "Add notifications for any RFP modifications or new document uploads",
        assignee: "Andy/Matt (EverpeakAI)",
        status: "pending"
      },
      {
        task: "Send access links to voice agent dashboard for testing",
        assignee: "Andy/Matt (EverpeakAI)",
        status: "pending"
      },
      {
        task: "Forward capability statement draft to Harry for consultant review",
        assignee: "Andy/Matt (EverpeakAI)",
        status: "pending"
      },
      {
        task: "Set up $500/month subscription payment link",
        assignee: "Andy/Matt (EverpeakAI)",
        status: "pending"
      },
      {
        task: "Coordinate with Brandon on Go High Level CRM integration",
        assignee: "Andy/Matt (EverpeakAI)",
        status: "pending"
      },
      {
        task: "Prepare Quench sub-account setup (sister company)",
        assignee: "Andy/Matt (EverpeakAI)",
        status: "pending"
      },
      {
        task: "Create change request form for voice agent updates so C2C can submit changes without editing Vapi logic directly",
        assignee: "Andy/Matt (EverpeakAI)",
        status: "pending"
      },
      {
        task: "Provide Go High Level access credentials to development team for integration",
        assignee: "Brandon",
        status: "pending"
      },
      {
        task: "Share Guardian tracking system details for upcoming widget discussion meeting",
        assignee: "Brandon",
        status: "pending"
      },
      {
        task: "Review existing SMS/email automation workflows to ensure compatibility with voice agent call logging and lead capture",
        assignee: "Brandon",
        status: "pending"
      },
      {
        task: "Review new Florida Department of Corrections roofing maintenance contract specifications",
        assignee: "Harry Edelman",
        status: "pending"
      },
      {
        task: "Advise on whether current past performance documentation is sufficient for upcoming bids",
        assignee: "Harry Edelman",
        status: "pending"
      }
    ],
    followUp: {
      date: "To be scheduled (90 days after voice agent deployment)",
      time: "TBD",
      purpose: "90-day check-in after voice agent Phase 1 deployment and Phase 2 optimization. Review actual usage data, adjust pricing based on call volume metrics, optimize routing based on real patterns, evaluate emergency protocol effectiveness, and determine if C2C takes over internal management or continues extended partnership."
    },
    strategicTakeaways: [
      "SDVOSB set-asides confirmed as primary competitive differentiator and winning strategy - automatic preference on federal contracts plus exclusive access to veteran set-aside opportunities where C2C can win by being only qualified bidder",
      "Build government contracting history first through state/local contracts and subcontracting relationships (like FWC) before pursuing larger federal opportunities",
      "Quality over quantity approach: 5-10 qualified monthly bids with high win probability beats high-volume low-quality spray-and-pray",
      "Speed to lead competitive advantage: voice agent provides 24/7 professional response versus competitors' business-hours-only availability",
      "Tomorrow's FWC meeting about networking and relationship building, not just winning that specific bid - making connections with GCs opens subcontracting doors",
      "Foundation before automation philosophy: understand actual call patterns from first 50-100 calls before over-engineering routing complexity",
      "System designed for eventual C2C ownership - all SOPs and documentation provided, training available, client can take over internal management after 90-day optimization period",
      "Phil's enthusiastic endorsement: focus remains on bid readiness while simultaneously deploying operational automation for competitive advantage"
    ],
    technicalNotes: [
      "Voice agent built on Vapi platform (previously called Retail), $0.12/minute direct cost paid to Vapi with no markup",
      "Currently in sandbox environment with two test numbers active, ready to migrate to C2C's Vapi account for production",
      "Integration points: Go High Level CRM for lead management, SMS notifications to internal team and clients, transcript logging to Google Sheets with potential direct CRM logging",
      "Phone number strategy: keep main 844-4C2C-DRY number (priority), other numbers can be replaced/updated - rationale is faster implementation by avoiding legacy IP phone system integration complications",
      "Administrative interface allows easy employee addition via simple dashboard form (name, region, phone, role) without editing Vapi logic - example: currently East Florida (Blake), West Florida (Dave), can easily add North Florida (Joey) just by updating form",
      "Agent knowledge base includes service descriptions, regional coverage areas, insurance process explanations, company background - expandable to any frequently explained topics to reduce repetitive conversations",
      "Success metrics/KPIs defined: 100% call answer rate (no missed opportunities), 90%+ routing accuracy (right person/department), under 90-second call duration (efficient gathering), 90%+ single question compliance (clear, non-confusing), high caller satisfaction (professional experience)",
      "Errors automatically logged in Slack for quality assurance, regular transcript review, continuous prompt refinement, monthly performance review",
      "Dashboard requires immediate fixes: implement cross-referencing of scraped data with original RFP sources, create audit trail showing date changes with timestamps, add notification system for when contracting offices modify RFPs or upload new documents during bid period",
      "Separate clarification: Guardian system captures search intent data (people searching for roofers/mitigation), voice agent handles inbound calls - different systems, different purposes, both feed into Go High Level for unified lead management"
    ],
    decisions: [
      "Voice agent approved for production deployment with $4,500 setup fee waived",
      "Emergency routing will start simple with Brandon as primary contact, analyze first 50-100 calls before optimization",
      "Main phone number 844-4C2C-DRY will be kept to avoid IP phone system complications",
      "90-day optimization period established before potential handover to C2C for internal management"
    ]
  }
];

export const pendingMeetings: FollowUpMeeting[] = [];

export const keyContacts: Contact[] = [
  {
    name: "Justin Miller",
    role: "Platform Advisor & Account Manager",
    phone: "(727) 287-9983",
    email: "justin@governmentservicesexchange.com",
    company: "GovExpert/Government Services Exchange",
    services: "Platform training, bid vetting, marketing templates, networking guidance",
    availability: "On-call during trial, ongoing support"
  },
  {
    name: "Andy Suarez",
    role: "Automation Developer & Project Lead",
    email: "andy@everpeakai.com",
    company: "EverpeakAI",
    services: "Custom automation development, N8N workflows, system integration"
  },
  {
    name: "Phil Wright",
    role: "Partner/Primary Decision Maker",
    email: "support@c2crestore.com",
    company: "C2C Restoration"
  },
  {
    name: "Blake Harkcom",
    role: "Partner/Veteran Owner (SDVOSB)",
    email: "blake@c2crestore.com",
    company: "C2C Restoration"
  },
  {
    name: "David Altfeder",
    role: "RFP/Government Proposal Consultant",
    email: "altfeder@pobox.com",
    company: "Independent Consultant",
    services: "Proposal development, compliance scoring, capability statement creation, strategic consultation, manual bid qualification",
    availability: "Flexible schedule, next meeting October 28 at 4:00 PM"
  },
  {
    name: "Bertram Imo",
    role: "Government Contracting Consultant - Bid Sourcing Specialist",
    email: "TBD",
    company: "Independent Consultant",
    services: "SAM.gov opportunity search and filtering, bid tracking spreadsheets, solicitation identification by NAICS code and set-aside type, recorded workflow demonstrations, contractor outreach templates",
    availability: "Video demo pending review, meeting scheduled post-demo evaluation"
  },
  {
    name: "Harry Edelman",
    role: "SDVOSB Specialist & Volume System Builder",
    email: "TBD",
    company: "Independent Consultant (Arlington, VA)",
    services: "SAM.gov Power User Guides, bid tracking templates, bid/no-bid decision matrices, automation-friendly workflow design (Make.com, Clay compatible), SDVOSB-focused system architecture",
    availability: "13-17 hour fast engagement model, foundation layer delivery in 30-60 days"
  }
];

export const completedDocuments: DocumentItem[] = [
  { name: "GovExpert training recording (October 10 - 43 minutes)", completed: true },
  { name: "Discovery call recording (October 21 - 26 minutes)", completed: true },
  { name: "SOP for SAM.gov and GovExpert usage", completed: true },
  { name: "Developer brief for Hugh (N8N developer)", completed: true },
  { name: "Strategic overview document", completed: true },
  { name: "Competitive intelligence report", completed: true },
  { name: "NAICS codes summary", completed: true },
  { name: "3-Phase approach plan", completed: true },
  { name: "Proposal presentation recording (October 28 - 56 minutes)", completed: true },
  { name: "Custom dashboard portal (password protected)", completed: true },
  { name: "Competitive intelligence reports (Gov Expert)", completed: true },
  { name: "Consultant profiles and recommendations", completed: true },
  { name: "Three-tier service package proposal", completed: true }
];

export const neededDocuments: DocumentItem[] = [
  { name: "Capability statement (HIGHEST PRIORITY - Required for all bidding)", completed: false },
  { name: "Sample bid packages (4-5 for analysis)", completed: false },
  { name: "Email templates for contracting officer outreach", completed: false },
  { name: "SF-1442 form templates", completed: false },
  { name: "Wage determination acknowledgment templates", completed: false },
  { name: "Certifications package (non-collusion, debarment, drug-free, EEO)", completed: false },
  { name: "PowerPoint company overview for meetings", completed: false },
  { name: "Professional business cards", completed: false },
  { name: "Leave-behind marketing materials", completed: false }
];

export const strategicPriorities = {
  immediate: [
    "Internal decision on package selection (Foundation/Launch/Elite) - Due November 1",
    "Kickoff meeting scheduling (determine timing: this week/next/post-holidays)",
    "Dashboard portal review by Phil and Blake",
    "Complete capability statement (absolute first priority for engagement)",
    "Discovery session with David Altfeder (November 4, 4:00 PM)",
    "Manual opportunity search and qualification process documentation",
    "Gather company information for proposals (past performance, qualifications, certifications)",
    "Research additional certification opportunities (women-owned, minority-owned)",
    "Finalize NAICS code list and filtering strategy with David",
    "Payment structure finalization"
  ],
  phase1: [
    "Develop 2-3 initial quality proposals (establish template foundation)",
    "Create reusable content library (company background, qualifications, safety, etc.)",
    "Build proposal template system with project-specific variables",
    "Document proven proposal development workflow",
    "Establish weekly consultation cadence with David",
    "Manual opportunity qualification and prioritization process",
    "Validate win rate assumptions and refine approach"
  ],
  longTerm: [
    "Portal operational with expert-guided intelligence",
    "Automated opportunity discovery with intelligent qualification",
    "Template library integrated with content management",
    "Consistent 5-10 quality proposals per month",
    "Target 10-25% win rate (4-5 submissions per win)",
    "First contract awards and successful project execution",
    "Expansion to additional states and NAICS codes",
    "Proven subcontractor network and partnerships",
    "Scalable, repeatable bidding process with competitive technology advantage"
  ]
};
