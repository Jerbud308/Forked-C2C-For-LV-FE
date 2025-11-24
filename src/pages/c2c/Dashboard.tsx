import { useState } from "react";
import { DashboardLayout } from "@/components/c2c/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { KPICard } from "@/components/c2c/KPICard";
import { PhaseProgressCard } from "@/components/c2c/PhaseProgressCard";
import { OpportunityCard } from "@/components/c2c/OpportunityCard";
import { AlertBox } from "@/components/c2c/AlertBox";
import { NAICSPerformanceCard } from "@/components/c2c/NAICSPerformanceCard";
import { GoalProgressBar } from "@/components/c2c/GoalProgressBar";
import { TeamMemberCard } from "@/components/c2c/TeamMemberCard";
import { ActionChecklistItem } from "@/components/c2c/ActionChecklistItem";
import { SBAResourceWidget } from "@/components/c2c/SBAResourceWidget";
import { SBAInfoModal, SBAInfo } from "@/components/c2c/SBAInfoModal";
import { TrendingUp, Target, DollarSign, Clock, Award, FileText, ChevronDown, ChevronUp, Shield, Info, Calendar, Trophy, Link2, CheckCircle, FileDown, Bell, AlertTriangle, CheckSquare } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import davidPhoto from '@/assets/consultants/david-altfeder.webp';
import { bidUpdates } from '@/lib/c2c/bidUpdatesData';
import { useNavigate } from "react-router-dom";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";

interface Opportunity {
  id: string;
  status: 'new' | 'updated';
  priority: 'high' | 'normal';
  title: string;
  setAside: string;
  naicsCode: string;
  naicsName: string;
  agency: string;
  value: number;
  postedDate: string;
  deadline: string;
  daysRemaining: number;
  addendum?: string;
}

interface NAICSPerformance {
  code: string;
  name: string;
  isPrimary: boolean;
  opportunities: number;
  totalValue: number;
  bidsSubmitted: number;
  avgAward: number;
  competition: 'low' | 'moderate' | 'high';
  sdvosbRate: number;
}

interface WeeklyGoal {
  id: string;
  label: string;
  progress: number;
  current: number;
  target: number;
  status: string;
}

interface ActionItem {
  id: string;
  text: string;
  priority: 'high' | 'medium' | 'admin';
  completed: boolean;
  dueDate?: string;
}

// Sample Data
const SAMPLE_OPPORTUNITIES: Opportunity[] = [
  {
    id: '1',
    status: 'new',
    priority: 'high',
    title: 'VA Medical Center Roof Replacement - Tampa, FL',
    setAside: 'SDVOSB',
    naicsCode: '238160',
    naicsName: 'Roofing Contractors',
    agency: 'Veterans Affairs',
    value: 285000,
    postedDate: 'Oct 22, 2025',
    deadline: 'Nov 18, 2025',
    daysRemaining: 22
  },
  {
    id: '2',
    status: 'updated',
    priority: 'high',
    title: 'Asbestos Abatement - Fort Lauderdale Federal Building',
    setAside: 'SDVOSB',
    naicsCode: '562910',
    naicsName: 'Remediation Services',
    agency: 'GSA Region 4',
    value: 127500,
    postedDate: 'Oct 20, 2025',
    deadline: 'Nov 25, 2025',
    daysRemaining: 29,
    addendum: 'Addendum 1 added Oct 25'
  },
  {
    id: '3',
    status: 'new',
    priority: 'high',
    title: 'Emergency Roof Repairs - Patrick Space Force Base',
    setAside: 'SDVOSB',
    naicsCode: '238160',
    naicsName: 'Roofing Contractors',
    agency: 'US Air Force',
    value: 450000,
    postedDate: 'Oct 24, 2025',
    deadline: 'Dec 2, 2025',
    daysRemaining: 36
  },
  {
    id: '4',
    status: 'new',
    priority: 'normal',
    title: 'Jacksonville Federal Building Waterproofing',
    setAside: 'SDVOSB',
    naicsCode: '238160',
    naicsName: 'Roofing Contractors',
    agency: 'GSA Region 4',
    value: 195000,
    postedDate: 'Oct 23, 2025',
    deadline: 'Nov 30, 2025',
    daysRemaining: 34
  },
  {
    id: '5',
    status: 'new',
    priority: 'normal',
    title: 'Miami VA Hospital Mold Remediation',
    setAside: 'SDVOSB',
    naicsCode: '562910',
    naicsName: 'Remediation Services',
    agency: 'Veterans Affairs',
    value: 89000,
    postedDate: 'Oct 25, 2025',
    deadline: 'Dec 5, 2025',
    daysRemaining: 39
  },
  {
    id: '6',
    status: 'updated',
    priority: 'normal',
    title: 'Fort Myers Demo and Site Prep',
    setAside: 'SDVOSB',
    naicsCode: '238910',
    naicsName: 'Site Preparation Contractors',
    agency: 'US Army Corps of Engineers',
    value: 156000,
    postedDate: 'Oct 19, 2025',
    deadline: 'Nov 3, 2025',
    daysRemaining: 7,
    addendum: 'Site Visit Info Added'
  }
];

