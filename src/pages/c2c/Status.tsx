import { DashboardLayout } from '@/components/c2c/DashboardLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { Separator } from '@/components/ui/separator';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { 
  Award, 
  Building2, 
  Target, 
  AlertTriangle, 
  Bell, 
  FileText, 
  Clock, 
  Zap, 
  CheckCircle2, 
  Shield, 
  Users,
  ChevronDown,
  Check,
  X,
  ExternalLink,
  Copy,
  LayoutDashboard,
  ArrowRight,
  BookOpen,
  Star,
  TrendingUp,
  Wrench
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { REQUIRED_DOCUMENTS } from '@/lib/c2c/documents';
import { bidUpdates } from '@/lib/c2c/bidUpdatesData';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Status = () => {
  const navigate = useNavigate();

  // Copy to clipboard functionality
  const [copiedItem, setCopiedItem] = useState<string | null>(null);
  
  // Pagination for Recent Updates
  const [visibleUpdates, setVisibleUpdates] = useState(4);

  const copyToClipboard = async (text: string, itemName: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedItem(itemName);
      setTimeout(() => setCopiedItem(null), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  // SAM.gov expiration warning
  const samExpirationDate = new Date('2026-02-16');
  const today = new Date();
  const daysUntilExpiration = Math.ceil((samExpirationDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
  const isExpiringSoon = daysUntilExpiration <= 60;

  // Calculate document completion
  const totalDocs = REQUIRED_DOCUMENTS.length; // 86
  const completedDocs = 5;
  const completionPercentage = Math.round((completedDocs / totalDocs) * 100); // 6%

  // Readiness score from Insights page
  const readinessScore = 67;
  
  const getScoreColor = (score: number) => {
    if (score >= 76) return 'bg-gov-green';
    if (score >= 51) return 'bg-gov-amber';
    return 'bg-gov-red';
  };

  const handleMeetingNavigation = (meetingId: number) => {
    navigate(`/c2c/meetings#meeting-${meetingId}`);
  };

  const handleBidNavigation = () => {
    navigate('/c2c/bid');
  };

  const handleResourcesNavigation = () => {
    navigate('/c2c/resources#consultant-comparison');
  };

  const handleDeliverablesNavigation = () => {
    navigate('/c2c/resources#consultants');
  };

  // Recent updates data
  const recentUpdates = [
    {
      date: 'Nov 18, 2025',
      title: 'Full Team Progress Review Meeting',
      description: 'C2C owners and consultants reviewed active bidding progress, resolved critical dashboard date accuracy issues, and finalized 24/7 voice agent implementation ready for production',
      status: 'green',
      action: () => handleMeetingNavigation(12),
      actionLabel: 'View Notes'
    },
    {
      date: 'Nov 17, 2025',
      title: 'Harry\'s Critical Pre-Qualification Takeaways',
      description: '5 Critical Updates Added - Mandatory compliance requirements, submittal deadlines, and strategic recommendations for FWC Roof Replacement bid',
      status: 'red',
      action: () => navigate('/c2c/bid/updates'),
      actionLabel: 'View Updates'
    },
    {
      date: 'Nov 12, 2025',
      title: 'Strategy Session with Harry Edelman',
      description: '10:00 AM - Government Contracting Consultant Engagement & Bid-Readiness Roadmap',
      status: 'green',
      action: () => handleMeetingNavigation(11),
      actionLabel: 'View Notes'
    },
    {
      date: 'Nov 11, 2025',
      title: 'Added David\'s Deliverable to Resources',
      description: 'Complete SDVOSB Bidding Process Playbook now available for download with tactical frameworks and templates',
      status: 'green',
      action: handleDeliverablesNavigation,
      actionLabel: 'View Deliverables'
    },
    {
      date: 'Nov 10, 2025',
      title: 'Added Harry\'s Supporting Documents',
      description: 'Detailed Review Document and Live Opportunities Tracker (Excel) now available with 100+ filtered opportunities',
      status: 'green',
      action: handleDeliverablesNavigation,
      actionLabel: 'View Deliverables'
    },
    {
      date: 'Nov 9, 2025',
      title: 'Dashboard Enhanced with Critical Codes & Document Resources',
      description: 'Added critical codes display (UEI, CAGE, DUNS, SAM.gov expiration) as highest priority section plus streamlined document resources',
      status: 'green',
      action: null,
      actionLabel: null
    },
    {
      date: 'Nov 8, 2025',
      title: 'Acronyms Glossary Feature Launched',
      description: 'New top-right "Acronyms" button provides instant access to categorized government contracting terminology across all pages',
      status: 'green',
      action: null,
      actionLabel: null
    },
    {
      date: 'Nov 7, 2025',
      title: 'Strategy Call with EverPeakAI Team',
      description: '9:00 AM - Dashboard Review, Bid Strategy & FWC Opportunity Discussion',
      status: 'green',
      action: () => handleMeetingNavigation(10),
      actionLabel: 'View Notes'
    },
    {
      date: 'Nov 5, 2025',
      title: 'New Bid Opportunity Page Created',
      description: 'First sample opportunity generated from Phil\'s bid package documents',
      status: 'green',
      action: handleBidNavigation,
      actionLabel: 'View Bid'
    },
    {
      date: 'Nov 5, 2025',
      title: 'Consultant Comparison Analysis Complete',
      description: 'Detailed comparison of strengths, weaknesses, and fit for C2C\'s needs',
      status: 'green',
      action: handleResourcesNavigation,
      actionLabel: 'View Comparison'
    },
    {
      date: 'Nov 3, 2025',
      title: 'Call with David Altfeder',
      description: '4:00 PM - Bid Strategy & Discovery Session',
      status: 'orange',
      action: () => handleMeetingNavigation(8),
      actionLabel: 'View Notes'
    },
    {
      date: 'Nov 4, 2025',
      title: 'Call with Harry Edelman',
      description: '12:00 PM - Consultant Onboarding',
      status: 'orange',
      action: () => handleMeetingNavigation(7),
      actionLabel: 'View Notes'
    },
    {
      date: 'Nov 4, 2025',
      title: 'Call with Bertram Imo',
      description: '1:00 PM - Consultant Interview',
      status: 'orange',
      action: () => handleMeetingNavigation(9),
      actionLabel: 'View Notes'
    }
  ];

  const handleLoadMore = () => {
    setVisibleUpdates(prev => prev + 5);
  };

  // Critical documents checklist
  const criticalDocuments = [
    { name: 'Capability Statement', status: 'in-progress', detail: 'David working on it - Week 1', icon: '🟡' },
    { name: 'SAM.gov Registration', status: 'active', detail: 'Active, needs optimization', icon: '🟢' },
    { name: 'Past Performance References', status: 'partial', detail: '2 of 5 complete', icon: '🟡' },
    { name: 'Insurance Certificates', status: 'unknown', detail: 'Status unknown', icon: '❓' },
    { name: 'Bonding Capacity Documentation', status: 'pending', detail: 'Pending', icon: '🔴' },
  ];

  // State for collapsible success factors
  const [openFactors, setOpenFactors] = useState<Record<string, boolean>>({});

  const toggleFactor = (id: string) => {
    setOpenFactors(prev => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <DashboardLayout activePage="status">
      {/* Critical Alert Banner */}
      <Alert className="mb-8 border-2 border-red-500 bg-red-50 dark:bg-red-950/20">
        <Bell className="h-5 w-5 text-red-600 animate-pulse" />
        <AlertTitle className="text-red-900 dark:text-red-100 text-lg font-bold">
          New Critical Updates from Harry Edelman
        </AlertTitle>
        <AlertDescription className="text-red-800 dark:text-red-200 mt-2">
          Important bid strategy insights and mandatory requirements have been identified. 
          <span className="font-semibold"> {bidUpdates.filter(u => u.priority === 'critical').length} critical updates</span> require 
          immediate attention before submission.
        </AlertDescription>
        <Button 
          onClick={() => navigate('/c2c/bid/updates')}
          className="mt-4 bg-red-600 hover:bg-red-700 text-white"
        >
          <AlertTriangle className="mr-2 h-4 w-4" />
          View All Updates
        </Button>
      </Alert>

      <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100">
        {/* SECTION 1: HERO - Executive Summary Banner */}
        <div 
          className="relative w-full py-16 px-6"
          style={{
            background: 'linear-gradient(135deg, #0A2240 0%, #1e3a8a 100%)'
          }}
        >
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
              {/* Column 1: Company Info */}
              <div className="text-white">
                <div className="flex items-center gap-4 mb-4">
                  <div className="bg-gradient-to-br from-yellow-400 to-orange-500 px-6 py-3 rounded-xl shadow-lg flex items-center gap-2">
                    <Award className="h-6 w-6 text-white" />
                    <span className="font-bold text-white">SDVOSB Certified</span>
                    <span className="text-sm text-white/90">Oct 2025</span>
                  </div>
                </div>
                <h1 className="text-4xl lg:text-5xl font-bold mb-2">C2C BIDOPS</h1>
                <p className="text-lg text-blue-200/80 mb-4 italic">
                  Your Complete Contracting Readiness Status
                </p>
                <p className="text-xl text-blue-200 mb-2">Sunrise, Florida</p>
                <div className="space-y-2 mb-4">
                  <div className="bg-white/10 backdrop-blur px-4 py-2 rounded-lg">
                    <span className="text-sm text-blue-200">Operations:</span>
                    <span className="ml-2 font-semibold">Phil Wright</span>
                  </div>
                  <div className="bg-white/10 backdrop-blur px-4 py-2 rounded-lg">
                    <span className="text-sm text-blue-200">SDVOSB Partner:</span>
                    <span className="ml-2 font-semibold">Blake Harkcom</span>
                  </div>
                </div>
                <p className="text-lg text-blue-100 mb-2">
                  Status: <span className="font-semibold text-yellow-300">Brand new to government contracting</span>
                </p>
                <p className="text-lg text-blue-100">
                  Current Phase: <span className="font-bold text-orange-300">Pre-Launch</span>
                </p>
              </div>

              {/* Column 2: Essential Resources */}
              <div className="bg-white/10 backdrop-blur rounded-2xl p-6 border border-white/20">
                <h3 className="text-white font-bold text-lg mb-4 flex items-center gap-2">
                  <BookOpen className="h-5 w-5" />
                  ESSENTIAL RESOURCES
                </h3>
                <div className="space-y-2">
                  <Button
                    variant="ghost"
                    className="w-full justify-between text-white bg-white/5 hover:bg-white/10 text-sm h-10"
                    onClick={() => window.open('/c2c/documents/business-basics-checklist.pdf', '_blank')}
                  >
                    <span className="flex items-center gap-2">
                      📄 Business Basics Checklist
                    </span>
                    <ExternalLink className="h-4 w-4 flex-shrink-0" />
                  </Button>
                  
                  <Button
                    variant="ghost"
                    className="w-full justify-between text-white bg-white/5 hover:bg-white/10 text-sm h-10"
                    onClick={() => window.open('/c2c/documents/gib-readiness-guide.pdf', '_blank')}
                  >
                    <span className="flex items-center gap-2">
                      📘 GIB Readiness Guide
                    </span>
                    <ExternalLink className="h-4 w-4 flex-shrink-0" />
                  </Button>
                  
                  <Button
                    variant="ghost"
                    className="w-full justify-between text-white bg-white/5 hover:bg-white/10 text-sm h-10"
                    onClick={() => window.open('/c2c/documents/sam-gov-primer.pdf', '_blank')}
                  >
                    <span className="flex items-center gap-2">
                      📗 SAM.gov Primer
                    </span>
                    <ExternalLink className="h-4 w-4 flex-shrink-0" />
                  </Button>
                  
                  <Button
                    variant="ghost"
                    className="w-full justify-between text-white bg-white/5 hover:bg-white/10 text-sm h-10"
                    onClick={() => window.open('/c2c/documents/capability-statement-primer.pdf', '_blank')}
                  >
                    <span className="flex items-center gap-2">
                      📊 Capability Statement Primer
                    </span>
                    <ExternalLink className="h-4 w-4 flex-shrink-0" />
                  </Button>
                  
                  <Button
                    variant="ghost"
                    className="w-full justify-between text-white bg-white/5 hover:bg-white/10 text-sm h-10"
                    onClick={() => window.open('/c2c/documents/sam-gov-entity-info.pdf', '_blank')}
                  >
                    <span className="flex items-center gap-2">
                      🔗 SAM.gov Entity Profile
                    </span>
                    <ExternalLink className="h-4 w-4 flex-shrink-0" />
                  </Button>
                </div>
              </div>

              {/* Column 3: Readiness Score */}
              <div className="bg-white/10 backdrop-blur rounded-2xl p-8 text-center border border-white/20">
                <h3 className="text-white text-xl mb-4">Readiness Score</h3>
                <div className="relative w-40 h-40 mx-auto mb-4">
                  <svg className="transform -rotate-90 w-40 h-40">
                    <circle
                      cx="80"
                      cy="80"
                      r="70"
                      stroke="rgba(255,255,255,0.2)"
                      strokeWidth="12"
                      fill="transparent"
                    />
                    <circle
                      cx="80"
                      cy="80"
                      r="70"
                      stroke="#f59e0b"
                      strokeWidth="12"
                      fill="transparent"
                      strokeDasharray={`${2 * Math.PI * 70}`}
                      strokeDashoffset={`${2 * Math.PI * 70 * (1 - readinessScore / 100)}`}
                      strokeLinecap="round"
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-5xl font-bold text-white">{readinessScore}</span>
                  </div>
                </div>
                <p className="text-blue-200 text-sm">Out of 100</p>
              </div>
            </div>

            {/* NEW: Dashboard Information Grid */}
            <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
              
              {/* Column 1: Critical Codes */}
              <div className="bg-white/10 backdrop-blur rounded-xl p-6 border border-white/20">
                <h3 className="text-white font-bold text-lg mb-4 flex items-center gap-2">
                  <FileText className="h-5 w-5" />
                  CRITICAL CODES
                </h3>
                <div className="space-y-3">
                  {/* UEI */}
                  <div className="bg-white/5 rounded-lg p-3">
                    <div className="text-sm text-blue-200 mb-1">UEI</div>
                    <div className="flex items-center justify-between">
                      <span className="text-white font-mono text-base">GKNVW6XL2K65</span>
                      <Button 
                        size="sm"
                        variant="ghost"
                        onClick={() => copyToClipboard('GKNVW6XL2K65', 'uei')}
                        className="text-white hover:bg-white/20 h-8 w-8 p-0"
                      >
                        {copiedItem === 'uei' ? (
                          <Check className="h-4 w-4 text-green-400" />
                        ) : (
                          <Copy className="h-4 w-4" />
                        )}
                      </Button>
                    </div>
                  </div>

                  {/* CAGE Code */}
                  <div className="bg-white/5 rounded-lg p-3">
                    <div className="text-sm text-blue-200 mb-1">CAGE Code</div>
                    <div className="flex items-center justify-between">
                      <span className="text-white font-mono text-base">0ZPA2</span>
                      <Button 
                        size="sm"
                        variant="ghost"
                        onClick={() => copyToClipboard('0ZPA2', 'cage')}
                        className="text-white hover:bg-white/20 h-8 w-8 p-0"
                      >
                        {copiedItem === 'cage' ? (
                          <Check className="h-4 w-4 text-green-400" />
                        ) : (
                          <Copy className="h-4 w-4" />
                        )}
                      </Button>
                    </div>
                  </div>

                  {/* DUNS */}
                  <div className="bg-white/5 rounded-lg p-3">
                    <div className="text-sm text-blue-200 mb-1">DUNS</div>
                    <div className="flex items-center justify-between">
                      <span className="text-white/60 italic text-base">To be added</span>
                      <Button 
                        size="sm"
                        variant="ghost"
                        disabled
                        className="text-white/40 h-8 w-8 p-0"
                      >
                        <Copy className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>

                  {/* SAM.gov Expiration */}
                  <div className="bg-white/5 rounded-lg p-3">
                    <div className="text-sm text-blue-200 mb-1">SAM.gov Expiration</div>
                    <div className="flex items-center justify-between">
                      <span className={`text-base font-semibold ${isExpiringSoon ? 'text-red-400' : 'text-white'}`}>
                        Feb 16, 2026
                      </span>
                      <Button 
                        size="sm"
                        variant="ghost"
                        onClick={() => copyToClipboard('Feb 16, 2026', 'sam')}
                        className="text-white hover:bg-white/20 h-8 w-8 p-0"
                      >
                        {copiedItem === 'sam' ? (
                          <Check className="h-4 w-4 text-green-400" />
                        ) : (
                          <Copy className="h-4 w-4" />
                        )}
                      </Button>
                    </div>
                  </div>
                </div>
              </div>

          {/* Column 2: NAICS Codes - Highest & Secondary Priority */}
          <div className="space-y-4">
            
            {/* Highest Priority */}
            <div className="bg-white/10 backdrop-blur rounded-xl p-4 border-2 border-yellow-500/30">
              <h3 className="text-white font-bold text-sm mb-3 flex items-center gap-2">
                <Star className="h-4 w-4 text-yellow-500" />
                HIGHEST PRIORITY
              </h3>
              <div className="space-y-2">
                {[
                  { code: '238160', name: 'Roofing Contractors' },
                  { code: '562910', name: 'Remediation Services' },
                ].map((naics) => (
                  <div key={naics.code} className="bg-white/5 rounded-lg p-3">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex-1">
                        <div className="text-white font-bold text-2xl mb-1">{naics.code}</div>
                        <div className="text-sm text-blue-200">{naics.name}</div>
                      </div>
                      <Button 
                        size="sm"
                        variant="ghost"
                        onClick={() => copyToClipboard(naics.code, `naics-${naics.code}`)}
                        className="text-white hover:bg-white/20 h-8 w-8 p-0 flex-shrink-0"
                      >
                        {copiedItem === `naics-${naics.code}` ? (
                          <Check className="h-4 w-4 text-green-400" />
                        ) : (
                          <Copy className="h-4 w-4" />
                        )}
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Secondary Priority */}
            <div className="bg-white/10 backdrop-blur rounded-xl p-4 border border-blue-400/30">
              <h3 className="text-white font-bold text-sm mb-3 flex items-center gap-2">
                <TrendingUp className="h-4 w-4 text-blue-400" />
                SECONDARY PRIORITY
              </h3>
              <div className="space-y-2">
                {[
                  { code: '238910', name: 'Site Preparation Contractors' },
                  { code: '236220', name: 'Commercial and Institutional Building Construction' },
                ].map((naics) => (
                  <div key={naics.code} className="bg-white/5 rounded-lg p-3">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex-1">
                        <div className="text-white font-bold text-2xl mb-1">{naics.code}</div>
                        <div className="text-sm text-blue-200">{naics.name}</div>
                      </div>
                      <Button 
                        size="sm"
                        variant="ghost"
                        onClick={() => copyToClipboard(naics.code, `naics-${naics.code}`)}
                        className="text-white hover:bg-white/20 h-8 w-8 p-0 flex-shrink-0"
                      >
                        {copiedItem === `naics-${naics.code}` ? (
                          <Check className="h-4 w-4 text-green-400" />
                        ) : (
                          <Copy className="h-4 w-4" />
                        )}
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Column 3: Supporting Trades */}
          <div>
            <div className="bg-white/10 backdrop-blur rounded-xl p-4 border border-white/20">
              <h3 className="text-white font-bold text-sm mb-3 flex items-center gap-2">
                <Wrench className="h-4 w-4 text-gray-300" />
                SUPPORTING TRADES
              </h3>
              <div className="space-y-2">
                {[
                  { code: '238310', name: 'Drywall and Insulation Contractors' },
                  { code: '238320', name: 'Painting and Wall Covering Contractors' },
                  { code: '238990', name: 'All Other Specialty Trade Contractors' },
                ].map((naics) => (
                  <div key={naics.code} className="bg-white/5 rounded-lg p-3">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex-1">
                        <div className="text-white font-bold text-2xl mb-1">{naics.code}</div>
                        <div className="text-sm text-blue-200">{naics.name}</div>
                      </div>
                      <Button 
                        size="sm"
                        variant="ghost"
                        onClick={() => copyToClipboard(naics.code, `naics-${naics.code}`)}
                        className="text-white hover:bg-white/20 h-8 w-8 p-0 flex-shrink-0"
                      >
                        {copiedItem === `naics-${naics.code}` ? (
                          <Check className="h-4 w-4 text-green-400" />
                        ) : (
                          <Copy className="h-4 w-4" />
                        )}
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-6 py-12 space-y-12">
          {/* Recent Updates Block */}
          <Card className="border-2 border-blue-300 shadow-lg">
            <CardHeader className="bg-blue-50">
              <CardTitle className="text-xl flex items-center gap-2">
                <Bell className="h-5 w-5 text-blue-600" />
                Recent Updates
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="space-y-4">
                {recentUpdates.slice(0, visibleUpdates).map((update, index) => (
                  <div 
                    key={index} 
                    className="flex items-center justify-between p-4 bg-white rounded-lg border hover:shadow-md transition-all"
                  >
                    <div className="flex items-center gap-4">
                      <div className="text-sm text-gray-500 min-w-[140px]">{update.date}</div>
                      <div className={`h-2 w-2 rounded-full ${update.status === 'green' ? 'bg-green-500' : 'bg-orange-500'}`}></div>
                      <div>
                        <p className="font-semibold text-gray-900">{update.title}</p>
                        <p className="text-sm text-gray-600">{update.description}</p>
                      </div>
                    </div>
                    {update.action && (
                      <Button 
                        size="sm"
                        onClick={update.action}
                        className="flex items-center gap-2 bg-blue-600 text-white hover:bg-[#FF6B1A] hover:text-white transition-all duration-300 shadow-md hover:shadow-lg"
                      >
                        {update.actionLabel}
                        <ExternalLink className="h-3 w-3" />
                      </Button>
                    )}
                  </div>
                ))}
              </div>
              
              {/* Load More Button */}
              {visibleUpdates < recentUpdates.length && (
                <div className="mt-6 text-center">
                  <Button
                    onClick={handleLoadMore}
                    variant="outline"
                    className="flex items-center gap-2 mx-auto bg-blue-50 border-blue-300 text-blue-700 hover:bg-blue-100 hover:border-blue-400 transition-all shadow-sm hover:shadow-md"
                  >
                    Load More Updates
                    <ChevronDown className="h-4 w-4" />
                  </Button>
                  <p className="text-sm text-gray-500 mt-2">
                    Showing {visibleUpdates} of {recentUpdates.length} updates
                  </p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* SECTION 2: The Golden Opportunity - Bottom Line */}
          <Card className="border-4 border-orange-400 shadow-xl">
            <CardHeader className="bg-gradient-to-r from-orange-50 to-yellow-50">
              <CardTitle className="text-2xl text-center">The Golden Opportunity</CardTitle>
              <CardDescription className="text-center text-lg text-gray-700 mt-2">
                You have a massive competitive advantage but are currently overwhelmed by the complexity of government contracting. 
                <br />
                <span className="font-semibold text-gray-900">You need three things immediately:</span>
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Process Foundation */}
                <Card className="border-2 border-blue-200 hover:shadow-lg transition-all">
                  <CardHeader>
                    <div className="flex items-center justify-between mb-2">
                      <Building2 className="h-10 w-10 text-blue-600" />
                      <Badge className="bg-yellow-500">Proposal Under Review</Badge>
                    </div>
                    <CardTitle className="text-xl">Process Foundation 🏗️</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-700 mb-2">Consultant to guide SAM.gov setup</p>
                    <p className="text-sm text-gray-600 font-medium">David Altfeder - Decision by Nov 1</p>
                  </CardContent>
                </Card>

                {/* Automation System */}
                <Card className="border-2 border-purple-200 hover:shadow-lg transition-all">
                  <CardHeader>
                    <div className="flex items-center justify-between mb-2">
                      <Zap className="h-10 w-10 text-purple-600" />
                      <Badge className="bg-blue-500">Planning</Badge>
                    </div>
                    <CardTitle className="text-xl">Automation System 🤖</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-700 mb-2">Handle opportunity monitoring and updates</p>
                    <p className="text-sm text-gray-600 font-medium">EverPeakAI automation - 4-6 week timeline</p>
                  </CardContent>
                </Card>

                {/* Strategic Focus */}
                <Card className="border-2 border-green-200 hover:shadow-lg transition-all">
                  <CardHeader>
                    <div className="flex items-center justify-between mb-2">
                      <Target className="h-10 w-10 text-green-600" />
                      <Badge className="bg-green-500">Analysis Complete</Badge>
                    </div>
                    <CardTitle className="text-xl">Strategic Focus 🎯</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-700 mb-2">Prioritize high-value NAICS codes with low competition</p>
                    <p className="text-sm text-gray-600 font-medium">Ready to execute - Focus on 238160 & 562910</p>
                  </CardContent>
                </Card>
              </div>
            </CardContent>
          </Card>

          {/* SECTION 3: Your Competitive Advantages */}
          <div>
            <h2 className="text-3xl font-bold text-gov-navy mb-6">Your Competitive Advantages</h2>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* SDVOSB Golden Ticket */}
              <Card className="border-4 border-yellow-400 bg-gradient-to-br from-yellow-50 to-orange-50 hover:shadow-xl transition-all">
                <CardHeader>
                  <div className="flex items-center gap-3 mb-3">
                    <Award className="h-12 w-12 text-yellow-600" />
                    <Badge className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white text-sm px-4 py-1">
                      UNFAIR ADVANTAGE
                    </Badge>
                  </div>
                  <CardTitle className="text-2xl">🎯 The SDVOSB Golden Ticket</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3 text-gray-700">
                    <li className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                      <span>On SDVOSB set-asides, if you're the only qualified bidder, you automatically win</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                      <span>Federal agencies have SDVOSB quotas they must fill</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                      <span>Less competition in this category than general small business pools</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                      <span>Competitors without this certification can't even bid on these opportunities</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>

              {/* Prime Contractor Model */}
              <Card className="border-4 border-blue-400 bg-gradient-to-br from-blue-50 to-cyan-50 hover:shadow-xl transition-all">
                <CardHeader>
                  <div className="flex items-center gap-3 mb-3">
                    <Building2 className="h-12 w-12 text-blue-600" />
                    <Badge className="bg-blue-600 text-white text-sm px-4 py-1">
                      YOUR GROWTH ENGINE
                    </Badge>
                  </div>
                  <CardTitle className="text-2xl">🏗️ Prime Contractor Model</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3 text-gray-700">
                    <li className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                      <span>Bid on contracts anywhere in the U.S.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                      <span>Subcontract work to local qualified contractors</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                      <span>Focus on bidding excellence and sourcing rather than direct execution</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                      <span>Scalable beyond Florida once system is established</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>

              {/* Strategic NAICS Code Portfolio */}
              <Card className="border-4 border-orange-400 bg-gradient-to-br from-orange-50 to-red-50 hover:shadow-xl transition-all">
                <CardHeader>
                  <div className="flex items-center gap-3 mb-3">
                    <Target className="h-12 w-12 text-orange-600" />
                  </div>
                  <CardTitle className="text-2xl">📊 Strategic NAICS Code Portfolio</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex flex-wrap gap-2 mb-4">
                      <Badge variant="outline">238160</Badge>
                      <Badge variant="outline">562910</Badge>
                      <Badge variant="outline">236220</Badge>
                      <Badge variant="outline">238910</Badge>
                      <Badge variant="outline">238320</Badge>
                      <Badge variant="outline">238350</Badge>
                      <Badge variant="outline">561720</Badge>
                    </div>
                    <div className="bg-white rounded-lg p-4 space-y-2">
                      <div className="flex justify-between">
                        <span className="font-semibold">Total Market:</span>
                        <span className="text-green-600 font-bold">$40.3B</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="font-semibold">Contracts Ready:</span>
                        <span className="text-blue-600 font-bold">41,490</span>
                      </div>
                    </div>
                    <div className="bg-orange-100 rounded-lg p-4 border-2 border-orange-300">
                      <p className="font-bold text-orange-800 mb-2">Priority Tier 1:</p>
                      <ul className="space-y-1 text-sm text-gray-700">
                        <li><span className="font-semibold">238160 - Roofing:</span> $601M, 1,548 contracts</li>
                        <li><span className="font-semibold">562910 - Remediation:</span> $7.9B, 6,011 contracts</li>
                      </ul>
                    </div>
                    <p className="text-center italic text-gray-600 text-sm mt-4">
                      "These are your 'lanes' for bidding"
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* SECTION 4: Critical Pain Points */}
          <div>
            <h2 className="text-3xl font-bold text-gov-navy mb-6">Critical Pain Points - What You're Facing</h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Information Overload */}
              <Card className="border-l-8 border-red-500 bg-red-50">
                <CardHeader>
                  <div className="flex items-center justify-between mb-2">
                    <AlertTriangle className="h-10 w-10 text-red-600" />
                    <Badge className="bg-red-600 text-white">HIGH SEVERITY</Badge>
                  </div>
                  <CardTitle className="text-xl">🔴 Information Overload</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div>
                      <p className="font-semibold text-gray-900">Problem:</p>
                      <p className="text-gray-700">SAM.gov + 2,000+ state/county/local portals</p>
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">Impact:</p>
                      <p className="text-gray-700">Impossible to manually monitor - Missing opportunities = lost revenue</p>
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">Solution Status:</p>
                      <Badge className="bg-yellow-500">Automation planned (Phase 2, Weeks 3-8)</Badge>
                    </div>
                    <div className="bg-white p-3 rounded border border-red-200">
                      <p className="font-semibold text-red-700">Action: Meet with EverPeakAI to start automation</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* The Update Problem */}
              <Card className="border-l-8 border-red-700 bg-red-100 animate-pulse">
                <CardHeader>
                  <div className="flex items-center justify-between mb-2">
                    <Bell className="h-10 w-10 text-red-700" />
                    <Badge className="bg-red-700 text-white animate-pulse">CRITICAL</Badge>
                  </div>
                  <CardTitle className="text-xl">🚨 The Update Problem</CardTitle>
                  <CardDescription className="text-2xl font-bold text-red-800 mt-2">
                    YOUR BIGGEST RISK
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div>
                      <p className="font-semibold text-gray-900">Problem:</p>
                      <p className="text-gray-700">Bid requirements change via addendums after initial posting</p>
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">Impact:</p>
                      <p className="text-gray-700">Missing ONE addendum = automatic disqualification + damaged reputation</p>
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">Current Risk:</p>
                      <Badge className="bg-red-700 text-white">HIGH - Manual checking impossible at scale</Badge>
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">Solution Status:</p>
                      <Badge className="bg-orange-600 text-white">Automation mission-critical priority</Badge>
                    </div>
                    <div className="bg-red-200 p-3 rounded border-2 border-red-700">
                      <p className="font-semibold text-red-900">Timeline: Must solve before first bid</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Document Complexity */}
              <Card className="border-l-8 border-orange-500 bg-orange-50">
                <CardHeader>
                  <div className="flex items-center justify-between mb-2">
                    <FileText className="h-10 w-10 text-orange-600" />
                    <Badge className="bg-orange-500 text-white">WARNING</Badge>
                  </div>
                  <CardTitle className="text-xl">⚠️ Document Complexity</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div>
                      <p className="font-semibold text-gray-900">Problem:</p>
                      <p className="text-gray-700">100+ page bid packages with 10+ addendums per bid</p>
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">Impact:</p>
                      <p className="text-gray-700">Federal/state/county formats all different - "Shredding" takes hours</p>
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900 mb-2">Progress:</p>
                      <div className="space-y-1">
                        <div className="flex justify-between text-sm">
                          <span>{completedDocs} of {totalDocs} documents complete</span>
                          <span className="font-bold">{completionPercentage}%</span>
                        </div>
                        <Progress value={completionPercentage} className="h-2" />
                      </div>
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">Solution Status:</p>
                      <Badge className="bg-yellow-500">Consultant assistance (David Altfeder)</Badge>
                    </div>
                    <div className="bg-white p-3 rounded border border-orange-200">
                      <p className="font-semibold text-orange-700">Timeline: Core documents by Week 4</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Missing Critical Documents */}
              <Card className="border-l-8 border-red-600 bg-red-50">
                <CardHeader>
                  <div className="flex items-center justify-between mb-2">
                    <Clock className="h-10 w-10 text-red-600" />
                    <Badge className="bg-red-600 text-white">BLOCKING FIRST BID</Badge>
                  </div>
                  <CardTitle className="text-xl">❌ Missing Critical Documents</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <p className="font-semibold text-gray-900 mb-3">Required Documents:</p>
                    <div className="space-y-2">
                      {criticalDocuments.map((doc, index) => (
                        <div key={index} className="flex items-start gap-3 bg-white p-3 rounded border border-gray-200">
                          <span className="text-xl mt-0.5">{doc.icon}</span>
                          <div className="flex-1">
                            <p className="font-medium text-gray-900">{doc.name}</p>
                            <p className="text-sm text-gray-600">{doc.detail}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="bg-red-200 p-3 rounded border-2 border-red-600 mt-4">
                      <p className="font-semibold text-red-900">Action Required: Complete by November 22</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* SECTION 5: Critical Success Factors */}
          <div>
            <h2 className="text-3xl font-bold text-gov-navy mb-6">Critical Success Factors</h2>
            <div className="space-y-4">
              {/* Speed is Everything */}
              <Card className="border-l-4 border-red-500">
                <Collapsible open={openFactors['speed']} onOpenChange={() => toggleFactor('speed')}>
                  <CardHeader className="cursor-pointer" onClick={() => toggleFactor('speed')}>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <Zap className="h-8 w-8 text-red-600" />
                        <div>
                          <CardTitle className="text-xl">⚡ Speed is Everything</CardTitle>
                          <Badge className="bg-red-600 text-white mt-2">HIGH URGENCY</Badge>
                        </div>
                      </div>
                      <ChevronDown className={`h-6 w-6 transition-transform ${openFactors['speed'] ? 'rotate-180' : ''}`} />
                    </div>
                    <div className="mt-4 text-center">
                      <p className="text-2xl italic text-gray-700">"Every day that goes by is money missed"</p>
                    </div>
                  </CardHeader>
                  <CollapsibleContent>
                    <CardContent>
                      <ul className="space-y-2 text-gray-700">
                        <li className="flex items-start gap-2">
                          <Check className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                          <span>Your competitors are already winning while you're learning</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <Check className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                          <span>Outlast Roofing buddy is proving the model works</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <Check className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                          <span>Action over perfection - get first bid out in 30 days</span>
                        </li>
                      </ul>
                    </CardContent>
                  </CollapsibleContent>
                </Collapsible>
              </Card>

              {/* The Update Problem Must Be Solved */}
              <Card className="border-l-4 border-red-700 bg-red-50">
                <Collapsible open={openFactors['update']} onOpenChange={() => toggleFactor('update')}>
                  <CardHeader className="cursor-pointer" onClick={() => toggleFactor('update')}>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <Bell className="h-8 w-8 text-red-700" />
                        <div>
                          <CardTitle className="text-xl">🚨 The Update Problem Must Be Solved</CardTitle>
                          <div className="mt-2 space-y-1">
                            <Badge className="bg-red-700 text-white font-bold">#1 OPERATIONAL RISK</Badge>
                            <Badge className="bg-red-600 text-white ml-2">CRITICAL</Badge>
                          </div>
                        </div>
                      </div>
                      <ChevronDown className={`h-6 w-6 transition-transform ${openFactors['update'] ? 'rotate-180' : ''}`} />
                    </div>
                  </CardHeader>
                  <CollapsibleContent>
                    <CardContent>
                      <ul className="space-y-2 text-gray-700">
                        <li className="flex items-start gap-2">
                          <AlertTriangle className="h-5 w-5 text-red-600 mt-0.5 flex-shrink-0" />
                          <span>Missing ONE addendum = disqualification + damaged reputation</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <AlertTriangle className="h-5 w-5 text-red-600 mt-0.5 flex-shrink-0" />
                          <span>Automation isn't nice-to-have, it's mission-critical</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <AlertTriangle className="h-5 w-5 text-red-600 mt-0.5 flex-shrink-0" />
                          <span>Manual monitoring WILL fail at scale</span>
                        </li>
                      </ul>
                      <div className="mt-4 bg-red-200 p-3 rounded border border-red-300">
                        <p className="font-semibold text-red-900">Action Required: Prioritize automation with EverPeakAI</p>
                      </div>
                    </CardContent>
                  </CollapsibleContent>
                </Collapsible>
              </Card>

              {/* Quality Over Quantity */}
              <Card className="border-l-4 border-green-500">
                <Collapsible open={openFactors['quality']} onOpenChange={() => toggleFactor('quality')}>
                  <CardHeader className="cursor-pointer" onClick={() => toggleFactor('quality')}>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <CheckCircle2 className="h-8 w-8 text-green-600" />
                        <div>
                          <CardTitle className="text-xl">✨ Quality Over Quantity</CardTitle>
                          <Badge className="bg-green-600 text-white mt-2">PROVEN APPROACH</Badge>
                        </div>
                      </div>
                      <ChevronDown className={`h-6 w-6 transition-transform ${openFactors['quality'] ? 'rotate-180' : ''}`} />
                    </div>
                    <div className="mt-4 text-center">
                      <p className="text-xl italic text-gray-700">"5-10 carefully selected bids &gt; 50 spray-and-pray attempts"</p>
                    </div>
                  </CardHeader>
                  <CollapsibleContent>
                    <CardContent>
                      <ul className="space-y-2 text-gray-700">
                        <li className="flex items-start gap-2">
                          <Check className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                          <span>Each bid is building relationship with contracting officer</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <Check className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                          <span>Poor quality bid = burned bridge</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <Check className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                          <span>Your first wins will come from being thorough, not being first</span>
                        </li>
                      </ul>
                    </CardContent>
                  </CollapsibleContent>
                </Collapsible>
              </Card>

              {/* SDVOSB Advantage Must Be Leveraged */}
              <Card className="border-l-4 border-yellow-500 bg-gradient-to-r from-yellow-50 to-orange-50">
                <Collapsible open={openFactors['sdvosb']} onOpenChange={() => toggleFactor('sdvosb')}>
                  <CardHeader className="cursor-pointer" onClick={() => toggleFactor('sdvosb')}>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <Shield className="h-8 w-8 text-yellow-600" />
                        <div>
                          <CardTitle className="text-xl">🎖️ SDVOSB Advantage Must Be Leveraged</CardTitle>
                          <div className="mt-2 space-y-1">
                            <Badge className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white font-bold">Blake's Gift to the Business</Badge>
                            <Badge className="bg-yellow-600 text-white ml-2">⭐ MAXIMUM ADVANTAGE</Badge>
                          </div>
                        </div>
                      </div>
                      <ChevronDown className={`h-6 w-6 transition-transform ${openFactors['sdvosb'] ? 'rotate-180' : ''}`} />
                    </div>
                  </CardHeader>
                  <CollapsibleContent>
                    <CardContent>
                      <ul className="space-y-2 text-gray-700">
                        <li className="flex items-start gap-2">
                          <Award className="h-5 w-5 text-yellow-600 mt-0.5 flex-shrink-0" />
                          <span>Filter for SDVOSB set-asides FIRST</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <Award className="h-5 w-5 text-yellow-600 mt-0.5 flex-shrink-0" />
                          <span>Mention certification prominently in every bid</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <Award className="h-5 w-5 text-yellow-600 mt-0.5 flex-shrink-0" />
                          <span>Build relationships with agencies that have SDVOSB goals</span>
                        </li>
                      </ul>
                    </CardContent>
                  </CollapsibleContent>
                </Collapsible>
              </Card>

              {/* Network Your Subcontractors Early */}
              <Card className="border-l-4 border-orange-500">
                <Collapsible open={openFactors['network']} onOpenChange={() => toggleFactor('network')}>
                  <CardHeader className="cursor-pointer" onClick={() => toggleFactor('network')}>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <Users className="h-8 w-8 text-orange-600" />
                        <div>
                          <CardTitle className="text-xl">🤝 Network Your Subcontractors Early</CardTitle>
                          <Badge className="bg-red-600 text-white mt-2">ACTION NEEDED THIS WEEKEND</Badge>
                        </div>
                      </div>
                      <ChevronDown className={`h-6 w-6 transition-transform ${openFactors['network'] ? 'rotate-180' : ''}`} />
                    </div>
                    <div className="mt-4">
                      <p className="text-lg text-gray-700">Requirement: "Reliable partners in multiple states"</p>
                    </div>
                  </CardHeader>
                  <CollapsibleContent>
                    <CardContent>
                      <ul className="space-y-2 text-gray-700">
                        <li className="flex items-start gap-2">
                          <Check className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                          <span>Vet them BEFORE you need them</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <Check className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                          <span>Have backup options for each trade</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <Check className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                          <span>Your reputation depends on their performance</span>
                        </li>
                      </ul>
                    </CardContent>
                  </CollapsibleContent>
                </Collapsible>
              </Card>
            </div>
          </div>

          {/* SECTION 6: Competitive Intelligence */}
          <div>
            <h2 className="text-3xl font-bold text-gov-navy mb-6">Competitive Intelligence</h2>
            <Accordion type="single" collapsible className="space-y-4">
              {/* Competition Tiers */}
              <AccordionItem value="tiers">
                <AccordionTrigger className="text-xl font-semibold hover:no-underline">
                  What You're Up Against
                </AccordionTrigger>
                <AccordionContent>
                  <div className="space-y-4 pt-4">
                    {/* Tier 1 */}
                    <Card className="border-l-4 border-yellow-500">
                      <CardHeader>
                        <div className="flex items-center justify-between">
                          <CardTitle>Tier 1: Established SDVOSB Contractors</CardTitle>
                          <Badge className="bg-yellow-500">MODERATE</Badge>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-3">
                          <div>
                            <p className="font-semibold text-gray-900">Profile:</p>
                            <p className="text-gray-700">Been in game 5+ years, have past performance, know contracting officers</p>
                          </div>
                          <div>
                            <p className="font-semibold text-gray-900">Strength:</p>
                            <p className="text-gray-700">Experience and relationships</p>
                          </div>
                          <div className="bg-green-100 p-3 rounded border border-green-300">
                            <p className="font-semibold text-green-800">Your Edge:</p>
                            <p className="text-green-700">They're comfortable and might miss opportunities your automation catches</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    {/* Tier 2 */}
                    <Card className="border-l-4 border-gray-400">
                      <CardHeader>
                        <div className="flex items-center justify-between">
                          <CardTitle>Tier 2: Non-SDVOSB Small Businesses</CardTitle>
                          <Badge className="bg-gray-400">NOT RELEVANT</Badge>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-3">
                          <div>
                            <p className="font-semibold text-gray-900">Profile:</p>
                            <p className="text-gray-700">Standard small businesses without veteran certification</p>
                          </div>
                          <div>
                            <p className="font-semibold text-gray-900">Strength:</p>
                            <p className="text-gray-700">Numbers (many competitors)</p>
                          </div>
                          <div className="bg-green-100 p-3 rounded border border-green-300">
                            <p className="font-semibold text-green-800">Your Edge:</p>
                            <p className="text-green-700">You have access to contracts they can't even bid on</p>
                          </div>
                          <p className="text-sm text-gray-600 italic">(different playing field)</p>
                        </div>
                      </CardContent>
                    </Card>

                    {/* Tier 3 */}
                    <Card className="border-l-4 border-gray-400">
                      <CardHeader>
                        <div className="flex items-center justify-between">
                          <CardTitle>Tier 3: Large Contractors</CardTitle>
                          <Badge className="bg-gray-400">NOT RELEVANT</Badge>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-3">
                          <div>
                            <p className="font-semibold text-gray-900">Profile:</p>
                            <p className="text-gray-700">Big companies with high overhead</p>
                          </div>
                          <div>
                            <p className="font-semibold text-gray-900">Strength:</p>
                            <p className="text-gray-700">Resources and brand recognition</p>
                          </div>
                          <div>
                            <p className="font-semibold text-gray-900">Weakness:</p>
                            <p className="text-gray-700">Don't pursue small contracts ($50K-500K)</p>
                          </div>
                          <div className="bg-green-100 p-3 rounded border border-green-300">
                            <p className="font-semibold text-green-800">Your Edge:</p>
                            <p className="text-green-700">This is your sweet spot, beneath their radar</p>
                          </div>
                          <p className="text-sm text-gray-600 italic">(different market segment)</p>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </AccordionContent>
              </AccordionItem>

              {/* Outlast Roofing Benchmark */}
              <AccordionItem value="benchmark">
                <AccordionTrigger className="text-xl font-semibold hover:no-underline">
                  Outlast Roofing (Your Benchmark) 🎯
                </AccordionTrigger>
                <AccordionContent>
                  <Card className="border-2 border-blue-400 bg-blue-50 mt-4">
                    <CardHeader>
                      <Badge className="bg-blue-600 text-white w-fit mb-2">YOUR BENCHMARK</Badge>
                      <CardTitle>Outlast Roofing</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        <div>
                          <p className="font-semibold text-gray-900">Status:</p>
                          <p className="text-gray-700">Using automation successfully</p>
                        </div>
                        <div className="bg-white p-4 rounded border border-blue-200">
                          <p className="text-xl italic text-gray-800 text-center">
                            "Brags about how well it's working and how much revenue he's making"
                          </p>
                        </div>
                        <div>
                          <p className="font-semibold text-gray-900">Significance:</p>
                          <p className="text-gray-700">Proof of concept that your model works</p>
                        </div>
                        <div className="bg-blue-200 p-3 rounded border-2 border-blue-600">
                          <p className="font-bold text-blue-900">Goal: Match or exceed their results within 6 months</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </AccordionContent>
              </AccordionItem>

              {/* Why You'll Win */}
              <AccordionItem value="win">
                <AccordionTrigger className="text-xl font-semibold hover:no-underline">
                  Why You'll Win
                </AccordionTrigger>
                <AccordionContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4">
                    <Card className="bg-gradient-to-br from-yellow-50 to-orange-50">
                      <CardContent className="pt-6">
                        <div className="flex items-center gap-3 mb-2">
                          <Award className="h-8 w-8 text-yellow-600" />
                          <p className="font-bold text-lg">SDVOSB certification</p>
                        </div>
                        <p className="text-gray-700">= fewer competitors on best opportunities</p>
                      </CardContent>
                    </Card>
                    
                    <Card className="bg-gradient-to-br from-purple-50 to-blue-50">
                      <CardContent className="pt-6">
                        <div className="flex items-center gap-3 mb-2">
                          <Zap className="h-8 w-8 text-purple-600" />
                          <p className="font-bold text-lg">Automation</p>
                        </div>
                        <p className="text-gray-700">= faster response, never miss updates</p>
                      </CardContent>
                    </Card>
                    
                    <Card className="bg-gradient-to-br from-blue-50 to-cyan-50">
                      <CardContent className="pt-6">
                        <div className="flex items-center gap-3 mb-2">
                          <Building2 className="h-8 w-8 text-blue-600" />
                          <p className="font-bold text-lg">Prime contractor model</p>
                        </div>
                        <p className="text-gray-700">= can bid anywhere, scale nationally</p>
                      </CardContent>
                    </Card>
                    
                    <Card className="bg-gradient-to-br from-green-50 to-teal-50">
                      <CardContent className="pt-6">
                        <div className="flex items-center gap-3 mb-2">
                          <Target className="h-8 w-8 text-green-600" />
                          <p className="font-bold text-lg">Focus</p>
                        </div>
                        <p className="text-gray-700">= 5-10 quality bids beats 50 mediocre ones</p>
                      </CardContent>
                    </Card>
                    
                    <Card className="bg-gradient-to-br from-red-50 to-orange-50 md:col-span-2">
                      <CardContent className="pt-6">
                        <div className="flex items-center gap-3 mb-2 justify-center">
                          <Zap className="h-8 w-8 text-red-600" />
                          <p className="font-bold text-lg">Timing</p>
                        </div>
                        <p className="text-gray-700 text-center">= Just certified, hungry, no legacy bad habits</p>
                      </CardContent>
                    </Card>
                  </div>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>

          {/* SECTION 7: Tools & Resources Summary */}
          <div>
            <h2 className="text-3xl font-bold text-gov-navy mb-6">Tools & Resources Summary</h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* What You Already Have */}
              <Card className="border-2 border-green-400 bg-green-50">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="h-8 w-8 text-green-600" />
                    <CardTitle className="text-2xl text-green-800">What You Already Have ✅</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    <li className="flex items-center gap-2">
                      <Check className="h-5 w-5 text-green-600 flex-shrink-0" />
                      <span>SDVOSB & VBE certifications (October 2025)</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="h-5 w-5 text-green-600 flex-shrink-0" />
                      <span>SAM.gov registration (credentials pending)</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="h-5 w-5 text-green-600 flex-shrink-0" />
                      <span>GovExpert training recordings</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="h-5 w-5 text-green-600 flex-shrink-0" />
                      <span>NAICS code portfolio (7 codes)</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>

              {/* What You Need to Add */}
              <Card className="border-2 border-orange-400 bg-orange-50">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <Clock className="h-8 w-8 text-orange-600" />
                    <CardTitle className="text-2xl text-orange-800">What You Need to Add ⏳</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    <li className="flex items-center gap-2">
                      <Clock className="h-5 w-5 text-orange-600 flex-shrink-0" />
                      <span>Capability statement</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Clock className="h-5 w-5 text-orange-600 flex-shrink-0" />
                      <span>Past performance portfolio (2 of 5 complete)</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Clock className="h-5 w-5 text-orange-600 flex-shrink-0" />
                      <span>Automation system (EverPeakAI building - 4-6 weeks)</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Clock className="h-5 w-5 text-orange-600 flex-shrink-0" />
                      <span>Subcontractor network (Florida first)</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Clock className="h-5 w-5 text-orange-600 flex-shrink-0" />
                      <span>Bid templates and checklists</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Clock className="h-5 w-5 text-orange-600 flex-shrink-0" />
                      <span>Proposal library (boilerplate sections)</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>

            {/* Overall Readiness */}
            <Card className="mt-6 border-2 border-blue-400">
              <CardHeader>
                <CardTitle className="text-2xl text-center">Overall Readiness Score</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-xl font-semibold">Current Status:</span>
                    <span className="text-3xl font-bold text-gov-amber">{readinessScore}/100</span>
                  </div>
                  <Progress value={readinessScore} className={`h-4 ${getScoreColor(readinessScore)}`} />
                  <div className="flex justify-between text-sm text-gray-600">
                    <span>Not Ready (0-50)</span>
                    <span className="font-semibold text-gov-amber">In Progress (51-75)</span>
                    <span>Ready (76-100)</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* SECTION 8: Your Competitive Moat */}
          <Card className="border-4 border-primary bg-gradient-to-br from-purple-50 via-blue-50 to-cyan-50">
            <CardHeader>
              <CardTitle className="text-3xl text-center text-primary">Your Competitive Moat</CardTitle>
              <CardDescription className="text-center text-lg mt-2">
                The Rare Combination
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
                {/* Most contractors are */}
                <div className="bg-white rounded-xl p-6 border-2 border-red-200">
                  <h3 className="text-xl font-bold text-red-700 mb-4 text-center">Most contractors are ❌</h3>
                  <ul className="space-y-3">
                    <li className="flex items-center gap-3">
                      <X className="h-6 w-6 text-red-600 flex-shrink-0" />
                      <span className="text-gray-700">Doing everything manually</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <X className="h-6 w-6 text-red-600 flex-shrink-0" />
                      <span className="text-gray-700">Missing opportunities due to poor monitoring</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <X className="h-6 w-6 text-red-600 flex-shrink-0" />
                      <span className="text-gray-700">Submitting generic, low-quality bids</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <X className="h-6 w-6 text-red-600 flex-shrink-0" />
                      <span className="text-gray-700">Not leveraging their certifications effectively</span>
                    </li>
                  </ul>
                </div>

                {/* You're building */}
                <div className="bg-white rounded-xl p-6 border-2 border-green-200">
                  <h3 className="text-xl font-bold text-green-700 mb-4 text-center">You're building ✅</h3>
                  <ul className="space-y-3">
                    <li className="flex items-center gap-3">
                      <Check className="h-6 w-6 text-green-600 flex-shrink-0" />
                      <span className="text-gray-700">Automated opportunity intelligence</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <Check className="h-6 w-6 text-green-600 flex-shrink-0" />
                      <span className="text-gray-700">Systematic bid tracking and compliance</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <Check className="h-6 w-6 text-green-600 flex-shrink-0" />
                      <span className="text-gray-700">Professional, tailored proposals</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <Check className="h-6 w-6 text-green-600 flex-shrink-0" />
                      <span className="text-gray-700">SDVOSB-focused strategy</span>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Call-out quote */}
              <div className="relative bg-gradient-to-r from-orange-400 via-purple-500 to-blue-500 rounded-2xl p-8 text-white text-center">
                <div className="bg-white/10 backdrop-blur rounded-xl p-6">
                  <p className="text-xl lg:text-2xl leading-relaxed">
                    This combination is rare. The contractors with Blake's certification don't have your automation mindset. 
                    The contractors with automation don't have Blake's SDVOSB status.
                  </p>
                  <p className="text-2xl lg:text-4xl font-bold mt-6 text-yellow-300">
                    You have both.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Status;
