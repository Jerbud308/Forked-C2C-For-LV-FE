import harryPhoto from '@/assets/consultants/harry-edelman.webp';
import davidPhoto from '@/assets/consultants/david-altfeder.webp';

export interface ConsultantDeliverable {
  id: string;
  consultantName: string;
  consultantTitle: string;
  consultantPhoto: string;
  deliveryDate: string;
  status: 'completed' | 'in-progress' | 'upcoming';
  projectTitle: string;
  description: string;
  keyDeliverables: string[];
  meetingReference?: number;
  tags: string[];
}

export const deliverables: ConsultantDeliverable[] = [
  {
    id: 'harry-edelman-strategic-report',
    consultantName: 'Harry Edelman',
    consultantTitle: 'SDVOSB Strategic Advisor',
    consultantPhoto: harryPhoto,
    deliveryDate: 'November 2025',
    status: 'completed',
    projectTitle: 'Federal Contracting Intelligence Brief & Strategic Roadmap',
    description: 'Comprehensive market analysis identifying 109 active federal opportunities worth $125-150M, with strategic recommendations for SDVOSB market entry and growth.',
    keyDeliverables: [
      'Executive Market Snapshot (109 Active Opportunities)',
      'Top 5 Immediate Opportunities Analysis',
      'Opportunity Breakdown by Value & Strategic Fit',
      'Geographic Intelligence & Targeting Strategy',
      'Critical Readiness Gaps Assessment',
      '30-60-90 Day Implementation Roadmap',
      'Expert Strategic Insights & Best Practices',
      'Financial Projections & Win Rate Analysis'
    ],
    meetingReference: 1,
    tags: ['Market Analysis', 'SDVOSB Strategy', 'Opportunity Intelligence', 'Roadmap']
  },
  {
    id: 'david-altfeder-bidding-playbook',
    consultantName: 'David Altfeder',
    consultantTitle: 'Government Contracts Consultant',
    consultantPhoto: davidPhoto,
    deliveryDate: 'November 2025',
    status: 'completed',
    projectTitle: 'SDVOSB Bidding Process Playbook & Opportunity Triage System',
    description: 'Comprehensive 5-phase bid management framework designed to transform C2C from "certified" to "submitting" on high-quality state/local opportunities. Includes tactical workflows, decision matrices, and automation roadmap.',
    keyDeliverables: [
      '5-Phase Bid Management Lifecycle Framework',
      'Bid-Ready Sprint & Showstopper Prerequisites',
      'Go/No-Go Decision Matrix & Filtering System',
      '7-Day Proposal Production Timeline',
      'Daily Discovery & Filtering Workflow (15-min ritual)',
      'Opportunity Pipeline Tracker Template',
      'Post-Submission Lifecycle Management',
      'Automation Roadmap & 4-Week Action Plan'
    ],
    tags: ['Bid Management', 'Process Framework', 'Opportunity Triage', 'SDVOSB Strategy']
  }
];