const SAMPLE_NAICS_PERFORMANCE: NAICSPerformance[] = [
  {
    code: '238160',
    name: 'Roofing Contractors',
    isPrimary: true,
    opportunities: 18,
    totalValue: 3200000,
    bidsSubmitted: 0,
    avgAward: 178000,
    competition: 'moderate',
    sdvosbRate: 68
  },
  {
    code: '562910',
    name: 'Remediation Services',
    isPrimary: true,
    opportunities: 12,
    totalValue: 1800000,
    bidsSubmitted: 0,
    avgAward: 150000,
    competition: 'low',
    sdvosbRate: 72
  },
  {
    code: '236220',
    name: 'Commercial Construction',
    isPrimary: false,
    opportunities: 8,
    totalValue: 4100000,
    bidsSubmitted: 0,
    avgAward: 512000,
    competition: 'high',
    sdvosbRate: 45
  },
  {
    code: '238910',
    name: 'Site Preparation/Demo',
    isPrimary: false,
    opportunities: 4,
    totalValue: 620000,
    bidsSubmitted: 0,
    avgAward: 155000,
    competition: 'moderate',
    sdvosbRate: 58
  }
];

const WEEKLY_GOALS: WeeklyGoal[] = [
  {
    id: '1',
    label: 'Identify 20-30 Relevant Opportunities',
    progress: 0,
    current: 0,
    target: 30,
    status: '⏳ Just started'
  },
  {
    id: '2',
    label: 'Detailed Evaluation on 10-15 Opportunities',
    progress: 0,
    current: 0,
    target: 15,
    status: '⏳ 0 evaluated so far'
  },
  {
    id: '3',
    label: 'Submit 5-10 Qualified Bids',
    progress: 0,
    current: 0,
    target: 10,
    status: '📝 Starting this week'
  },
  {
    id: '4',
    label: 'Contact 5-10 Contracting Officers',
    progress: 0,
    current: 0,
    target: 10,
    status: '📞 0 contacted this week'
  },
  {
    id: '5',
    label: 'Build Subcontractor Database',
    progress: 0,
    current: 0,
    target: 20,
    status: '🔗 0 added this week'
  }
];

const INITIAL_ACTION_ITEMS: ActionItem[] = [
  {
    id: '1',
    text: 'Review addendum for Fort Lauderdale Asbestos project',
    priority: 'high',
    completed: true,
    dueDate: 'Oct 27, 2025'
  },
  {
    id: '2',
    text: 'Submit questions for VA Tampa Roof bid (due Nov 1)',
    priority: 'high',
    completed: false,
    dueDate: 'Nov 1, 2025'
  },
  {
    id: '3',
    text: 'Schedule site visit for Orlando Federal Building',
    priority: 'high',
    completed: false,
    dueDate: 'Oct 30, 2025'
  },
  {
    id: '4',
    text: 'Complete bid evaluation for Jacksonville Roofing',
    priority: 'medium',
    completed: false
  },
  {
    id: '5',
    text: 'Contact 2 subcontractors for Miami Commercial project',
    priority: 'medium',
    completed: false
  },
  {
    id: '6',
    text: 'Update capability statement with consultant feedback',
    priority: 'medium',
    completed: false
  },
  {
    id: '7',
    text: 'Prep for consultant meeting with David A. (Oct 29)',
    priority: 'admin',
    completed: false,
    dueDate: 'Oct 29, 2025'
  },
  {
    id: '8',
    text: 'Review GovExpert daily digest',
    priority: 'admin',
    completed: false
  },
  {
    id: '9',
    text: 'Add 2 new vetted subs to database',
    priority: 'admin',
    completed: false
  }
];

