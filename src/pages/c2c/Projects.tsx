import { DashboardLayout } from '@/components/c2c/DashboardLayout';
import { ProjectSection } from '@/components/c2c/ProjectSection';
import { PhaseCard } from '@/components/c2c/PhaseCard';
import { RiskCard } from '@/components/c2c/RiskCard';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { 
  Briefcase, 
  Building2, 
  Target, 
  AlertTriangle, 
  Lightbulb, 
  Map,
  Settings,
  BarChart3,
  Shield,
  Users,
  CheckCircle2,
  TrendingUp,
  FileText,
  ExternalLink,
  Calendar,
  Zap
} from 'lucide-react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

const PROJECT_OVERVIEW = {
  name: 'Government Contracting Automation Project',
  tagline: 'Building a repeatable automation system for 5-10 qualified bids per month',
  startDate: 'October 2025',
  targetCompletion: 'Week 16 (Feb 2026)',
  bidsSubmitted: 0,
  currentPhase: 'Readiness Sprint: Documentation + Bid Review',
};

const PHASES = [
  {
    id: 0,
    name: 'Readiness Sprint: Documentation + Bid Review',
    weeks: '1-2',
    status: 'in-progress' as const,
    objective: 'Complete all compliance documents and manually analyze 10 top bids to shortlist 5 high-potential opportunities for scoping.',
    milestones: [
      'Week 1: Capability statement, company info library, personnel resumes, first 2 past performance write-ups',
      'Week 2: Complete past performance portfolio (3-5 projects), technical spec library, bid templates',
    ],
    deliverables: [
      'Professional capability statement',
      'Company information library',
      'Past performance portfolio (3-5 projects)',
      'Technical specification library',
      'Bid response templates',
      'Key personnel resumes',
      'Safety & quality documentation',
      'Bid decision matrix',
      'Subcontractor database structure',
      'Contracting officer outreach materials',
    ],
    team: [
      'Blake & Phil (Full participation)',
      'Professional Consultant (Full time)',
      'Andy (AI Architect & Project Manager)',
      'Designated team members',
    ],
    successCriteria: [
      'All documents professional quality and government-contract ready',
      'Capability statement approved',
      'Past performance portfolio complete with verifiable references',
      'C2C can respond to any relevant solicitation with confidence',
    ],
  },
  {
    id: 1,
    name: 'Phase 1 Foundation',
    weeks: '3-6',
    status: 'upcoming' as const,
    objective: 'Deploy automated opportunity discovery and tracking while beginning to submit actual bids',
    milestones: [
      'Week 3: SAM.gov integration and data extraction operational',
      'Week 4: Change detection and notification system live',
      'Week 5: Tracking spreadsheet automated, first bid submitted with consultant',
      'Week 6: System refinement, 2-3 bids in progress with Andy shadowing',
    ],
    deliverables: [
      'Automated opportunity discovery workflow',
      'Daily email digest system',
      'Change monitoring and alerts',
      'Organized tracking spreadsheet',
      'Document download automation',
      'Initial documentation and training materials',
      '2-4 actual bids submitted (with consultant guidance)',
    ],
    team: [
      'N8N Developer (Lead)',
      'AI/Automation Specialist',
      'Project Manager',
      'Professional Consultant (Bid guidance)',
      'Andy (AI Architect & Project Manager)',
    ],
    successCriteria: [
      '100% capture of relevant opportunities from SAM.gov',
      '<6 hour delay in detecting new opportunities',
      '<1 hour delay in detecting updates',
      '90%+ accuracy in key information extraction',
      '2-4 high-quality bids submitted',
    ],
  },
  {
    id: 2,
    name: 'Phase 2 Intelligent Analysis',
    weeks: '7-12',
    status: 'upcoming' as const,
    objective: 'Add AI-powered analysis to dramatically reduce bid preparation time',
    milestones: [
      'Weeks 7-8: AI document analysis system operational',
      'Weeks 9-10: Knowledge management database deployed',
      'Weeks 11-12: Capability matching and scoring system live',
    ],
    deliverables: [
      'AI-powered bid package analysis',
      'Compliance checklist generator',
      'Technical specification library integrated',
      'Template management system',
      'Capability scoring engine',
      'Basic approval workflow',
      '8-12 bids submitted during this phase',
    ],
    team: [
      'N8N Developer',
      'AI Engineer',
      'Front-end Developer (Dashboard)',
      'Project Manager',
      'Consultant (Reduced, advisory only)',
      'Andy (AI Architect & Project Manager)',
    ],
    successCriteria: [
      '50% reduction in bid preparation time',
      '90%+ accuracy in requirement extraction',
      '80% accuracy in go/no-go recommendations',
      'Andy successfully leading bid preparation',
      '8-12 high-quality bids submitted',
    ],
  },
  {
    id: 3,
    name: 'Phase 3 Full Lifecycle',
    weeks: '13-16',
    status: 'upcoming' as const,
    objective: 'Complete the platform with proposal generation and full automation',
    milestones: [
      'Week 13: Proposal generation system operational',
      'Week 14: Contract management module deployed',
      'Week 15: Advanced integrations and analytics',
      'Week 16: Polish, optimization, and final training',
    ],
    deliverables: [
      'AI proposal drafting system',
      'Contract management database',
      'Past performance tracking system',
      'Subcontractor management system',
      'Advanced analytics dashboard',
      'Document generation automation',
      'Review workflow system',
      '10-15 bids submitted during this phase',
    ],
    team: [
      'N8N Developer',
      'AI Engineer',
      'Full-stack Developer',
      'DevOps/Security',
      'Project Manager',
      'Andy (AI Architect & Project Manager)',
      'Consultant (As-needed only)',
    ],
    successCriteria: [
      '80% of administrative work automated',
      '75% reduction in bid prep time',
      'Contract tracking preventing missed deadlines',
      'C2C submitting 10+ bids per month consistently',
      'Complete independence for standard bids',
    ],
  },
];

