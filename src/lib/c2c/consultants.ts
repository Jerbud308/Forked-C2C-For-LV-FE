import davidPhoto from '@/assets/consultants/david-altfeder.webp';
import richardPhoto from '@/assets/consultants/richard-p.jpeg';
import maryPhoto from '@/assets/consultants/mary-m.webp';
import harryPhoto from '@/assets/consultants/harry-edelman.webp';
import joshuaPhoto from '@/assets/consultants/joshua-l.webp';

export interface ConsultantProfile {
  id: string;
  name: string;
  nickname: string;
  photo: string;
  jobSuccess: string;
  status: string;
  location: string;
  specialty: string;
  coreStrengths: string[];
  bestFor: string;
  fullDescription: string;
  notRecommended?: boolean;
  pdfUrl: string;
}

export const consultants: ConsultantProfile[] = [
  {
    id: 'david-altfeder',
    name: 'David Altfeder',
    nickname: 'The Fast Executor',
    photo: davidPhoto,
    jobSuccess: '98%',
    status: 'Top Rated Plus',
    location: 'Orlando, FL (EST)',
    specialty: 'Speed Specialist & Template Builder',
    coreStrengths: [
      'Delivers capability statements in days, not weeks',
      'Creates reusable templates you keep forever',
      'Teaching approach - trains your team while executing',
      'Construction/restoration industry experience'
    ],
    bestFor: 'Getting started fast - First 2-3 months building foundation',
    fullDescription: 'David specializes in rapid execution and building reusable frameworks. He moves fast, delivers templates, and teaches your team best practices while implementing. Perfect for companies that need to submit their first bid within 30-60 days.',
    pdfUrl: '/c2c/consultants/david-altfeder.pdf'
  },
  {
    id: 'richard-p',
    name: 'Richard P.',
    nickname: 'The Systems Architect',
    photo: richardPhoto,
    jobSuccess: '100%',
    status: 'Top Rated Plus',
    location: 'Location not specified',
    specialty: 'SAM.gov Workflow Expert & Automation Specialist',
    coreStrengths: [
      'SAM.gov workflow and automation specialist',
      'Designs systems for 5-10 bids/month volume',
      'Perfect track record - 100% job success rate',
      'Builds sustainable, scalable processes'
    ],
    bestFor: 'Long-term system building - Creating automated bidding machine',
    fullDescription: 'Richard designs the "what" that Andy\'s team can automate. He builds repeatable SAM.gov workflows, decision frameworks, and volume bidding systems. Integrates beautifully with custom automation. Only candidate who explicitly addresses your SAM.gov workflow challenge.',
    pdfUrl: '/c2c/consultants/richard-p.pdf'
  },
  {
    id: 'mary-m',
    name: 'Mary M.',
    nickname: 'The Proposal Perfectionist',
    photo: maryPhoto,
    jobSuccess: '100%',
    status: 'Top Rated Plus',
    location: 'Raleigh, NC (EST)',
    specialty: 'Proposal Director (Shipley Method Certified)',
    coreStrengths: [
      '90+ proposals completed in 2023-2024',
      'Never missed a deadline in her career',
      'Full compliance expert - no disqualifications',
      'Minimal client effort required - works with bullets or builds from scratch'
    ],
    bestFor: 'High-value bids ($500K+) - Your insurance policy for must-win contracts',
    fullDescription: 'Mary is your quality insurance for high-stakes proposals. Shipley Method certified, currently Proposal Director for Federal IT firm. Use strategically for complex RFPs and large opportunities where win rate matters more than cost. Not for routine bids.',
    pdfUrl: '/c2c/consultants/mary-m.pdf'
  },
  {
    id: 'harry-edelman',
    name: 'Harry Edelman',
    nickname: 'The Process Architect',
    photo: harryPhoto,
    jobSuccess: '99%',
    status: 'Top Rated',
    location: 'Arlington, VA (DMV advantage)',
    specialty: 'SDVOSB Specialist & Volume System Builder',
    coreStrengths: [
      'Supported $65M+ in successful federal submissions',
      'Designs weekly workflows for 5-10 bids/month (your exact goal)',
      'Quick deployment: 13-17 hour engagement model',
      'Automation-friendly (Make.com, Clay, custom tools)'
    ],
    bestFor: 'Foundation layer first - System blueprint delivered in 30-60 days',
    fullDescription: 'Harry defines the automation requirements that Andy\'s team builds. SDVOSB specialist who creates SAM.gov Power User Guides, tracking templates, and bid/no-bid decision matrices. Fast engagement model with concrete deliverables in 13-17 hours.',
    pdfUrl: '/c2c/consultants/harry-edelman.pdf'
  },
  {
    id: 'joshua-l',
    name: 'Joshua L.',
    nickname: 'The Enterprise Consultant',
    photo: joshuaPhoto,
    jobSuccess: '98%',
    status: 'Top Rated Plus',
    location: 'Austin, TX (CST)',
    specialty: 'Large-scale enterprise consulting',
    coreStrengths: [
      'Former Global Business Officer for major organization',
      'Secured $25M+ from governments worldwide',
      'Elite credentials and certifications',
      'Enterprise-level expertise and experience'
    ],
    bestFor: 'Large enterprises only - NOT suitable for small business growth',
    fullDescription: 'High-caliber consultant with impressive credentials, but cost escalation (19% every 3 months) makes him unsuitable for small business growth. Rate would reach $151/hr after one year. Poor value proposition.',
    notRecommended: true,
    pdfUrl: '/c2c/consultants/joshua-l.pdf'
  }
];