const Dashboard = () => {
  const navigate = useNavigate();
  const [actionItems, setActionItems] = useState<ActionItem[]>(INITIAL_ACTION_ITEMS);
  const [showMoreOpportunities, setShowMoreOpportunities] = useState(false);
  const [showSBAModal, setShowSBAModal] = useState(false);
  const [sbaInfo, setSbaInfo] = useState<SBAInfo | null>(null);

  const toggleActionItem = (id: string) => {
    setActionItems(items =>
      items.map(item =>
        item.id === id ? { ...item, completed: !item.completed } : item
      )
    );
  };

  const handleSaveSBAInfo = (data: SBAInfo) => {
    setSbaInfo(data);
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'deadline': return <Clock className="h-4 w-4" />;
      case 'document': return <FileText className="h-4 w-4" />;
      case 'requirement': return <CheckSquare className="h-4 w-4" />;
      case 'strategy': return <Target className="h-4 w-4" />;
      case 'clarification': return <AlertTriangle className="h-4 w-4" />;
      default: return <FileText className="h-4 w-4" />;
    }
  };

  const recentCriticalUpdates = bidUpdates.slice(0, 5);

  return (
    <DashboardLayout activePage="dashboard">
      {/* STICKY HEADER */}
      <div className="sticky top-0 z-10 bg-[#1e3a8a] text-white px-6 py-4 shadow-md">
        <div className="flex items-center justify-between max-w-[1600px] mx-auto">
          <div className="flex items-center gap-4">
            <div className="text-2xl font-bold">C2C BIDOPS</div>
            <Badge className="bg-[#dc2626] hover:bg-[#dc2626]/90 text-white font-semibold">
              Service-Disabled Veteran-Owned Small Business (SDVOSB)
            </Badge>
          </div>
          <div className="text-sm">
            <span className="font-semibold">Phil Wright</span> | Last Login: Oct 27, 2025 9:42 AM
          </div>
        </div>
      </div>

      <div className="max-w-[1600px] mx-auto px-6 py-8 space-y-8 bg-[#f8fafc]">
        
        {/* Page Title Section */}
        <div className="mb-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-[#0A2240]">Mission Control Dashboard</h1>
              <p className="text-muted-foreground mt-1">
                Real-time view of opportunities, bids, and action items
              </p>
            </div>
            <Badge className="bg-[#FF6B1A] text-white text-sm px-4 py-2">
              Week 1: Foundation Building
            </Badge>
          </div>
        </div>

        {/* CRITICAL ALERT BANNER */}
        <Alert className="border-red-500 bg-red-50 dark:bg-red-950/20 shadow-lg">
          <div className="flex items-start gap-3">
            <Bell className="h-5 w-5 text-red-600 dark:text-red-400 animate-pulse mt-0.5" />
            <div className="flex-1">
              <AlertTitle className="text-red-800 dark:text-red-300 font-bold text-lg mb-2">
                New Critical Updates from Harry Edelman
              </AlertTitle>
              <AlertDescription className="text-red-700 dark:text-red-400 mb-4">
                Important bid strategy insights and mandatory requirements have been identified. 
                <strong className="font-semibold"> 5 critical updates</strong> require immediate attention before submission.
              </AlertDescription>
              <Button 
                onClick={() => navigate('/c2c/bid/updates')}
                className="bg-red-600 hover:bg-red-700 text-white"
              >
                <AlertTriangle className="h-4 w-4 mr-2" />
                View All Updates
              </Button>
            </div>
          </div>
        </Alert>

        {/* RECENT CRITICAL UPDATES SECTION */}
        <section className="border-2 border-red-300 dark:border-red-800 rounded-lg bg-gradient-to-br from-red-50 to-red-100 dark:from-red-950/20 dark:to-red-900/20 shadow-xl p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-2xl font-bold text-red-900 dark:text-red-200">
                Recent Critical Updates from Harry Edelman
              </h2>
              <p className="text-red-700 dark:text-red-400 text-sm mt-1">
                Pre-qualification requirements and mandatory compliance items
              </p>
            </div>
            <Badge className="bg-red-600 text-white text-sm px-4 py-2">
              Deadline: NOV 20
            </Badge>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-6">
            {recentCriticalUpdates.map((update) => (
              <Card 
                key={update.id} 
                className="border-red-200 dark:border-red-800 bg-white dark:bg-background hover:shadow-md transition-shadow cursor-pointer"
                onClick={() => navigate('/c2c/bid/updates')}
              >
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <Badge className="bg-red-600 text-white text-xs px-2 py-1">
                      CRITICAL
                    </Badge>
                    <div className="text-red-600 dark:text-red-400">
                      {getCategoryIcon(update.category)}
                    </div>
                  </div>
                  <CardTitle className="text-base font-bold text-foreground line-clamp-2">
                    {update.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
                    {update.summary}
                  </p>
                  <Button 
                    variant="outline" 
                    size="sm"
                    className="text-xs"
                    onClick={(e) => {
                      e.stopPropagation();
                      navigate('/c2c/bid/updates');
                    }}
                  >
                    View Details →
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center">
            <Button 
              onClick={() => navigate('/c2c/bid/updates')}
              size="lg"
              className="bg-red-600 hover:bg-red-700 text-white font-semibold"
            >
              <FileText className="h-5 w-5 mr-2" />
              View All Updates & Action Items
            </Button>
          </div>
        </section>

        {/* SECTION 1: PERFORMANCE SCORECARD */}
        <section>
          <h2 className="text-2xl font-bold text-[#1e3a8a] mb-4">Performance Dashboard</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <KPICard
              title="New Opportunities Identified"
              value={42}
              subtitle="opportunities"
              trendText="↑ 18% from last week"
              trendDirection="up"
              icon={<TrendingUp className="h-8 w-8" />}
            />
            <KPICard
              title="Active Bids in Progress"
              value="0 of 15"
              subtitle="target"
              progress={0}
              icon={<Target className="h-8 w-8" />}
            />
            <KPICard
              title="Bids Submitted This Month"
              value={0}
              subtitle="bids"
              subtitle2="Target: 5-10 bids"
              icon={<Award className="h-8 w-8" />}
            />
            <KPICard
              title="Pipeline Value"
              value="$1.2M"
              subtitle="total opportunity value"
              subtitle2="Avg. bid: $175K"
              icon={<DollarSign className="h-8 w-8" />}
            />
            <KPICard
              title="Avg. Bid Prep Time"
              value="28 hours"
              subtitle="per bid"
              subtitle2="Target: 20-40 hours"
              icon={<Clock className="h-8 w-8" />}
            />
            <KPICard
              title="Win Rate"
              value="—"
              subtitle="First contracts pending"
              subtitle2="First decision expected: Dec 2025"
              icon={<Award className="h-8 w-8" />}
            />
          </div>
        </section>
        {/* SECTION 3: PRIORITY OPPORTUNITIES */}
        <section>
          <div className="flex items-center gap-3 mb-4">
            <h2 className="text-2xl font-bold text-[#1e3a8a]">🎯 SDVOSB SET-ASIDES</h2>
            <Badge className="bg-[#16a34a] hover:bg-[#16a34a]/90 text-white">HIGHEST PRIORITY</Badge>
          </div>
          <div className="space-y-4">
            {SAMPLE_OPPORTUNITIES.slice(0, 3).map(opp => (
              <OpportunityCard key={opp.id} opportunity={opp} />
            ))}
            
            <Collapsible open={showMoreOpportunities} onOpenChange={setShowMoreOpportunities}>
              <CollapsibleContent className="space-y-4 pt-4">
                {SAMPLE_OPPORTUNITIES.slice(3).map(opp => (
                  <OpportunityCard key={opp.id} opportunity={opp} />
                ))}
              </CollapsibleContent>
              <CollapsibleTrigger asChild>
                <Button variant="outline" className="w-full mt-4 border-[#1e3a8a] text-[#1e3a8a] hover:bg-[#1e3a8a] hover:text-white">
                  {showMoreOpportunities ? (
                    <>
                      <ChevronUp className="h-4 w-4 mr-2" />
                      Show Less
                    </>
                  ) : (
                    <>
                      <ChevronDown className="h-4 w-4 mr-2" />
                      View All 42 Opportunities
                    </>
                  )}
                </Button>
              </CollapsibleTrigger>
            </Collapsible>
          </div>
        </section>

        {/* SECTION 4: CRITICAL ALERTS */}
        <section>
          <h2 className="text-2xl font-bold text-[#1e3a8a] mb-4">⚠️ ACTION REQUIRED TODAY</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <AlertBox
              severity="urgent"
              icon="🔴"
              title="URGENT - 3 Deadlines Within 7 Days"
              items={[
                'VA Tampa Roof Questions Due: Nov 1, 2025 (5 days)',
                'Fort Myers Demo Bid Due: Nov 3, 2025 (7 days)',
                'Orlando Federal Building Site Visit: Oct 30, 2025 (3 days)'
              ]}
            />
            <AlertBox
              severity="info"
              icon="📝"
              title="2 Modified Solicitations"
              items={[
                'Fort Lauderdale Asbestos - Addendum 1 (Oct 25)',
                'Jacksonville Roofing - Site Visit Info Added (Oct 26)'
              ]}
            />
            <AlertBox
              severity="pending"
              icon="✅"
              title="4 Documents Pending Your Review"
              items={[
                'Capability Statement - Final Draft (David A.)',
                'SAM.gov Registration Checklist - Updated',
                'Phase 1 Implementation Guide - v2.0',
                'Consultant Recommendations Report'
              ]}
            />
            <AlertBox
              severity="success"
              icon="📅"
              title="Upcoming This Week"
              items={[
                'Consultant Meeting: David A. - Oct 29, 2:00 PM',
                'GovExpert Platform Training - Oct 30, 11:00 AM',
                'Consultant Meeting: Richard P. - Nov 5, 10:00 AM'
              ]}
            />
          </div>
        </section>

        {/* SECTION: CONSULTANT DELIVERABLE UPDATE */}
        <section>
          <div className="bg-gradient-to-br from-[#0A2240] to-[#1e3a8a] text-white p-6 rounded-lg shadow-xl border-2 border-[#FF6B1A]">
            <div className="flex items-start justify-between gap-4 flex-wrap">
              <div className="flex items-start gap-4 flex-1">
                {/* Avatar */}
                <Avatar className="h-16 w-16 border-3 border-[#FF6B1A] flex-shrink-0">
                  <AvatarImage src={davidPhoto} alt="David Altfeder" />
                  <AvatarFallback className="bg-[#FF6B1A] text-white text-lg">DA</AvatarFallback>
                </Avatar>
                
                {/* Content */}
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2 flex-wrap">
                    <Badge className="bg-[#16a34a] text-white">
                      ✅ NEW DELIVERABLE
                    </Badge>
                    <Badge className="bg-[#FF6B1A] text-white">
                      November 6, 2025
                    </Badge>
                  </div>
                  <h3 className="text-xl font-bold mb-2">
                    SDVOSB Bidding Process Playbook - David Altfeder
                  </h3>
                  <p className="text-blue-100 mb-3 leading-relaxed">
                    Comprehensive 5-phase bid management framework delivered. This tactical playbook transforms C2C from "certified" to "submitting" with go/no-go decision matrices, 7-day proposal production timeline, and 4-week action plan.
                  </p>
                  
                  {/* Key Highlights */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-4">
                    <div className="flex items-center gap-2 text-sm">
                      <CheckCircle className="h-4 w-4 text-[#16a34a]" />
                      <span>5-Phase Bid Lifecycle Framework</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <CheckCircle className="h-4 w-4 text-[#16a34a]" />
                      <span>Daily 15-Min Discovery Ritual</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <CheckCircle className="h-4 w-4 text-[#16a34a]" />
                      <span>Opportunity Pipeline Tracker</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <CheckCircle className="h-4 w-4 text-[#16a34a]" />
                      <span>Automation Roadmap & Templates</span>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Action Buttons */}
              <div className="flex flex-col gap-2 shrink-0">
                <Button
                  onClick={() => navigate('/c2c/resources/david-altfeder-bidding-playbook')}
                  className="bg-[#FF6B1A] hover:bg-[#FF8B3A] text-white shadow-lg hover:shadow-xl transition-all"
                >
                  <FileText className="h-4 w-4 mr-2" />
                  View Full Report
                </Button>
                <Button
                  onClick={() => window.open('/c2c/consultants/david-altfeder-playbook.pdf', '_blank')}
                  variant="outline"
                  className="bg-white/10 border-white/30 text-white hover:bg-white/20"
                >
                  <FileDown className="h-4 w-4 mr-2" />
                  Download PDF
                </Button>
              </div>
            </div>
            
            {/* Impact Statement */}
            <div className="mt-4 pt-4 border-t border-white/20">
              <p className="text-sm text-blue-200 flex items-center gap-2">
                <TrendingUp className="h-4 w-4 text-[#16a34a]" />
                <span className="font-semibold">Impact:</span>
                Combined with Harry Edelman's intelligence brief (109 opportunities), this playbook provides complete path from certification to first bid submission within 4 weeks.
              </p>
            </div>
          </div>
        </section>

        {/* SECTION 5: NAICS CODE PERFORMANCE */}
        <section>
          <h2 className="text-2xl font-bold text-[#1e3a8a] mb-4">OPPORTUNITIES BY SERVICE CATEGORY</h2>
          <div className="space-y-3">
            {SAMPLE_NAICS_PERFORMANCE.map(naics => (
              <NAICSPerformanceCard key={naics.code} {...naics} />
            ))}
          </div>
        </section>

        {/* SECTION 6: WEEKLY GOALS TRACKER */}
        <section>
          <h2 className="text-2xl font-bold text-[#1e3a8a] mb-4">THIS WEEK'S TARGETS (Oct 27 - Nov 2)</h2>
          <div className="space-y-3">
            {WEEKLY_GOALS.map(goal => (
              <GoalProgressBar key={goal.id} {...goal} />
            ))}
          </div>
        </section>

        {/* SECTION 7: QUICK ACCESS RESOURCES */}
        <section>
          <h2 className="text-2xl font-bold text-[#1e3a8a] mb-4">📄 ESSENTIAL DOCUMENTS</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="bg-white border-[#e5e7eb]">
              <CardHeader>
                <CardTitle className="text-[#1e3a8a]">Compliance & Setup</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <Button variant="ghost" className="w-full justify-start text-[#1f2937] hover:text-[#1e3a8a] hover:bg-[#eff6ff]">
                  <FileText className="h-4 w-4 mr-2" />
                  Capability Statement - Final Draft.pdf
                </Button>
                <Button variant="ghost" className="w-full justify-start text-[#1f2937] hover:text-[#1e3a8a] hover:bg-[#eff6ff]">
                  <FileText className="h-4 w-4 mr-2" />
                  SAM.gov Registration Checklist
                </Button>
                <Button variant="ghost" className="w-full justify-start text-[#1f2937] hover:text-[#1e3a8a] hover:bg-[#eff6ff]">
                  <FileText className="h-4 w-4 mr-2" />
                  NAICS Codes Summary
                </Button>
                <Button variant="ghost" className="w-full justify-start text-[#1f2937] hover:text-[#1e3a8a] hover:bg-[#eff6ff]">
                  <FileText className="h-4 w-4 mr-2" />
                  Phase 1-3 Implementation Guide
                </Button>
              </CardContent>
            </Card>
            <Card className="bg-white border-[#e5e7eb]">
              <CardHeader>
                <CardTitle className="text-[#1e3a8a]">Intelligence & Strategy</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <Button variant="ghost" className="w-full justify-start text-[#1f2937] hover:text-[#1e3a8a] hover:bg-[#eff6ff]">
                  <FileText className="h-4 w-4 mr-2" />
                  Competitive Intelligence Report
                </Button>
                <Button variant="ghost" className="w-full justify-start text-[#1f2937] hover:text-[#1e3a8a] hover:bg-[#eff6ff]">
                  <FileText className="h-4 w-4 mr-2" />
                  SOP: SAM.gov Bidding Process
                </Button>
                <Button variant="ghost" className="w-full justify-start text-[#1f2937] hover:text-[#1e3a8a] hover:bg-[#eff6ff]">
                  <FileText className="h-4 w-4 mr-2" />
                  Consultant Recommendations
                </Button>
                <Button variant="ghost" className="w-full justify-start text-[#1f2937] hover:text-[#1e3a8a] hover:bg-[#eff6ff]">
                  <FileText className="h-4 w-4 mr-2" />
                  Critical Documents Checklist
                </Button>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* SECTION 8: SBA VETERAN RESOURCES HUB */}
        <section className="bg-gradient-to-br from-blue-50 to-red-50 p-6 rounded-lg border-2 border-blue-200">
          {/* Header */}
          <div className="mb-6">
            <div className="flex items-center justify-between flex-wrap gap-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gradient-to-br from-red-600 to-blue-600 rounded-full flex items-center justify-center">
                  <Shield className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-[#1e3a8a]">SBA Veteran Resources Hub</h2>
                  <p className="text-sm text-gray-600">Connecting soon - Your personalized veteran business support</p>
                </div>
              </div>
              <div className="flex items-center gap-3 flex-wrap">
                <Badge className="bg-red-600 text-white">
                  🇺🇸 SDVOSB Certified
                </Badge>
                <Badge className="bg-amber-500 text-white">
                  ⏳ Awaiting SBA Data
                </Badge>
                <Button 
                  variant="default"
                  className="bg-[#FF6B1A] hover:bg-[#FF6B1A]/90"
                  onClick={() => setShowSBAModal(true)}
                >
                  Update SBA Information
                </Button>
              </div>
            </div>
          </div>

          {/* Status Banner */}
          {!sbaInfo && (
            <div className="bg-blue-100 border-l-4 border-blue-500 p-4 mb-6 rounded">
              <div className="flex items-start gap-3">
                <Info className="h-5 w-5 text-blue-600 mt-0.5" />
                <div>
                  <p className="text-sm text-gray-700">
                    Complete your SBA meeting and add your counselor's details to activate this hub
                  </p>
                  <Button 
                    variant="link" 
                    className="text-blue-600 p-0 h-auto"
                    onClick={() => setShowSBAModal(true)}
                  >
                    Add SBA Info →
                  </Button>
                </div>
              </div>
            </div>
          )}

          {/* 4 Widget Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Widget 1: Training & Events */}
            <SBAResourceWidget
              title="Training & Events Calendar"
              icon={<Calendar className="h-6 w-6" />}
              placeholderContent={
                <div className="space-y-3">
                  <p className="text-sm text-gray-500 mb-4">Your SBA training schedule will appear here</p>
                  {[1, 2, 3].map(i => (
                    <div key={i} className="flex items-center gap-3 p-3 bg-gray-50 rounded opacity-50">
                      <div className="w-16 h-12 bg-gray-200 rounded animate-pulse"></div>
                      <div className="flex-1 space-y-2">
                        <div className="h-3 bg-gray-200 rounded w-3/4 animate-pulse"></div>
                        <div className="h-2 bg-gray-200 rounded w-1/2 animate-pulse"></div>
                      </div>
                      <Button size="sm" disabled>Register</Button>
                    </div>
                  ))}
                </div>
              }
              footer="Syncs with SBA Veterans Business Outreach Center"
              isActive={false}
            />

            {/* Widget 2: Financial Resources */}
            <SBAResourceWidget
              title="Financial Programs & Bonding"
              icon={<DollarSign className="h-6 w-6" />}
              placeholderContent={
                <div className="space-y-3">
                  <div className="flex items-start gap-3 p-3 bg-gray-50 rounded opacity-50">
                    <Shield className="h-5 w-5 text-gray-400 mt-1" />
                    <div className="flex-1">
                      <p className="font-medium text-gray-700">SBA Surety Bond Guarantee Program</p>
                      <p className="text-sm text-gray-500">Amount: TBD</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 p-3 bg-gray-50 rounded opacity-50">
                    <DollarSign className="h-5 w-5 text-gray-400 mt-1" />
                    <div className="flex-1">
                      <p className="font-medium text-gray-700">Working Capital Programs</p>
                      <p className="text-sm text-gray-500">Status: Pending</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 p-3 bg-gray-50 rounded opacity-50">
                    <FileText className="h-5 w-5 text-gray-400 mt-1" />
                    <div className="flex-1">
                      <p className="font-medium text-gray-700">Contract Financing Options</p>
                      <Button variant="link" className="p-0 h-auto text-gray-400" disabled>Details →</Button>
                    </div>
                  </div>
                </div>
              }
              footer="Capacity details coming from your SBA counselor"
              isActive={false}
            />

            {/* Widget 3: Success Stories */}
            <SBAResourceWidget
              title="SDVOSB Success Stories"
              icon={<Trophy className="h-6 w-6" />}
              placeholderContent={
                <div className="space-y-3">
                  {[
                    { company: 'Company Name', type: 'Roofing', amount: '$150K-$300K' },
                    { company: 'Company Name', type: 'Restoration', amount: '$200K-$500K' },
                    { company: 'Company Name', type: 'Site Prep', amount: '$100K-$250K' }
                  ].map((story, i) => (
                    <div key={i} className="p-4 bg-gray-50 rounded border opacity-50">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <p className="font-semibold text-gray-700">{story.company}</p>
                          <p className="text-sm text-gray-500">{story.type}</p>
                        </div>
                        <Badge variant="outline" className="text-gray-400 border-gray-300">
                          {story.amount}
                        </Badge>
                      </div>
                      <div className="h-8 bg-gray-200 rounded w-full animate-pulse mb-2"></div>
                      <Button size="sm" variant="outline" disabled>Learn More</Button>
                    </div>
                  ))}
                </div>
              }
              footer="Real examples from contractors like you"
              isActive={false}
            />

            {/* Widget 4: Bid-Specific Support */}
            <SBAResourceWidget
              title="Resources for Your Active Bids"
              icon={<Link2 className="h-6 w-6" />}
              placeholderContent={
                <div className="space-y-4">
                  <div className="flex items-center gap-3 p-4 bg-blue-50 rounded border border-blue-200">
                    <Link2 className="h-5 w-5 text-blue-600" />
                    <p className="text-sm text-gray-700">Connected to your bid tracking system</p>
                  </div>
                  <p className="text-sm text-gray-500">
                    When you have active bids, we'll show relevant SBA resources here
                  </p>
                  <div className="space-y-2 opacity-50">
                    <div className="p-3 bg-gray-50 rounded border">
                      <p className="text-sm text-gray-600">Contract requires $500K+ bonding → SBA Bond Program Available</p>
                    </div>
                    <div className="p-3 bg-gray-50 rounded border">
                      <p className="text-sm text-gray-600">VA set-aside opportunity → Recommended SBA workshop on VA contracting</p>
                    </div>
                  </div>
                </div>
              }
              footer="Auto-matches SBA resources to your pipeline"
              isActive={false}
            />

          </div>
        </section>


        {/* SECTION 9: TODAY'S PRIORITIES */}
        <section>
          <h2 className="text-2xl font-bold text-[#1e3a8a] mb-4">⚡ YOUR ACTION ITEMS FOR TODAY</h2>
          <Card className="bg-white border-[#e5e7eb]">
            <CardContent className="pt-6 space-y-6">
              {/* High Priority Section */}
              <div>
                <h3 className="font-bold text-[#dc2626] mb-3 text-lg">High Priority (Complete by EOD):</h3>
                <div className="space-y-2">
                  {actionItems.filter(i => i.priority === 'high').map(item => (
                    <ActionChecklistItem
                      key={item.id}
                      {...item}
                      onToggle={() => toggleActionItem(item.id)}
                    />
                  ))}
                </div>
              </div>
              
              {/* Medium Priority Section */}
              <div>
                <h3 className="font-bold text-[#f59e0b] mb-3 text-lg">Medium Priority (This Week):</h3>
                <div className="space-y-2">
                  {actionItems.filter(i => i.priority === 'medium').map(item => (
                    <ActionChecklistItem
                      key={item.id}
                      {...item}
                      onToggle={() => toggleActionItem(item.id)}
                    />
                  ))}
                </div>
              </div>
              
              {/* Administrative Section */}
              <div>
                <h3 className="font-bold text-[#6b7280] mb-3 text-lg">Administrative:</h3>
                <div className="space-y-2">
                  {actionItems.filter(i => i.priority === 'admin').map(item => (
                    <ActionChecklistItem
                      key={item.id}
                      {...item}
                      onToggle={() => toggleActionItem(item.id)}
                    />
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* FOOTER SECTION */}
        <footer className="border-t pt-6 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 bg-[#16a34a] rounded-full"></span>
              <span className="text-[#1f2937]">GovExpert Integration: <span className="font-semibold">Active</span> (Last sync: 6 hours ago)</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 bg-[#16a34a] rounded-full"></span>
              <span className="text-[#1f2937]">Slack Notifications: <span className="font-semibold">Connected</span> (3 new alerts today)</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 bg-[#f59e0b] rounded-full"></span>
              <span className="text-[#1f2937]">Automation Status: <span className="font-semibold">Phase 1</span> (Manual tracking + automation)</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[#1f2937]">Next System Update: <span className="font-semibold">Phase 2 automation - Feb 2026</span></span>
            </div>
          </div>
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-3 text-sm text-[#6b7280]">
            <div className="space-y-1">
              <div>Last Updated: <span className="font-semibold">October 27, 2025 at 9:42 AM EST</span></div>
              <div>Data Refresh: <span className="font-semibold">Every 6 hours via GovExpert</span></div>
            </div>
            <Badge variant="outline" className="text-xs border-[#3b82f6] text-[#3b82f6]">
              📊 Sample Data - This dashboard displays realistic example opportunities for demonstration purposes. Live data will be connected in Phase 2.
            </Badge>
          </div>
        </footer>

      </div>

      {/* SBA Info Modal */}
      <SBAInfoModal 
        open={showSBAModal} 
        onOpenChange={setShowSBAModal}
        onSave={handleSaveSBAInfo}
      />
    </DashboardLayout>
  );
};

export default Dashboard;