const TECHNICAL_RISKS = [
  {
    name: 'SAM.gov blocks automated access',
    likelihood: 'Medium' as const,
    impact: 'High' as const,
    mitigation: 'Use rate limiting; investigate API vs. scraping; have manual backup process',
  },
  {
    name: 'PDF parsing accuracy issues',
    likelihood: 'Medium' as const,
    impact: 'Medium' as const,
    mitigation: 'Test with 20+ real bid packages; build confidence scoring; flag unclear extractions for manual review',
  },
  {
    name: 'State/local portal fragmentation',
    likelihood: 'High' as const,
    impact: 'Medium' as const,
    mitigation: 'Start federal-only (Phase 1); add state portals incrementally in Phase 2',
  },
  {
    name: 'AI hallucination in bid analysis',
    likelihood: 'Medium' as const,
    impact: 'High' as const,
    mitigation: 'Human-in-the-loop for all AI outputs; never auto-submit without review; build validation checks',
  },
  {
    name: 'Aggressive timeline slips',
    likelihood: 'Medium' as const,
    impact: 'High' as const,
    mitigation: 'Q4 holidays already factored into 4-month timeline; daily standups; clear milestone tracking',
  },
];

const BUSINESS_RISKS = [
  {
    name: 'Readiness sprint incomplete in 2 weeks',
    likelihood: 'Medium' as const,
    impact: 'Critical' as const,
    mitigation: 'Dedicate full team attention; consultant support; daily progress reviews; extension to Week 3 if absolutely necessary',
  },
  {
    name: 'Andy learning curve steeper than expected',
    likelihood: 'Medium' as const,
    impact: 'Medium' as const,
    mitigation: 'Extended consultant shadowing period; detailed documentation; recorded training sessions',
  },
  {
    name: 'Team overwhelmed by pace',
    likelihood: 'Medium' as const,
    impact: 'Medium' as const,
    mitigation: 'Clear phase gates; celebrate milestones; consultant support buffer; realistic expectations',
  },
  {
    name: 'Q4 holiday disruptions',
    likelihood: 'High' as const,
    impact: 'Low' as const,
    mitigation: 'Already factored into 4-month timeline; plan around known holidays; flexible work arrangements',
  },
];

const TECH_STACK = {
  phase1: [
    { name: 'N8N', description: 'Workflow automation & orchestration' },
    { name: 'PostgreSQL/Airtable', description: 'Structured opportunity data' },
    { name: 'Google Drive API', description: 'Centralized file management' },
    { name: 'SendGrid', description: 'Email notifications' },
  ],
  phase2: [
    { name: 'Claude API / GPT-4', description: 'Document analysis & extraction' },
    { name: 'PyMuPDF', description: 'PDF parsing & text extraction' },
    { name: 'Pinecone/ChromaDB', description: 'Vector search for specs' },
    { name: 'Notion API', description: 'Knowledge base' },
  ],
  phase3: [
    { name: 'Metabase/Grafana', description: 'Analytics & BI' },
    { name: 'Next.js + React', description: 'Professional web interface' },
    { name: 'AWS/DigitalOcean', description: 'Production hosting' },
    { name: 'Carbone.io', description: 'Document generation' },
  ],
};

