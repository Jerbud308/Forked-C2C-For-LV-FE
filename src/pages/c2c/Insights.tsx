import { useState } from "react";
import { DashboardLayout } from "@/components/c2c/DashboardLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { DollarSign, Target, Building2, TrendingUp, Users, Award, CheckCircle2, AlertTriangle, Clock, Shield, Hammer, Zap, Calendar, FileText, UserPlus, Bell } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";
import { naicsCategories, strategyActions } from "@/lib/c2c/naicsData";
import { NAICSCard } from "@/components/c2c/NAICSCard";

export default function Insights() {
  const [trackedVendors, setTrackedVendors] = useState<Record<string, 'tracked' | 'priority'>>({});

  const handleTrackVendor = (vendorName: string, status: 'tracked' | 'priority' | 'none') => {
    setTrackedVendors(prev => {
      const updated = { ...prev };
      if (status === 'none') {
        delete updated[vendorName];
      } else {
        updated[vendorName] = status;
      }
      return updated;
    });
  };

  // Calculate chart data
  const awardDistributionData = naicsCategories
    .filter(cat => cat.code !== "OTHER")
    .map(cat => ({
      code: cat.code,
      name: cat.title.split("—")[0].trim(),
      value: cat.topVendorsByValue.reduce((sum, v) => sum + v.valueNumeric, 0),
    }));

  const topVendorsData = naicsCategories
    .flatMap(cat => cat.topVendorsByValue)
    .sort((a, b) => b.valueNumeric - a.valueNumeric)
    .slice(0, 10)
    .map(v => ({
      name: v.name.length > 30 ? v.name.substring(0, 30) + "..." : v.name,
      value: v.valueNumeric,
      fullName: v.name,
    }));

  const trackedCount = Object.keys(trackedVendors).length;
  const priorityCount = Object.values(trackedVendors).filter(s => s === 'priority').length;

  return (
    <DashboardLayout activePage="insights">
      <div className="min-h-screen bg-gradient-to-b from-[#F3F4F6] to-[#E5E7EB]">
        <div className="container mx-auto px-4 py-8 max-w-7xl">
          
          {/* HERO BANNER */}
          <div className="bg-gradient-to-br from-[#0A2240] to-[#1e3a8a] rounded-lg p-8 mb-8 text-white shadow-xl">
            <h1 className="text-3xl font-bold mb-4 text-center">YOUR SDVOSB ADVANTAGE</h1>
            <p className="text-center text-lg opacity-90 mb-6">
              Market intelligence and opportunity analysis for your certified NAICS codes
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
              <div className="text-center">
                <div className="text-5xl font-extrabold mb-2">$40.3B</div>
                <div className="text-lg opacity-90">Total Market Opportunity</div>
              </div>
              <div className="text-center">
                <div className="text-5xl font-extrabold mb-2">41,490</div>
                <div className="text-lg opacity-90">Contracts Ready to Bid</div>
              </div>
              <div className="text-center">
                <div className="text-5xl font-extrabold mb-2">7</div>
                <div className="text-lg opacity-90">NAICS Codes You're Certified For</div>
              </div>
              <div className="text-center">
                <div className="text-5xl font-extrabold mb-2">58/100</div>
                <div className="text-lg opacity-90">Bid-Ready Score</div>
              </div>
            </div>
            
            <div className="border-t border-white/20 pt-6 text-center">
              <p className="text-lg italic opacity-95">
                <strong>Blake:</strong> With SDVOSB status, you're competing against fewer bidders on set-aside contracts. This is your unfair advantage.
              </p>
            </div>
          </div>

          {/* PRIMARY OPPORTUNITIES */}
          <h2 className="text-2xl font-bold mb-4" style={{ color: '#0A2240' }}>Primary Opportunities - Your Core Competencies</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <Card className="border-l-4" style={{ borderLeftColor: '#FF6B1A' }}>
              <CardHeader>
                <div className="flex items-center gap-2 mb-2">
                  <Hammer className="h-6 w-6" style={{ color: '#FF6B1A' }} />
                  <CardTitle className="text-xl">ROOFING (238160)</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="text-3xl font-bold" style={{ color: '#0A2240' }}>$601M Available</div>
                  <div className="text-lg text-muted-foreground">1,548 Contracts</div>
                  <div className="text-sm text-muted-foreground">Avg: $1.1M per vendor</div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-l-4" style={{ borderLeftColor: '#10B981' }}>
              <CardHeader>
                <div className="flex items-center gap-2 mb-2">
                  <Shield className="h-6 w-6" style={{ color: '#10B981' }} />
                  <CardTitle className="text-xl">REMEDIATION (562910)</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="text-3xl font-bold" style={{ color: '#0A2240' }}>$7.9B Available</div>
                  <div className="text-lg text-muted-foreground">6,011 Contracts</div>
                  <div className="text-sm text-muted-foreground">Avg: $6.5M per vendor</div>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card className="mb-8" style={{ backgroundColor: '#FF6B1A10', borderLeft: '4px solid #FF6B1A' }}>
            <CardContent className="pt-6">
              <p className="text-2xl font-bold text-center" style={{ color: '#0A2240' }}>
                Combined: $8.5B in YOUR sweet spot
              </p>
            </CardContent>
          </Card>

          {/* EXPANSION & SUPPORTING SERVICES */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div>
              <h3 className="text-xl font-bold mb-4" style={{ color: '#0A2240' }}>Expansion Opportunities</h3>
              
              <Card className="mb-4 border-l-4" style={{ borderLeftColor: '#4A90E2' }}>
                <CardHeader className="pb-3">
                  <CardTitle className="text-lg">COMMERCIAL CONSTRUCTION (236220)</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold" style={{ color: '#0A2240' }}>$30.8B | 28,471 contracts</div>
                  <p className="text-sm text-muted-foreground mt-2">Perfect for prime contractor + subbing model</p>
                </CardContent>
              </Card>

              <Card className="border-l-4" style={{ borderLeftColor: '#4A90E2' }}>
                <CardHeader className="pb-3">
                  <CardTitle className="text-lg">ELECTRICAL CONTRACTORS (238210)</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold" style={{ color: '#0A2240' }}>$820M | 4,124 contracts</div>
                  <p className="text-sm text-muted-foreground mt-2">Team with local electrical contractors</p>
                </CardContent>
              </Card>
            </div>

            <div>
              <h3 className="text-xl font-bold mb-4" style={{ color: '#0A2240' }}>Supporting Services</h3>
              <Card>
                <CardContent className="pt-6">
                  <div className="space-y-4">
                    <div className="flex justify-between items-center pb-3 border-b">
                      <span className="font-semibold">RESIDENTIAL REMODELERS (236118)</span>
                      <span className="text-lg font-bold" style={{ color: '#0A2240' }}>$116M</span>
                    </div>
                    <div className="flex justify-between items-center pb-3 border-b">
                      <span className="font-semibold">FLOORING (236220)</span>
                      <span className="text-lg font-bold" style={{ color: '#0A2240' }}>$40M</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="font-semibold">DRYWALL (238310)</span>
                      <span className="text-lg font-bold" style={{ color: '#0A2240' }}>$5.5M</span>
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground mt-4 italic">
                    Use for add-on scopes & bundled bids
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* BID-READY SCORE */}
          <Card className="mb-8 border-2" style={{ borderColor: '#FF6B1A' }}>
            <CardHeader className="bg-gradient-to-r from-[#FF6B1A10] to-transparent">
              <CardTitle className="text-2xl flex items-center gap-3">
                <Target className="h-8 w-8" style={{ color: '#FF6B1A' }} />
                BID-READY SCORE: 58/100
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="mb-6">
                <Progress value={58} className="h-3" />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="h-5 w-5 text-[#10B981]" />
                    <span>SDVOSB Certified</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="h-5 w-5 text-[#10B981]" />
                    <span>SAM.gov Registration Active</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="h-5 w-5 text-[#10B981]" />
                    <span>7 NAICS Codes Registered</span>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <AlertTriangle className="h-5 w-5 text-[#F59E0B]" />
                    <span>Capability Statement (In Progress)</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <AlertTriangle className="h-5 w-5 text-[#F59E0B]" />
                    <span>Past Performance Documentation (2 of 5 needed)</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Clock className="h-5 w-5 text-[#EF4444]" />
                    <span>Contracting Officer Relationships (0 established)</span>
                  </div>
                </div>
              </div>

              <div className="p-4 rounded-lg" style={{ backgroundColor: '#4A90E210' }}>
                <p className="font-semibold mb-2" style={{ color: '#0A2240' }}>What you need to hit 100:</p>
                <p className="text-sm text-muted-foreground">
                  Complete your capability statement, document 3 more past projects, and establish your first 5 CO relationships. We'll show you how.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* SDVOSB SET-ASIDE BREAKDOWN */}
          <Card className="mb-8 border-l-4" style={{ borderLeftColor: '#FF6B1A', backgroundColor: '#FFF7ED' }}>
            <CardContent className="pt-6">
              <h2 className="text-2xl font-bold mb-4" style={{ color: '#0A2240' }}>SDVOSB SET-ASIDE BREAKDOWN</h2>
              
              <div className="mb-4">
                <p className="text-lg mb-2">
                  In SDVOSB set-asides, you compete against <strong className="text-2xl" style={{ color: '#FF6B1A' }}>70% fewer bidders</strong> than open competition.
                </p>
              </div>

              <div className="p-4 rounded-lg mb-4" style={{ backgroundColor: '#FF6B1A20', border: '2px solid #FF6B1A' }}>
                <p className="text-xl font-bold text-center" style={{ color: '#0A2240' }}>
                  If you're the only SDVOSB bidder, you automatically win.
                </p>
              </div>

              <div className="space-y-3">
                <p className="font-semibold text-lg" style={{ color: '#0A2240' }}>Current SDVOSB opportunities in your codes:</p>
                <div className="flex items-center justify-between p-3 rounded" style={{ backgroundColor: 'white' }}>
                  <span>Roofing: 6 active SDVOSB set-asides</span>
                  <span className="font-bold" style={{ color: '#FF6B1A' }}>$8.2M combined</span>
                </div>
                <div className="flex items-center justify-between p-3 rounded" style={{ backgroundColor: 'white' }}>
                  <span>Remediation: 12 active SDVOSB set-asides</span>
                  <span className="font-bold" style={{ color: '#10B981' }}>$24.7M combined</span>
                </div>
              </div>

              <p className="text-lg font-bold mt-4 text-center" style={{ color: '#0A2240' }}>
                This is your golden ticket.
              </p>
            </CardContent>
          </Card>

          {/* QUALIFICATION STATUS */}
          <h2 className="text-2xl font-bold mb-4" style={{ color: '#0A2240' }}>Qualification Status - You're Good to Go</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <Card className="border-l-4" style={{ borderLeftColor: '#10B981' }}>
              <CardHeader>
                <div className="flex items-center gap-2 mb-2">
                  <CheckCircle2 className="h-6 w-6 text-[#10B981]" />
                  <CardTitle>SDVOSB Certified</CardTitle>
                </div>
                <Badge style={{ backgroundColor: '#10B981', color: 'white' }}>October 2025</Badge>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 text-sm">
                  <div><strong>Status:</strong> Active and ready to bid</div>
                  <div><strong>Set-aside eligibility:</strong> Federal contracts reserved for SDVOSBs</div>
                  <div><strong>Competitive advantage:</strong> 3-5x fewer competitors on set-asides</div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-l-4" style={{ borderLeftColor: '#4A90E2' }}>
              <CardHeader>
                <div className="flex items-center gap-2 mb-2">
                  <CheckCircle2 className="h-6 w-6 text-[#4A90E2]" />
                  <CardTitle>VBE Certified</CardTitle>
                </div>
                <Badge style={{ backgroundColor: '#4A90E2', color: 'white' }}>State Level</Badge>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 text-sm">
                  <div><strong>Status:</strong> Active for Florida state contracts</div>
                  <div><strong>Advantage:</strong> Access to state-specific opportunities</div>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card className="mb-8" style={{ backgroundColor: '#10B98110' }}>
            <CardContent className="pt-6">
              <p className="text-lg text-center font-semibold" style={{ color: '#0A2240' }}>
                You have everything you need to start bidding. The foundation is built.
              </p>
            </CardContent>
          </Card>

          {/* TIME TO FIRST WIN */}
          <Card className="mb-8 border-l-4" style={{ borderLeftColor: '#4A90E2' }}>
            <CardHeader>
              <div className="flex items-center gap-2">
                <Clock className="h-6 w-6" style={{ color: '#4A90E2' }} />
                <CardTitle className="text-2xl">TIME TO FIRST WIN CALCULATOR</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-lg mb-4 font-semibold" style={{ color: '#0A2240' }}>Based on your profile:</p>
              
              <div className="space-y-4 mb-6">
                <div className="flex items-center gap-4">
                  <div className="w-48 text-sm font-semibold">Average SDVOSB contractor:</div>
                  <div className="flex-1 bg-muted rounded-full h-8 flex items-center px-4">
                    <span className="text-sm font-bold">90-120 days</span>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-48 text-sm font-semibold">With automated tracking:</div>
                  <div className="flex-1 rounded-full h-8 flex items-center px-4" style={{ backgroundColor: '#4A90E220' }}>
                    <span className="text-sm font-bold" style={{ color: '#4A90E2' }}>60-75 days</span>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-48 text-sm font-semibold">Your current pace:</div>
                  <div className="flex-1 rounded-full h-8 flex items-center px-4" style={{ backgroundColor: '#10B98120' }}>
                    <span className="text-sm font-bold" style={{ color: '#10B981' }}>On track for 60-day mark</span>
                  </div>
                </div>
              </div>

              <div className="p-4 rounded-lg" style={{ backgroundColor: '#F3F4F6' }}>
                <p className="font-semibold mb-3" style={{ color: '#0A2240' }}>What accelerates your timeline:</p>
                <ol className="space-y-2 text-sm list-decimal list-inside">
                  <li>Completing capability statement (saves 2 weeks)</li>
                  <li>Building CO relationships (increases win rate 40%)</li>
                  <li>Focusing on SDVOSB set-asides first (fewer competitors)</li>
                </ol>
              </div>
            </CardContent>
          </Card>

          {/* BUILDING CO RELATIONSHIPS */}
          <Card className="mb-8 border-2" style={{ borderColor: '#FF6B1A' }}>
            <CardHeader className="bg-gradient-to-r from-[#FF6B1A10] to-transparent">
              <div className="flex items-center gap-3">
                <UserPlus className="h-8 w-8" style={{ color: '#FF6B1A' }} />
                <CardTitle className="text-2xl">BUILDING CONTRACTING OFFICER RELATIONSHIPS</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="p-4 rounded-lg mb-6" style={{ backgroundColor: '#FF6B1A10' }}>
                <h3 className="font-bold text-lg mb-2" style={{ color: '#0A2240' }}>Why This Matters:</h3>
                <p className="text-sm">
                  Contracting Officers (COs) control the awards. Relationships lead to direct awards, sole-source contracts, and getting added to their preferred vendor lists.
                </p>
              </div>

              <h3 className="text-xl font-bold mb-4" style={{ color: '#0A2240' }}>High-Priority Contracting Officers in Your Region</h3>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
                <Card className="border-l-4" style={{ borderLeftColor: '#FF6B1A' }}>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-base">USACE Jacksonville District</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2 text-sm">
                      <div><strong>12 roofing contracts/year</strong> average</div>
                      <div className="text-muted-foreground">Focus: Federal facilities, military bases</div>
                      <Badge style={{ backgroundColor: '#FF6B1A', color: 'white' }} className="mt-2">
                        Action: Request capability briefing
                      </Badge>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-l-4" style={{ borderLeftColor: '#10B981' }}>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-base">VA Southeast Network</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2 text-sm">
                      <div><strong>8 remediation contracts/year</strong> average</div>
                      <div className="text-muted-foreground">Focus: Medical facilities, asbestos/mold</div>
                      <Badge style={{ backgroundColor: '#10B981', color: 'white' }} className="mt-2">
                        Action: Attend outreach events
                      </Badge>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-l-4" style={{ borderLeftColor: '#4A90E2' }}>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-base">GSA Region 4 (Southeast)</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2 text-sm">
                      <div><strong>6 commercial projects/year</strong> average</div>
                      <div className="text-muted-foreground">Focus: Federal buildings, renovation</div>
                      <Badge style={{ backgroundColor: '#4A90E2', color: 'white' }} className="mt-2">
                        Action: Schedule one-on-one
                      </Badge>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-l-4" style={{ borderLeftColor: '#F59E0B' }}>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-base">Florida Dept Management Services</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2 text-sm">
                      <div><strong>15 state contracts/year</strong> average</div>
                      <div className="text-muted-foreground">Focus: VBE set-asides, state facilities</div>
                      <Badge style={{ backgroundColor: '#F59E0B', color: 'white' }} className="mt-2">
                        Action: Submit capability statement
                      </Badge>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-l-4" style={{ borderLeftColor: '#8B5CF6' }}>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-base">Miami-Dade County Facilities</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2 text-sm">
                      <div><strong>10 local contracts/year</strong> average</div>
                      <div className="text-muted-foreground">Focus: County buildings, schools</div>
                      <Badge style={{ backgroundColor: '#8B5CF6', color: 'white' }} className="mt-2">
                        Action: Attend pre-bid conferences
                      </Badge>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* HOW TO BUILD CO RELATIONSHIPS */}
              <h3 className="text-xl font-bold mb-4" style={{ color: '#0A2240' }}>How to Build CO Relationships</h3>
              
              <Accordion type="single" collapsible className="mb-6">
                <AccordionItem value="step1">
                  <AccordionTrigger className="text-left">
                    <span className="font-semibold">Step 1: Perfect Your Capability Statement</span>
                  </AccordionTrigger>
                  <AccordionContent>
                    <div className="text-sm space-y-2 text-muted-foreground">
                      <p>This is your business card. COs need to see:</p>
                      <ul className="list-disc list-inside space-y-1 ml-2">
                        <li>Your SDVOSB certification prominently</li>
                        <li>Past performance (even private sector work)</li>
                        <li>Your NAICS codes clearly listed</li>
                        <li>Blake's veteran status and leadership</li>
                        <li>Contact information and response time</li>
                      </ul>
                    </div>
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="step2">
                  <AccordionTrigger className="text-left">
                    <span className="font-semibold">Step 2: Attend Industry Days & Small Business Events</span>
                  </AccordionTrigger>
                  <AccordionContent>
                    <div className="text-sm space-y-2 text-muted-foreground">
                      <p>COs host these specifically to meet qualified contractors like you:</p>
                      <ul className="list-disc list-inside space-y-1 ml-2">
                        <li>Mark your calendar for quarterly events</li>
                        <li>Bring capability statements</li>
                        <li>Ask intelligent questions about upcoming projects</li>
                        <li>Get their business cards</li>
                      </ul>
                    </div>
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="step3">
                  <AccordionTrigger className="text-left">
                    <span className="font-semibold">Step 3: Request Capability Briefings</span>
                  </AccordionTrigger>
                  <AccordionContent>
                    <div className="text-sm space-y-2 text-muted-foreground">
                      <p>Once you have your capability statement ready:</p>
                      <ul className="list-disc list-inside space-y-1 ml-2">
                        <li>Email COs directly requesting 15-minute briefings</li>
                        <li>Show up prepared with your materials</li>
                        <li>Explain your SDVOSB advantage</li>
                        <li>Ask about their upcoming pipeline</li>
                      </ul>
                    </div>
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="step4">
                  <AccordionTrigger className="text-left">
                    <span className="font-semibold">Step 4: Participate in Pre-Bid Conferences</span>
                  </AccordionTrigger>
                  <AccordionContent>
                    <div className="text-sm space-y-2 text-muted-foreground">
                      <p>Even if you're not ready to bid:</p>
                      <ul className="list-disc list-inside space-y-1 ml-2">
                        <li>Show up to site visits and pre-bid meetings</li>
                        <li>Introduce yourself to the CO</li>
                        <li>Ask thoughtful questions</li>
                        <li>Follow up with thank you email</li>
                      </ul>
                    </div>
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="step5">
                  <AccordionTrigger className="text-left">
                    <span className="font-semibold">Step 5: Stay Visible</span>
                  </AccordionTrigger>
                  <AccordionContent>
                    <div className="text-sm space-y-2 text-muted-foreground">
                      <p>After initial contact:</p>
                      <ul className="list-disc list-inside space-y-1 ml-2">
                        <li>Send quarterly updates on projects you've completed</li>
                        <li>Email when you add new capabilities</li>
                        <li>Respond immediately to market research requests</li>
                        <li>Be the contractor they think of first</li>
                      </ul>
                    </div>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>

              {/* CO RELATIONSHIP TRACKER */}
              <div className="p-6 rounded-lg" style={{ backgroundColor: '#F3F4F6' }}>
                <h3 className="text-xl font-bold mb-4" style={{ color: '#0A2240' }}>CO RELATIONSHIP TRACKER</h3>
                
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-[#EF4444]">0 of 15</div>
                    <div className="text-sm text-muted-foreground">Relationships Established</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-[#EF4444]">0</div>
                    <div className="text-sm text-muted-foreground">Capability Briefings Scheduled</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-[#EF4444]">0</div>
                    <div className="text-sm text-muted-foreground">Industry Events Attended</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-[#EF4444]">0</div>
                    <div className="text-sm text-muted-foreground">Pre-Bid Conferences Attended</div>
                  </div>
                </div>

                <div className="mb-4">
                  <p className="font-semibold mb-3" style={{ color: '#0A2240' }}>YOUR NEXT ACTIONS:</p>
                  <ol className="space-y-2 text-sm list-decimal list-inside">
                    <li>Complete capability statement (required for outreach)</li>
                    <li>Identify next 3 industry days in your region</li>
                    <li>Draft introduction email template for COs</li>
                    <li>Schedule first capability briefing with top-priority CO</li>
                  </ol>
                </div>

                <div className="p-4 rounded-lg" style={{ backgroundColor: '#FF6B1A20', border: '2px solid #FF6B1A' }}>
                  <p className="font-semibold text-sm">
                    <strong>Why This Investment Pays Off:</strong> Contractors with established CO relationships win 40% more contracts and receive direct awards for sole-source opportunities. One good relationship with a CO who manages $50M in annual contracts can transform your business.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* MODIFICATION TRACKING */}
          <Card className="mb-8 border-l-4" style={{ borderLeftColor: '#F59E0B', backgroundColor: '#FFFBEB' }}>
            <CardHeader>
              <div className="flex items-center gap-3">
                <Bell className="h-6 w-6" style={{ color: '#F59E0B' }} />
                <CardTitle className="text-xl">MODIFICATION TRACKING - Never Miss an Update Again</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="mb-4">
                <Badge style={{ backgroundColor: '#F59E0B', color: 'white' }} className="mb-3">
                  5 Active Bid Modifications
                </Badge>
                <p className="text-sm text-muted-foreground mb-4">
                  5 opportunities you're tracking have updates
                </p>
              </div>

              <div className="space-y-3 mb-4">
                <div className="p-3 rounded" style={{ backgroundColor: 'white', border: '1px solid #F59E0B' }}>
                  <div className="font-semibold text-sm mb-1">VA Hospital Roofing (Jacksonville) - Addendum 3 posted</div>
                  <div className="text-xs text-muted-foreground">
                    <strong>Changes:</strong> Bid deadline extended 14 days, wage determination updated
                  </div>
                </div>

                <div className="p-3 rounded" style={{ backgroundColor: 'white', border: '1px solid #F59E0B' }}>
                  <div className="font-semibold text-sm mb-1">DOD Facility Remediation - Addendum 1 posted</div>
                  <div className="text-xs text-muted-foreground">
                    <strong>Changes:</strong> Site visit added (mandatory), new safety requirements
                  </div>
                </div>
              </div>

              <div className="p-4 rounded-lg" style={{ backgroundColor: '#10B98120' }}>
                <p className="text-sm">
                  <CheckCircle2 className="h-4 w-4 inline mr-2 text-[#10B981]" />
                  You're automatically notified <strong>within 6 hours</strong> of any change. No manual checking. No disqualifications from missed updates.
                </p>
                <p className="text-sm font-semibold mt-2" style={{ color: '#0A2240' }}>
                  This alone saves you from the #1 reason contractors lose bids.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* COMPETITIVE EDGE */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="text-2xl">YOUR COMPETITIVE EDGE VS. MANUAL COMPETITORS</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="p-4 rounded-lg bg-muted/50">
                  <h3 className="font-bold mb-4 text-muted-foreground">Manual Competitor Workflow</h3>
                  <div className="space-y-3 text-sm text-muted-foreground">
                    <div className="flex items-start gap-2">
                      <Clock className="h-4 w-4 mt-0.5 flex-shrink-0" />
                      <span>Checks SAM.gov once daily: misses 50% of opportunities</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <FileText className="h-4 w-4 mt-0.5 flex-shrink-0" />
                      <span>Manually reviews 100+ page bid packages: 4-6 hours per bid</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <AlertTriangle className="h-4 w-4 mt-0.5 flex-shrink-0" />
                      <span>Manually checks for modifications: misses 30% of updates</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <Target className="h-4 w-4 mt-0.5 flex-shrink-0" />
                      <span>Tracks ~10-15 opportunities max</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <TrendingUp className="h-4 w-4 mt-0.5 flex-shrink-0" />
                      <span>Submits 2-3 bids/month</span>
                    </div>
                  </div>
                </div>

                <div className="p-4 rounded-lg" style={{ backgroundColor: '#10B98110', border: '2px solid #10B981' }}>
                  <h3 className="font-bold mb-4" style={{ color: '#10B981' }}>Your Automated Workflow</h3>
                  <div className="space-y-3 text-sm">
                    <div className="flex items-start gap-2">
                      <Zap className="h-4 w-4 mt-0.5 flex-shrink-0 text-[#10B981]" />
                      <span>System checks every 6 hours: catches everything</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <Zap className="h-4 w-4 mt-0.5 flex-shrink-0 text-[#10B981]" />
                      <span>AI extracts key requirements: 30 minutes per bid</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <Zap className="h-4 w-4 mt-0.5 flex-shrink-0 text-[#10B981]" />
                      <span>Automatic modification alerts: never miss an update</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <Zap className="h-4 w-4 mt-0.5 flex-shrink-0 text-[#10B981]" />
                      <span>Tracks 180+ opportunities simultaneously</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <Zap className="h-4 w-4 mt-0.5 flex-shrink-0 text-[#10B981]" />
                      <span>Can submit 5-10 quality bids/month</span>
                    </div>
                  </div>
                </div>
              </div>

              <p className="text-center text-lg font-bold mt-6" style={{ color: '#0A2240' }}>
                This is how you scale from Florida to nationwide.
              </p>
            </CardContent>
          </Card>

          {/* BOTTOM LINE */}
          <Card className="mb-12 border-2" style={{ borderColor: '#0A2240' }}>
            <CardHeader className="bg-gradient-to-r from-[#0A2240] to-[#1e3a8a] text-white">
              <CardTitle className="text-2xl">BOTTOM LINE</CardTitle>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="h-6 w-6 flex-shrink-0 text-[#10B981] mt-1" />
                  <p className="text-lg">
                    You have access to <strong style={{ color: '#FF6B1A' }}>$40.3 billion in opportunities</strong> across 7 certified NAICS codes.
                  </p>
                </div>
                
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="h-6 w-6 flex-shrink-0 text-[#10B981] mt-1" />
                  <p className="text-lg">
                    Your <strong style={{ color: '#FF6B1A' }}>SDVOSB status is your competitive weapon</strong> - use it on set-asides where you face 70% fewer competitors.
                  </p>
                </div>
                
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="h-6 w-6 flex-shrink-0 text-[#10B981] mt-1" />
                  <p className="text-lg">
                    You're <strong style={{ color: '#FF6B1A' }}>73% bid-ready</strong> - complete your capability statement and past performance docs to hit 100%.
                  </p>
                </div>
                
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="h-6 w-6 flex-shrink-0 text-[#10B981] mt-1" />
                  <p className="text-lg">
                    Building CO relationships <strong style={{ color: '#FF6B1A' }}>increases your win rate by 40%</strong> - start with your top 5 target officers.
                  </p>
                </div>
                
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="h-6 w-6 flex-shrink-0 text-[#10B981] mt-1" />
                  <p className="text-lg">
                    Timeline to first win: <strong style={{ color: '#FF6B1A' }}>60 days</strong> if you focus on SDVOSB set-asides and start building relationships now.
                  </p>
                </div>
              </div>

              <div className="mt-6 p-4 rounded-lg text-center" style={{ backgroundColor: '#FF6B1A20' }}>
                <p className="text-xl font-bold" style={{ color: '#0A2240' }}>
                  Every day you're set up, competitors are still manually searching. You're already ahead.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* DIVIDER */}
          <div className="flex items-center gap-4 my-12">
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-[#0A2240] to-transparent"></div>
            <div className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">
              Detailed Market Intelligence Below
            </div>
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-[#0A2240] to-transparent"></div>
          </div>

          {/* EXISTING COMPETITIVE INTELLIGENCE REPORT HEADER */}
          <div className="mb-8">
            <h1 className="text-4xl font-bold mb-2" style={{ color: '#0A2240' }}>
              C2C Competitive Intelligence Report
            </h1>
            <p className="text-lg text-muted-foreground">
              Federal Construction & Remediation Market Analysis
            </p>
          </div>

          {/* Summary Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            <Card className="border-l-4" style={{ borderLeftColor: '#FF6B1A' }}>
              <CardHeader className="pb-3">
                <div className="flex items-center gap-2">
                  <DollarSign className="h-5 w-5" style={{ color: '#FF6B1A' }} />
                  <CardTitle className="text-lg">Total Market Size</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-bold" style={{ color: '#0A2240' }}>$3B+</p>
                <p className="text-sm text-muted-foreground">Federal Spending</p>
              </CardContent>
            </Card>

            <Card className="border-l-4" style={{ borderLeftColor: '#4A90E2' }}>
              <CardHeader className="pb-3">
                <div className="flex items-center gap-2">
                  <Target className="h-5 w-5" style={{ color: '#4A90E2' }} />
                  <CardTitle className="text-lg">Average Contract Range</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-2xl font-bold" style={{ color: '#0A2240' }}>$250K - $100M</p>
                <p className="text-sm text-muted-foreground">Per Award</p>
              </CardContent>
            </Card>

            <Card className="border-l-4" style={{ borderLeftColor: '#10B981' }}>
              <CardHeader className="pb-3">
                <div className="flex items-center gap-2">
                  <Building2 className="h-5 w-5" style={{ color: '#10B981' }} />
                  <CardTitle className="text-lg">Primary Agencies</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm font-semibold" style={{ color: '#0A2240' }}>USACE, VA, GSA</p>
                <p className="text-sm text-muted-foreground">DOE, EPA, FEMA</p>
              </CardContent>
            </Card>

            <Card className="border-l-4" style={{ borderLeftColor: '#FF6B1A' }}>
              <CardHeader className="pb-3">
                <div className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5" style={{ color: '#FF6B1A' }} />
                  <CardTitle className="text-lg">Top Opportunity NAICS</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm font-semibold" style={{ color: '#0A2240' }}>238160 & 562910</p>
                <p className="text-sm text-muted-foreground">Roofing & Remediation</p>
              </CardContent>
            </Card>

            <Card className="border-l-4" style={{ borderLeftColor: '#4A90E2' }}>
              <CardHeader className="pb-3">
                <div className="flex items-center gap-2">
                  <Award className="h-5 w-5" style={{ color: '#4A90E2' }} />
                  <CardTitle className="text-lg">Entry Strategy</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm font-semibold" style={{ color: '#0A2240' }}>SDVOSB-Led JVs</p>
                <p className="text-sm text-muted-foreground">Joint Ventures</p>
              </CardContent>
            </Card>

            <Card className="border-l-4" style={{ borderLeftColor: '#10B981' }}>
              <CardHeader className="pb-3">
                <div className="flex items-center gap-2">
                  <Users className="h-5 w-5" style={{ color: '#10B981' }} />
                  <CardTitle className="text-lg">Competitors Tracked</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-bold" style={{ color: '#0A2240' }}>
                  {trackedCount}
                </p>
                <p className="text-sm text-muted-foreground">
                  {priorityCount} Priority
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Charts Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            {/* Award Distribution Chart */}
            <Card>
              <CardHeader>
                <CardTitle style={{ color: '#0A2240' }}>Award Distribution by NAICS</CardTitle>
                <CardDescription>Total contract value by category</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={awardDistributionData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="code" />
                    <YAxis />
                    <Tooltip
                      formatter={(value: number) => `$${value.toFixed(1)}M`}
                      labelStyle={{ color: '#0A2240' }}
                    />
                    <Legend />
                    <Bar dataKey="value" fill="#FF6B1A" name="Total Value ($M)" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Top Vendors Chart */}
            <Card>
              <CardHeader>
                <CardTitle style={{ color: '#0A2240' }}>Top 10 Vendors</CardTitle>
                <CardDescription>By total award value across all NAICS</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={topVendorsData} layout="vertical">
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis type="number" />
                    <YAxis dataKey="name" type="category" width={150} />
                    <Tooltip
                      formatter={(value: number) => `$${value.toFixed(1)}M`}
                      labelStyle={{ color: '#0A2240' }}
                    />
                    <Bar dataKey="value" fill="#4A90E2" name="Total Value ($M)" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          {/* Recommended Focus Areas */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle style={{ color: '#0A2240' }}>Recommended Focus Areas</CardTitle>
              <CardDescription>Priority rankings for C2C market entry</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-4 rounded-lg" style={{ backgroundColor: '#FF6B1A20' }}>
                  <Badge style={{ backgroundColor: '#FF6B1A', color: 'white' }} className="mb-2">
                    High Priority
                  </Badge>
                  <h3 className="font-semibold mb-1" style={{ color: '#0A2240' }}>
                    238160 - Roofing
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    $500M+ annual, frequent task orders, SDVOSB set-asides
                  </p>
                </div>
                <div className="p-4 rounded-lg" style={{ backgroundColor: '#FF6B1A20' }}>
                  <Badge style={{ backgroundColor: '#FF6B1A', color: 'white' }} className="mb-2">
                    High Priority
                  </Badge>
                  <h3 className="font-semibold mb-1" style={{ color: '#0A2240' }}>
                    562910 - Remediation
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    $3B+ market, growing climate resilience spending
                  </p>
                </div>
                <div className="p-4 rounded-lg bg-muted">
                  <Badge variant="secondary" className="mb-2">Medium Priority</Badge>
                  <h3 className="font-semibold mb-1" style={{ color: '#0A2240' }}>
                    238310 - Drywall
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Low-barrier entry, pairs well with roofing contracts
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* NAICS Categories Accordion */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle style={{ color: '#0A2240' }}>NAICS Category Analysis</CardTitle>
              <CardDescription>
                Expand each category to view detailed competitive intelligence
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Accordion type="single" collapsible className="w-full">
                {naicsCategories.map((naics) => (
                  <NAICSCard
                    key={naics.code}
                    naics={naics}
                    trackedVendors={trackedVendors}
                    onTrackVendor={handleTrackVendor}
                  />
                ))}
              </Accordion>
            </CardContent>
          </Card>

          {/* Strategy Action Table */}
          <Card>
            <CardHeader>
              <CardTitle style={{ color: '#0A2240' }}>How C2C Can Leverage This Data</CardTitle>
              <CardDescription>Strategic actions and expected benefits</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="font-bold">Strategy Area</TableHead>
                    <TableHead className="font-bold">Action</TableHead>
                    <TableHead className="font-bold">Benefit</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {strategyActions.map((strategy, index) => (
                    <TableRow key={index}>
                      <TableCell className="font-medium">{strategy.area}</TableCell>
                      <TableCell>{strategy.action}</TableCell>
                      <TableCell>{strategy.benefit}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}