const PRODUCT_DOCUMENTS = [
  {
    id: 1,
    name: 'Executive Summary',
    description: 'Strategic roadmap and approach overview',
    path: '/c2c/documents/executive-summary.pdf',
  },
  {
    id: 2,
    name: 'Week 1 Quick Start Checklist',
    description: 'Day-by-day action items for launch',
    path: '/c2c/documents/week-1-quick-start-checklist.pdf',
  },
  {
    id: 3,
    name: '30-Day Execution Plan',
    description: 'Complete 4-week implementation timeline',
    path: '/c2c/documents/30-day-execution-plan.pdf',
  },
];

export default function Projects() {
  return (
    <DashboardLayout activePage="projects">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-[#0A2240] to-[#1e3a8a] rounded-lg p-8 mb-8 text-white shadow-xl">
        <div className="flex items-start justify-between mb-6">
          <div className="flex-1">
            <h1 className="text-4xl font-bold mb-2">{PROJECT_OVERVIEW.name}</h1>
            <p className="text-xl text-white/90 mb-1">{PROJECT_OVERVIEW.tagline}</p>
            <p className="text-sm text-white/70 mb-4">
              Your complete project roadmap and implementation strategy
            </p>
            <div className="flex flex-wrap gap-2">
              <Badge className="bg-green-500 text-white border-green-400">
                🎯 SDVOSB Certified
              </Badge>
              <Badge className="bg-blue-500 text-white border-blue-400">
                ⚡ 4-Month Timeline
              </Badge>
              <Badge className="bg-purple-500 text-white border-purple-400">
                🤖 AI-Powered
              </Badge>
              <Badge className="bg-orange-500 text-white border-orange-400">
                ✅ Phase 0 Active
              </Badge>
            </div>
          </div>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Card className="bg-white/10 border-white/20 p-4">
            <div className="text-sm text-white/80 mb-1">Start Date</div>
            <div className="text-lg font-bold text-white">{PROJECT_OVERVIEW.startDate}</div>
          </Card>
          <Card className="bg-white/10 border-white/20 p-4">
            <div className="text-sm text-white/80 mb-1">Target Completion</div>
            <div className="text-lg font-bold text-white">{PROJECT_OVERVIEW.targetCompletion}</div>
          </Card>
          <Card className="bg-white/10 border-white/20 p-4">
            <div className="text-sm text-white/80 mb-1">Bids Submitted</div>
            <div className="text-lg font-bold text-white">{PROJECT_OVERVIEW.bidsSubmitted}</div>
          </Card>
          <Card className="bg-white/10 border-white/20 p-4">
            <div className="text-sm text-white/80 mb-1">Current Phase</div>
            <div className="text-lg font-bold text-white">{PROJECT_OVERVIEW.currentPhase}</div>
          </Card>
        </div>
      </div>

      {/* Strategy In One Page */}
      <div className="bg-gradient-to-br from-[#0A2240] via-[#1e3a8a] to-[#0A2240] rounded-lg p-8 mb-8 shadow-2xl border border-[#FF6B1A]/30">
        <h2 className="text-3xl font-bold text-white mb-6 text-center flex items-center justify-center gap-3">
          📋 THE STRATEGY IN ONE PAGE
        </h2>
        
        {/* Strategy Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {/* THE GOAL */}
          <Card className="bg-white/10 backdrop-blur-sm border-white/20 p-5 hover:bg-white/15 transition-all hover:border-[#FF6B1A]/50">
            <div className="flex items-center gap-2 mb-3">
              <div className="bg-[#FF6B1A] p-2 rounded-lg">
                <Target className="h-5 w-5 text-white" />
              </div>
              <h3 className="font-bold text-white text-lg">THE GOAL</h3>
            </div>
            <p className="text-white/90 text-sm leading-relaxed">
              Submit 2-3 high-quality state/local bids within 30 days, win first contract within 90 days.
            </p>
          </Card>

          {/* THE APPROACH */}
          <Card className="bg-white/10 backdrop-blur-sm border-white/20 p-5 hover:bg-white/15 transition-all hover:border-[#FF6B1A]/50">
            <div className="flex items-center gap-2 mb-3">
              <div className="bg-[#FF6B1A] p-2 rounded-lg">
                <Zap className="h-5 w-5 text-white" />
              </div>
              <h3 className="font-bold text-white text-lg">THE APPROACH</h3>
            </div>
            <div className="text-white/90 text-sm leading-relaxed space-y-1">
              <p className="font-semibold text-white mb-1">Three Parallel Tracks:</p>
              <p>• <span className="font-medium">Document Creation:</span> Build bid-eligibility documents</p>
              <p>• <span className="font-medium">Opportunity Selection:</span> Find and score Florida opportunities</p>
              <p>• <span className="font-medium">MVP Discovery:</span> Document manual workflow</p>
            </div>
          </Card>

          {/* THE FOCUS */}
          <Card className="bg-white/10 backdrop-blur-sm border-white/20 p-5 hover:bg-white/15 transition-all hover:border-[#FF6B1A]/50">
            <div className="flex items-center gap-2 mb-3">
              <div className="bg-[#FF6B1A] p-2 rounded-lg">
                <TrendingUp className="h-5 w-5 text-white" />
              </div>
              <h3 className="font-bold text-white text-lg">THE FOCUS</h3>
            </div>
            <div className="text-white/90 text-sm leading-relaxed space-y-2">
              <div>
                <p className="font-semibold text-white">State/Local First (70%):</p>
                <p className="text-xs text-white/80">• Easier wins, less competition<br/>• Build past performance<br/>• Use VBE certification</p>
              </div>
              <div>
                <p className="font-semibold text-white">Federal SDVOSB (30%):</p>
                <p className="text-xs text-white/80">• Cherry-pick easy set-asides<br/>• Small contracts ($50K-$250K)</p>
              </div>
            </div>
          </Card>

          {/* THE TIMELINE */}
          <Card className="bg-white/10 backdrop-blur-sm border-white/20 p-5 hover:bg-white/15 transition-all hover:border-[#FF6B1A]/50">
            <div className="flex items-center gap-2 mb-3">
              <div className="bg-[#FF6B1A] p-2 rounded-lg">
                <Calendar className="h-5 w-5 text-white" />
              </div>
              <h3 className="font-bold text-white text-lg">THE TIMELINE</h3>
            </div>
            <div className="text-white/90 text-sm leading-relaxed space-y-1">
              <p>• <span className="font-medium">Week 1:</span> Foundation</p>
              <p>• <span className="font-medium">Week 2:</span> Selection</p>
              <p>• <span className="font-medium">Week 3:</span> Preparation</p>
              <p>• <span className="font-medium">Week 4:</span> Submission (2-3 bids)</p>
            </div>
          </Card>
        </div>

        {/* THE TEAM */}
        <Card className="bg-white/10 backdrop-blur-sm border-white/20 p-5 mb-6">
          <div className="flex items-center gap-2 mb-3">
            <div className="bg-[#FF6B1A] p-2 rounded-lg">
              <Users className="h-5 w-5 text-white" />
            </div>
            <h3 className="font-bold text-white text-lg">THE TEAM</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 text-white/90 text-sm">
            <div>
              <p className="font-semibold text-white">Blake</p>
              <p className="text-xs text-white/70">Final decisions, SDVOSB owner</p>
            </div>
            <div>
              <p className="font-semibold text-white">Phil</p>
              <p className="text-xs text-white/70">Operations, pricing, subs</p>
            </div>
            <div>
              <p className="font-semibold text-white">Andy</p>
              <p className="text-xs text-white/70">AI Architect & Project Manager</p>
            </div>
            <div>
              <p className="font-semibold text-white">David</p>
              <p className="text-xs text-white/70">Bid Consultant</p>
            </div>
          </div>
        </Card>

        {/* Essential Documents */}
        <div className="border-t border-white/20 pt-6">
          <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
            <FileText className="h-5 w-5 text-[#FF6B1A]" />
            📄 Essential Documents
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {PRODUCT_DOCUMENTS.map((doc) => (
              <a
                key={doc.id}
                href={doc.path}
                target="_blank"
                rel="noopener noreferrer"
                className="group"
              >
                <Card className="bg-white/10 backdrop-blur-sm border-white/20 p-5 hover:bg-white/20 hover:border-[#FF6B1A] hover:-translate-y-1 transition-all duration-300 hover:shadow-xl hover:shadow-[#FF6B1A]/20 cursor-pointer h-full">
                  <div className="flex flex-col items-center text-center gap-3">
                    <div className="bg-[#FF6B1A]/20 p-3 rounded-full group-hover:bg-[#FF6B1A]/30 transition-colors">
                      <FileText className="h-8 w-8 text-[#FF6B1A] group-hover:scale-110 transition-transform" />
                    </div>
                    <div>
                      <h4 className="font-bold text-white mb-1 group-hover:text-[#FF6B1A] transition-colors">
                        {doc.name}
                      </h4>
                      <p className="text-white/70 text-xs leading-relaxed">
                        {doc.description}
                      </p>
                    </div>
                    <div className="flex items-center gap-1 text-[#FF6B1A] text-xs font-medium mt-auto">
                      <span>📄 PDF</span>
                      <ExternalLink className="h-3 w-3 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </div>
                  </div>
                </Card>
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Executive Summary */}
      <Card className="mb-8 p-6 bg-gradient-to-br from-blue-50 to-white border-2 border-blue-200 shadow-lg">
        <h2 className="text-2xl font-bold text-[#0A2240] mb-4 flex items-center gap-2">
          <TrendingUp className="h-6 w-6 text-[#FF6B1A]" />
          Executive Summary
        </h2>
        <div className="space-y-4">
          <div>
            <h3 className="font-semibold text-[#0A2240] mb-2">Mission Statement</h3>
            <p className="text-gray-700">
              Build a repeatable, automation-assisted government contracting system that yields 5-10 high-quality 
              bids per month with compliance and quality—not volume. Leverage SDVOSB certification as a competitive 
              advantage while establishing scalable processes for nationwide expansion.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-[#0A2240] mb-2">The Challenge</h3>
            <p className="text-gray-700">
              Government contract opportunities are scattered across SAM.gov plus 2,000+ state, county, and local portals. 
              Bid packages often exceed 100+ pages with complex formatting, and opportunities update frequently with 
              addendums—missing updates leads to disqualification.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-[#0A2240] mb-2">Expected Outcomes</h3>
            <div className="grid md:grid-cols-2 gap-2">
              <div className="flex items-center gap-2 text-sm">
                <CheckCircle2 className="h-4 w-4 text-green-600" />
                <span>Bid-ready in 2 weeks with complete documentation</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <CheckCircle2 className="h-4 w-4 text-green-600" />
                <span>Begin bidding with automation by Week 6</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <CheckCircle2 className="h-4 w-4 text-green-600" />
                <span>50% reduction in bid prep time by Week 12</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <CheckCircle2 className="h-4 w-4 text-green-600" />
                <span>80% administrative automation by Week 16</span>
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* Project Overview Accordion */}
      <ProjectSection title="Project Overview" icon={Briefcase}>
        <Accordion type="single" collapsible className="w-full">
          <AccordionItem value="company">
            <AccordionTrigger>
              <div className="flex items-center gap-2">
                <Building2 className="h-5 w-5 text-[#FF6B1A]" />
                <span className="font-semibold">Company Overview</span>
              </div>
            </AccordionTrigger>
            <AccordionContent className="space-y-4 pt-4">
              <div>
                <h4 className="font-semibold text-[#0A2240] mb-2">Core Services</h4>
                <div className="grid md:grid-cols-2 gap-2">
                  <Badge variant="outline" className="justify-start">Roofing (Primary Focus)</Badge>
                  <Badge variant="outline" className="justify-start">Remediation Services</Badge>
                  <Badge variant="outline" className="justify-start">Emergency Restoration</Badge>
                  <Badge variant="outline" className="justify-start">Demolition</Badge>
                  <Badge variant="outline" className="justify-start">General Construction</Badge>
                  <Badge variant="outline" className="justify-start">Drywall & Painting</Badge>
                </div>
              </div>
              <div>
                <h4 className="font-semibold text-[#0A2240] mb-2">Active Certifications</h4>
                <div className="space-y-2">
                  <Badge className="bg-green-100 text-green-800 border-green-300">
                    ✅ SDVOSB (Service-Disabled Veteran-Owned Small Business) - Federal Level
                  </Badge>
                  <Badge className="bg-blue-100 text-blue-800 border-blue-300">
                    ✅ VBE (Veteran Business Enterprise) - State/National Level
                  </Badge>
                </div>
              </div>
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="objectives">
            <AccordionTrigger>
              <div className="flex items-center gap-2">
                <Target className="h-5 w-5 text-[#FF6B1A]" />
                <span className="font-semibold">Strategic Objectives</span>
              </div>
            </AccordionTrigger>
            <AccordionContent className="space-y-3 pt-4">
              <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                <h4 className="font-semibold text-blue-900 mb-2">Primary Objectives</h4>
                <ul className="space-y-1 text-sm text-blue-800">
                  <li>✓ Achieve bid-ready status in 2 weeks</li>
                  <li>✓ Enable rapid market entry by Week 6</li>
                  <li>✓ Submit 5-10 high-quality bids per month consistently</li>
                  <li>✓ Maximize SDVOSB advantage</li>
                  <li>✓ Build scalable infrastructure for nationwide expansion</li>
                </ul>
              </div>
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="challenges">
            <AccordionTrigger>
              <div className="flex items-center gap-2">
                <AlertTriangle className="h-5 w-5 text-[#FF6B1A]" />
                <span className="font-semibold">Current Challenges & Pain Points</span>
              </div>
            </AccordionTrigger>
            <AccordionContent className="space-y-4 pt-4">
              <div className="bg-red-50 border-2 border-red-300 p-4 rounded-lg">
                <h4 className="font-bold text-red-900 mb-2 flex items-center gap-2">
                  <AlertTriangle className="h-5 w-5" />
                  THE UPDATE PROBLEM - CRITICAL
                </h4>
                <p className="text-sm text-red-800 mb-2">
                  This is the single biggest risk to C2C's success:
                </p>
                <ul className="space-y-1 text-sm text-red-800">
                  <li>• Bid requirements change after initial posting through addendums</li>
                  <li>• Missing a single addendum = automatic disqualification</li>
                  <li>• Manual checking across multiple tracked bids is unsustainable</li>
                  <li>• Updates can occur daily—checking each opportunity manually is not feasible</li>
                </ul>
              </div>
              <div className="space-y-2">
                <div className="p-3 bg-gray-50 rounded border border-gray-200">
                  <h5 className="font-semibold text-gray-900 mb-1">Information Overload</h5>
                  <p className="text-sm text-gray-700">
                    SAM.gov aggregates opportunities, but 2,000+ additional state/county/local portals exist with 
                    different formats and requirements.
                  </p>
                </div>
                <div className="p-3 bg-gray-50 rounded border border-gray-200">
                  <h5 className="font-semibold text-gray-900 mb-1">Document Complexity</h5>
                  <p className="text-sm text-gray-700">
                    Single bid packages often exceed 100+ pages with no standardization in structure or requirements.
                  </p>
                </div>
              </div>
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="solution">
            <AccordionTrigger>
              <div className="flex items-center gap-2">
                <Lightbulb className="h-5 w-5 text-[#FF6B1A]" />
                <span className="font-semibold">Solution Overview</span>
              </div>
            </AccordionTrigger>
            <AccordionContent className="space-y-3 pt-4">
              <div className="grid md:grid-cols-2 gap-3">
                <div className="p-4 bg-gradient-to-br from-blue-50 to-white rounded-lg border border-blue-200">
                  <h5 className="font-semibold text-blue-900 mb-2">🔍 Automated Discovery</h5>
                  <p className="text-sm text-blue-800">
                    Continuous monitoring of SAM.gov and other portals every 4-6 hours with SDVOSB prioritization
                  </p>
                </div>
                <div className="p-4 bg-gradient-to-br from-green-50 to-white rounded-lg border border-green-200">
                  <h5 className="font-semibold text-green-900 mb-2">⚡ Real-Time Detection</h5>
                  <p className="text-sm text-green-800">
                    Track all opportunities and detect document modifications or addendums instantly
                  </p>
                </div>
                <div className="p-4 bg-gradient-to-br from-purple-50 to-white rounded-lg border border-purple-200">
                  <h5 className="font-semibold text-purple-900 mb-2">🤖 AI Analysis</h5>
                  <p className="text-sm text-purple-800">
                    Extract key information from 100+ page bid packages and generate compliance checklists
                  </p>
                </div>
                <div className="p-4 bg-gradient-to-br from-orange-50 to-white rounded-lg border border-orange-200">
                  <h5 className="font-semibold text-orange-900 mb-2">📊 Intelligent Matching</h5>
                  <p className="text-sm text-orange-800">
                    Compare opportunities against capabilities with automatic fit scoring and recommendations
                  </p>
                </div>
              </div>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </ProjectSection>

      {/* Implementation Roadmap */}
      <ProjectSection title="Implementation Roadmap" icon={Map}>
        <div className="space-y-6">
          {PHASES.map((phase) => (
            <PhaseCard key={phase.id} phase={phase} />
          ))}
        </div>
      </ProjectSection>

      {/* Technology Stack */}
      <ProjectSection title="Technology Stack & Architecture" icon={Settings}>
        <div className="grid md:grid-cols-3 gap-6">
          <div>
            <h3 className="font-bold text-[#0A2240] mb-3 flex items-center gap-2">
              <Badge className="bg-blue-500">Phase 1</Badge>
              Foundation
            </h3>
            <div className="space-y-2">
              {TECH_STACK.phase1.map((tech, idx) => (
                <Card key={idx} className="p-3 bg-blue-50 border-blue-200">
                  <div className="font-semibold text-sm text-blue-900">{tech.name}</div>
                  <div className="text-xs text-blue-700">{tech.description}</div>
                </Card>
              ))}
            </div>
          </div>
          <div>
            <h3 className="font-bold text-[#0A2240] mb-3 flex items-center gap-2">
              <Badge className="bg-purple-500">Phase 2</Badge>
              AI Additions
            </h3>
            <div className="space-y-2">
              {TECH_STACK.phase2.map((tech, idx) => (
                <Card key={idx} className="p-3 bg-purple-50 border-purple-200">
                  <div className="font-semibold text-sm text-purple-900">{tech.name}</div>
                  <div className="text-xs text-purple-700">{tech.description}</div>
                </Card>
              ))}
            </div>
          </div>
          <div>
            <h3 className="font-bold text-[#0A2240] mb-3 flex items-center gap-2">
              <Badge className="bg-green-500">Phase 3</Badge>
              Full Platform
            </h3>
            <div className="space-y-2">
              {TECH_STACK.phase3.map((tech, idx) => (
                <Card key={idx} className="p-3 bg-green-50 border-green-200">
                  <div className="font-semibold text-sm text-green-900">{tech.name}</div>
                  <div className="text-xs text-green-700">{tech.description}</div>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </ProjectSection>

      {/* Metrics & KPIs */}
      <ProjectSection title="Success Metrics & KPIs" icon={BarChart3}>
        <div className="space-y-6">
          <div>
            <h3 className="font-semibold text-[#0A2240] mb-3">Phase-Specific Targets</h3>
            <div className="grid md:grid-cols-2 gap-4">
              <Card className="p-4 bg-gradient-to-br from-blue-50 to-white border-blue-200">
                <h4 className="font-semibold text-blue-900 mb-2">Weeks 1-2: Readiness Sprint</h4>
                <p className="text-sm text-blue-800">✅ All 10 critical documents completed</p>
                <p className="text-sm text-blue-800">✅ C2C is bid-ready</p>
              </Card>
              <Card className="p-4 bg-gradient-to-br from-green-50 to-white border-green-200">
                <h4 className="font-semibold text-green-900 mb-2">Weeks 3-6: Phase 1</h4>
                <p className="text-sm text-green-800">🎯 2-4 qualified bids submitted</p>
                <p className="text-sm text-green-800">🎯 100% capture rate from SAM.gov</p>
              </Card>
              <Card className="p-4 bg-gradient-to-br from-purple-50 to-white border-purple-200">
                <h4 className="font-semibold text-purple-900 mb-2">Weeks 7-12: Phase 2</h4>
                <p className="text-sm text-purple-800">🎯 8-12 qualified bids submitted</p>
                <p className="text-sm text-purple-800">🎯 50% reduction in bid prep time</p>
              </Card>
              <Card className="p-4 bg-gradient-to-br from-orange-50 to-white border-orange-200">
                <h4 className="font-semibold text-orange-900 mb-2">Weeks 13-16: Phase 3</h4>
                <p className="text-sm text-orange-800">🎯 10-15 qualified bids submitted</p>
                <p className="text-sm text-orange-800">🎯 80% administrative automation</p>
              </Card>
            </div>
          </div>
          
          <div>
            <h3 className="font-semibold text-[#0A2240] mb-3">Efficiency Metrics</h3>
            <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
              <div className="grid md:grid-cols-4 gap-4 text-center">
                <div>
                  <div className="text-sm text-gray-600 mb-1">Baseline (Manual)</div>
                  <div className="text-2xl font-bold text-gray-900">20-40h</div>
                  <div className="text-xs text-gray-500">per bid</div>
                </div>
                <div>
                  <div className="text-sm text-gray-600 mb-1">Phase 1</div>
                  <div className="text-2xl font-bold text-blue-600">15-30h</div>
                  <div className="text-xs text-gray-500">25% reduction</div>
                </div>
                <div>
                  <div className="text-sm text-gray-600 mb-1">Phase 2</div>
                  <div className="text-2xl font-bold text-purple-600">10-20h</div>
                  <div className="text-xs text-gray-500">50% reduction</div>
                </div>
                <div>
                  <div className="text-sm text-gray-600 mb-1">Phase 3</div>
                  <div className="text-2xl font-bold text-green-600">5-10h</div>
                  <div className="text-xs text-gray-500">75% reduction</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </ProjectSection>

      {/* Risk Assessment */}
      <ProjectSection title="Risk Assessment & Mitigation" icon={Shield}>
        <Accordion type="multiple" className="w-full">
          <AccordionItem value="technical">
            <AccordionTrigger>
              <div className="flex items-center gap-2">
                <AlertTriangle className="h-5 w-5 text-[#FF6B1A]" />
                <span className="font-semibold">Technical Risks</span>
                <Badge variant="outline" className="ml-2">5 Risks</Badge>
              </div>
            </AccordionTrigger>
            <AccordionContent className="space-y-3 pt-4">
              {TECHNICAL_RISKS.map((risk, idx) => (
                <RiskCard key={idx} risk={risk} />
              ))}
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="business">
            <AccordionTrigger>
              <div className="flex items-center gap-2">
                <AlertTriangle className="h-5 w-5 text-[#FF6B1A]" />
                <span className="font-semibold">Business Risks</span>
                <Badge variant="outline" className="ml-2">4 Risks</Badge>
              </div>
            </AccordionTrigger>
            <AccordionContent className="space-y-3 pt-4">
              {BUSINESS_RISKS.map((risk, idx) => (
                <RiskCard key={idx} risk={risk} />
              ))}
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </ProjectSection>

      {/* Team & Resources */}
      <ProjectSection title="Team & Resources" icon={Users}>
        <div className="space-y-4">
          <div className="grid md:grid-cols-3 gap-4">
            <Card className="p-4 bg-blue-50 border-blue-200">
              <h4 className="font-semibold text-blue-900 mb-2">C2C Internal Team</h4>
              <ul className="space-y-1 text-sm text-blue-800">
                <li>• Blake Harkcom (Partner, SDVOSB Owner)</li>
                <li>• Phil Wright (Partner, Operations)</li>
                <li>• Andy (Automation Lead & Bid Trainee)</li>
                <li>• Designated Team Members</li>
              </ul>
            </Card>
            <Card className="p-4 bg-purple-50 border-purple-200">
              <h4 className="font-semibold text-purple-900 mb-2">Development Team</h4>
              <ul className="space-y-1 text-sm text-purple-800">
                <li>• N8N Developer (Lead)</li>
                <li>• AI/Automation Specialist</li>
                <li>• Front-end Developer</li>
                <li>• DevOps/Security</li>
                <li>• Project Manager</li>
              </ul>
            </Card>
            <Card className="p-4 bg-green-50 border-green-200">
              <h4 className="font-semibold text-green-900 mb-2">Professional Consultant</h4>
              <ul className="space-y-1 text-sm text-green-800">
                <li>• Weeks 1-2: Full time (Documentation)</li>
                <li>• Weeks 3-6: Heavy involvement (Bidding)</li>
                <li>• Weeks 7-12: Advisory role</li>
                <li>• Weeks 13-16: As-needed only</li>
              </ul>
            </Card>
          </div>

          <div className="bg-gradient-to-br from-orange-50 to-white p-4 rounded-lg border-2 border-orange-200">
            <h4 className="font-semibold text-orange-900 mb-2">Project Evolution</h4>
            <div className="grid md:grid-cols-4 gap-3 text-sm">
              <div>
                <div className="font-semibold text-orange-800">Weeks 1-2</div>
                <div className="text-orange-700">Shadow consultant, learn standards</div>
              </div>
              <div>
                <div className="font-semibold text-orange-800">Weeks 3-6</div>
                <div className="text-orange-700">Shadow all bids, assist preparation</div>
              </div>
              <div>
                <div className="font-semibold text-orange-800">Weeks 7-12</div>
                <div className="text-orange-700">Lead bid prep with oversight</div>
              </div>
              <div>
                <div className="font-semibold text-orange-800">Weeks 13-16</div>
                <div className="text-orange-700">Fully independent management</div>
              </div>
            </div>
          </div>
        </div>
      </ProjectSection>

      {/* Next Steps */}
      <Card className="p-6 bg-gradient-to-br from-green-50 to-white border-2 border-green-300 shadow-lg">
        <h2 className="text-2xl font-bold text-green-900 mb-4 flex items-center gap-2">
          <CheckCircle2 className="h-6 w-6" />
          Next Steps & Actions
        </h2>
        <div className="grid md:grid-cols-2 gap-3">
          <div className="flex items-center gap-3 p-3 bg-white rounded border border-green-200">
            <input type="checkbox" className="h-5 w-5 text-green-600" />
            <span className="text-gray-800">Approve project summary and timeline</span>
          </div>
          <div className="flex items-center gap-3 p-3 bg-white rounded border border-green-200">
            <input type="checkbox" className="h-5 w-5 text-green-600" />
            <span className="text-gray-800">Confirm consultant availability for Weeks 1-2</span>
          </div>
          <div className="flex items-center gap-3 p-3 bg-white rounded border border-green-200">
            <input type="checkbox" className="h-5 w-5 text-green-600" />
            <span className="text-gray-800">Assemble development team for Week 3 start</span>
          </div>
          <div className="flex items-center gap-3 p-3 bg-white rounded border border-green-200">
            <input type="checkbox" className="h-5 w-5 text-green-600" />
            <span className="text-gray-800">Clear calendars for readiness sprint</span>
          </div>
        </div>
        <div className="mt-4 p-4 bg-green-100 rounded-lg border border-green-300">
          <p className="text-sm text-green-900 font-semibold">
            🎯 Target: Begin bidding within 6 weeks, fully automated by 16 weeks
          </p>
        </div>
      </Card>
    </DashboardLayout>
  );
}
