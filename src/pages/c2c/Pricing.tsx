import { DashboardLayout } from "@/components/c2c/DashboardLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { Alert, AlertDescription } from "@/components/ui/alert";
import {
  Rocket,
  Crown,
  Wrench,
  Target,
  Check,
  X,
  Gift,
  AlertTriangle,
  Lightbulb,
  Calendar,
  DollarSign,
  TrendingUp,
  Shield,
  Users,
  Zap,
  ArrowRight,
  CheckCircle2,
  Star,
  FileText,
  MessageSquare,
  CreditCard,
  Repeat,
} from "lucide-react";

const Pricing = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <DashboardLayout>
      <div className="min-h-screen bg-gradient-to-b from-background to-muted/20">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-gradient-to-br from-[#0A2240] via-[#1a3a5f] to-[#0A2240] text-white py-20">
          <div className="absolute inset-0 bg-[url('/grid-pattern.svg')] opacity-10"></div>
          <div className="container mx-auto px-6 relative z-10">
            <div className="max-w-4xl mx-auto text-center">
              <Badge className="mb-4 bg-[#FF6B1A] text-white border-0 px-4 py-2 text-sm">
                <Shield className="w-4 h-4 mr-2 inline" />
                SDVOSB-Certified Advantage
              </Badge>
            <h1 className="text-5xl md:text-6xl font-extrabold mb-4 leading-tight">
              COAST 2 COAST
            </h1>
              <p className="text-2xl md:text-3xl text-[#FF6B1A] font-semibold mb-6">
                Your Investment Options
              </p>
              <p className="text-xl opacity-90 mb-8">
                Government Contracting Automation & Consulting Package
              </p>
              <div className="flex flex-wrap justify-center gap-4 mt-8">
                <Button
                  onClick={() => scrollToSection('pricing-tiers')}
                  size="lg"
                  className="bg-[#FF6B1A] hover:bg-[#FF8B3A] text-white px-8 py-6 text-lg"
                >
                  View Tiers
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
            <Button
              onClick={() => scrollToSection('comparison')}
              size="lg"
              variant="outline"
              className="border-white text-[#0A2240] hover:text-[#0A2240] bg-white/90 hover:bg-white px-8 py-6 text-lg font-semibold"
            >
              Compare Features
            </Button>
              </div>
            </div>
          </div>
        </section>
        {/* Pricing Tiers Section */}
        <section id="pricing-tiers" className="py-20 bg-background">
          <div className="container mx-auto px-6">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-4xl font-bold mb-4" style={{ color: '#0A2240' }}>Tier Details</h2>
                <p className="text-lg text-muted-foreground">Three tiers designed to match your goals and timeline</p>
              </div>

              <Accordion type="single" collapsible className="space-y-6">
                {/* Foundation Tier */}
                <AccordionItem value="foundation" className="border-2 border-primary/20 rounded-lg overflow-hidden shadow-lg">
                  <AccordionTrigger className="bg-gradient-to-r from-primary/5 to-transparent px-6 py-6 hover:no-underline">
                    <div className="flex items-center justify-between w-full pr-4">
                      <div className="flex items-center gap-4">
                        <div className="bg-primary/10 p-3 rounded-full">
                          <Wrench className="h-8 w-8 text-primary" />
                        </div>
                        <div className="text-left">
                          <h3 className="text-2xl font-bold" style={{ color: '#0A2240' }}>FOUNDATION</h3>
                          <p className="text-sm text-muted-foreground">Discovery & Setup</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-3xl font-bold text-primary">$3,900</div>
                        <Badge className="mt-1">Validate Feasibility</Badge>
                      </div>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="px-6 pb-6">
                    <div className="space-y-6 mt-4">
                      <p className="text-muted-foreground">
                        <strong>Perfect for:</strong> Validating feasibility and organizing your documents before full commitment
                      </p>

                      <Accordion type="single" collapsible className="space-y-3">
                        <AccordionItem value="foundation-tech" className="border rounded-md">
                          <AccordionTrigger className="px-4 py-3 text-sm font-semibold">
                            Technical Feasibility Analysis
                          </AccordionTrigger>
                          <AccordionContent className="px-4 pb-4">
                            <ul className="space-y-2 text-sm">
                              <li className="flex items-start gap-2">
                                <Check className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                                <span>SAM.gov API/scraping capability assessment</span>
                              </li>
                              <li className="flex items-start gap-2">
                                <Check className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                                <span>Review of 4-5 sample bid packages (data extraction testing)</span>
                              </li>
                              <li className="flex items-start gap-2">
                                <Check className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                                <span>Local and state portal connectivity assessment (Florida focus)</span>
                              </li>
                              <li className="flex items-start gap-2">
                                <Check className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                                <span>PDF parsing and document structure analysis</span>
                              </li>
                              <li className="flex items-start gap-2">
                                <Check className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                                <span>NAICS code filtering prototype</span>
                              </li>
                              <li className="flex items-start gap-2">
                                <Check className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                                <span>Architecture recommendations</span>
                              </li>
                            </ul>
                          </AccordionContent>
                        </AccordionItem>

                        <AccordionItem value="foundation-security" className="border rounded-md">
                          <AccordionTrigger className="px-4 py-3 text-sm font-semibold">
                            Data & Security Assessment
                          </AccordionTrigger>
                          <AccordionContent className="px-4 pb-4">
                            <ul className="space-y-2 text-sm">
                              <li className="flex items-start gap-2">
                                <Check className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                                <span>Data security requirements review</span>
                              </li>
                              <li className="flex items-start gap-2">
                                <Check className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                                <span>Personnel Suitability/Background check requirements</span>
                              </li>
                              <li className="flex items-start gap-2">
                                <Check className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                                <span>Document handling compliance standards</span>
                              </li>
                              <li className="flex items-start gap-2">
                                <Check className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                                <span>Infrastructure and hosting recommendations</span>
                              </li>
                            </ul>
                          </AccordionContent>
                        </AccordionItem>

                        <AccordionItem value="foundation-onboarding" className="border rounded-md">
                          <AccordionTrigger className="px-4 py-3 text-sm font-semibold">
                            Full Onboarding Document Management
                          </AccordionTrigger>
                          <AccordionContent className="px-4 pb-4">
                            <ul className="space-y-2 text-sm">
                              <li className="flex items-start gap-2">
                                <Check className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                                <span>We serve as your Project Manager coordinating with expert consultant</span>
                              </li>
                              <li className="flex items-start gap-2">
                                <Check className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                                <span>Document gathering strategy and comprehensive checklist</span>
                              </li>
                              <li className="flex items-start gap-2">
                                <Check className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                                <span>Organizational system for all compliance documents</span>
                              </li>
                              <li className="flex items-start gap-2">
                                <Check className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                                <span>Quality control review of all submissions</span>
                              </li>
                              <li className="flex items-start gap-2">
                                <Check className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                                <span>Compliance verification against SAM.gov requirements</span>
                              </li>
                              <li className="flex items-start gap-2">
                                <Check className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                                <span>Document gap analysis and remediation plan</span>
                              </li>
                            </ul>
                          </AccordionContent>
                        </AccordionItem>
                      </Accordion>

                      <Card className="bg-muted/50">
                        <CardHeader>
                          <CardTitle className="text-lg">Deliverables</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <div className="grid md:grid-cols-2 gap-3 text-sm">
                            {[
                              "Technical feasibility report (15-20 pages)",
                              "Sample data extraction from all bid packages",
                              "Working prototype: Daily opportunity digest email",
                              "Phase 2 project plan with fixed scope and timeline",
                              "Architecture diagram and technology stack recommendations",
                              "Organized onboarding document repository",
                              "Initial capability statement draft",
                              "SAM.gov profile optimization recommendations"
                            ].map((item, idx) => (
                              <div key={idx} className="flex items-start gap-2">
                                <CheckCircle2 className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                                <span>{item}</span>
                              </div>
                            ))}
                          </div>
                        </CardContent>
                      </Card>

                      <div className="flex items-center justify-between p-4 bg-primary/5 rounded-lg">
                        <div>
                          <p className="font-semibold">Timeline</p>
                          <p className="text-sm text-muted-foreground">1-2 weeks from contract signature</p>
                        </div>
                        <Calendar className="h-8 w-8 text-primary" />
                      </div>

                      <div className="pt-4">
                        <Button 
                          className="w-full bg-[#A259FF] hover:bg-[#9147E6] text-white shadow-lg shadow-[#A259FF]/30" 
                          size="lg"
                          onClick={() => {
                            document.getElementById('payment-options')?.scrollIntoView({ 
                              behavior: 'smooth',
                              block: 'start'
                            });
                          }}
                        >
                          Start with Foundation
                          <ArrowRight className="ml-2 h-5 w-5" />
                        </Button>
                        <p className="text-xs text-center text-muted-foreground mt-2">
                          Credit full $3,900 toward Launch System or Competitive Dominance
                        </p>
                      </div>
                    </div>
                  </AccordionContent>
                </AccordionItem>

                {/* Launch System Tier - MOST POPULAR */}
                <AccordionItem value="launch" className="border-4 border-[#FF6B1A] rounded-lg overflow-hidden shadow-2xl relative">
                  <div className="absolute -top-3 right-8 z-10">
                    <Badge className="bg-[#FF6B1A] text-white border-0 px-4 py-2 text-sm animate-pulse shadow-lg">
                      <Star className="w-4 h-4 mr-1 inline" />
                      BEST VALUE
                    </Badge>
                  </div>
                  <AccordionTrigger className="bg-gradient-to-r from-[#FF6B1A]/10 to-transparent px-6 py-6 hover:no-underline">
                    <div className="flex items-center justify-between w-full pr-4">
                      <div className="flex items-center gap-4">
                        <div className="bg-[#FF6B1A]/20 p-3 rounded-full">
                          <Rocket className="h-8 w-8 text-[#FF6B1A]" />
                        </div>
                        <div className="text-left">
                          <h3 className="text-2xl font-bold" style={{ color: '#0A2240' }}>LAUNCH SYSTEM</h3>
                          <p className="text-sm text-muted-foreground">Complete Government Contracting System</p>
                        </div>
                      </div>
                <div className="text-right">
                  <div className="text-3xl font-bold text-[#FF6B1A]">$14,900</div>
                </div>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="px-6 pb-6">
                    <div className="space-y-6 mt-4">
                      <Card className="bg-[#FF6B1A]/5 border-[#FF6B1A]/20">
                        <CardContent className="pt-6">
                          <p className="text-sm font-semibold mb-2">
                            <strong>Perfect for:</strong> Contractors who want everything they need to start winning contracts within 30-45 days
                          </p>
                          <p className="text-xs text-muted-foreground">Everything in Foundation, PLUS:</p>
                        </CardContent>
                      </Card>

                      <Accordion type="single" collapsible className="space-y-3">
                        <AccordionItem value="launch-consulting" className="border rounded-md bg-card">
                          <AccordionTrigger className="px-4 py-3 text-sm font-semibold">
                            Extended Expert Consulting
                          </AccordionTrigger>
                          <AccordionContent className="px-4 pb-4">
                            <ul className="space-y-2 text-sm">
                              {[
                                "Professional capability statement creation (polished final version)",
                                "Complete SAM.gov profile optimization",
                                "10+ bid templates and checklists (customized across key NAICS codes)",
                                "Live proposal writing coaching on actual bids",
                                "Past performance portfolio development and formatting",
                                "Strategy sessions for first bid selection",
                                "Quick-response support for urgent bid questions"
                              ].map((item, idx) => (
                                <li key={idx} className="flex items-start gap-2">
                                  <Check className="h-4 w-4 text-[#FF6B1A] mt-0.5 flex-shrink-0" />
                                  <span>{item}</span>
                                </li>
                              ))}
                            </ul>
                          </AccordionContent>
                        </AccordionItem>

                        <AccordionItem value="launch-automation" className="border rounded-md bg-card">
                          <AccordionTrigger className="px-4 py-3 text-sm font-semibold">
                            Advanced Automation System (Phase 1 + Phase 2)
                          </AccordionTrigger>
                          <AccordionContent className="px-4 pb-4">
                            <div className="grid md:grid-cols-2 gap-3 text-sm">
                              {[
                                "Local and state portal monitoring (SAM.gov + Florida + expandable)",
                                "Intelligent bid scoring algorithm (prioritizes best opportunities)",
                                "SDVOSB set-aside visual prioritization",
                                "Daily email digest with new opportunities",
                                "Advanced change detection with full version history",
                                "Contracting officer contact database and CRM",
                                "Bid deadline countdown and task management",
                                "Mobile notifications (SMS/push)",
                                "Integration with your email/calendar",
                                "Competitor tracking (who else is bidding)",
                                "Win/loss analysis dashboard",
                                "Automated document version control",
                                "Opportunity bookmarking with notes and tracking"
                              ].map((item, idx) => (
                                <div key={idx} className="flex items-start gap-2">
                                  <CheckCircle2 className="h-4 w-4 text-[#FF6B1A] mt-0.5 flex-shrink-0" />
                                  <span>{item}</span>
                                </div>
                              ))}
                            </div>
                          </AccordionContent>
                        </AccordionItem>

                        <AccordionItem value="launch-qa" className="border rounded-md bg-card">
                          <AccordionTrigger className="px-4 py-3 text-sm font-semibold">
                            Technical Quality Assurance by Everpeak
                          </AccordionTrigger>
                          <AccordionContent className="px-4 pb-4">
                            <ul className="space-y-2 text-sm">
                              {[
                                "Independent technical review of automation system",
                                "Workflow optimization recommendations",
                                "Integration and scalability assessment",
                                "Performance tuning and efficiency analysis",
                                "Ensures enterprise-grade automation quality"
                              ].map((item, idx) => (
                                <li key={idx} className="flex items-start gap-2">
                                  <Check className="h-4 w-4 text-[#FF6B1A] mt-0.5 flex-shrink-0" />
                                  <span>{item}</span>
                                </li>
                              ))}
                            </ul>
                          </AccordionContent>
                        </AccordionItem>

                        <AccordionItem value="launch-support" className="border rounded-md bg-card">
                          <AccordionTrigger className="px-4 py-3 text-sm font-semibold">
                            Ongoing Support (120 Days)
                          </AccordionTrigger>
                          <AccordionContent className="px-4 pb-4">
                            <ul className="space-y-2 text-sm">
                              {[
                                "Unlimited strategy calls during build phase",
                                "120 days post-launch premium technical support",
                                "System tweaks, optimizations, and enhancements",
                                "Priority response times (24-48 hours)",
                                "Monthly check-in calls for first 4 months",
                                "Dedicated support channel (email/Slack/WhatsApp)"
                              ].map((item, idx) => (
                                <li key={idx} className="flex items-start gap-2">
                                  <Check className="h-4 w-4 text-[#FF6B1A] mt-0.5 flex-shrink-0" />
                                  <span>{item}</span>
                                </li>
                              ))}
                            </ul>
                          </AccordionContent>
                        </AccordionItem>
                      </Accordion>

                      <Card className="bg-[#FF6B1A]/5 border-[#FF6B1A]/30">
                        <CardHeader>
                          <CardTitle className="text-lg flex items-center gap-2">
                            <DollarSign className="h-5 w-5 text-[#FF6B1A]" />
                            ROI Calculation
                          </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-2 text-sm">
                          <div className="flex justify-between"><span>Investment:</span><strong>$14,900</strong></div>
                          <div className="flex justify-between"><span>Typical first SDVOSB set-aside win:</span><strong>$75K-150K</strong></div>
                          <div className="flex justify-between"><span>Your 10-15% margin:</span><strong className="text-[#FF6B1A]">$7,500-22,500</strong></div>
                          <Separator className="my-2" />
                          <div className="flex justify-between text-base"><span className="font-semibold">Payback:</span><strong className="text-[#FF6B1A]">Less than 1 contract win</strong></div>
                          <div className="flex justify-between"><span>System capacity:</span><strong>15-20 bids/month long-term</strong></div>
                        </CardContent>
                      </Card>

                      <Card className="border-2 border-[#FF6B1A]/30 bg-gradient-to-br from-[#FF6B1A]/5 to-transparent">
                        <CardHeader>
                          <CardTitle className="text-base">Success Guarantee</CardTitle>
                        </CardHeader>
                        <CardContent className="text-sm">
                          <p>If you follow the process and submit 5 quality bids in 90 days with no contract wins, we'll provide Phase 3 AI features (normally $8K value) at no additional charge.</p>
                        </CardContent>
                      </Card>

                      <div className="flex items-center justify-between p-4 bg-[#FF6B1A]/5 rounded-lg">
                        <div>
                          <p className="font-semibold">Timeline</p>
                          <p className="text-sm text-muted-foreground">4-6 weeks from contract signature</p>
                        </div>
                        <Calendar className="h-8 w-8 text-[#FF6B1A]" />
                      </div>

                      <div className="pt-4">
                        <Button 
                          className="w-full bg-[#FF6B1A] hover:bg-[#FF8B3A] text-white shadow-lg shadow-[#FF6B1A]/30" 
                          size="lg"
                          onClick={() => {
                            document.getElementById('payment-options')?.scrollIntoView({ 
                              behavior: 'smooth',
                              block: 'start'
                            });
                          }}
                        >
                          Choose Launch System - Best Value
                          <Rocket className="ml-2 h-5 w-5" />
                        </Button>
                      </div>
                    </div>
                  </AccordionContent>
                </AccordionItem>

                {/* Competitive Dominance Tier */}
                <AccordionItem value="dominance" className="border-2 border-purple-500/30 rounded-lg overflow-hidden shadow-lg bg-gradient-to-br from-purple-50/50 to-transparent dark:from-purple-950/20">
                  <AccordionTrigger className="bg-gradient-to-r from-purple-500/10 to-transparent px-6 py-6 hover:no-underline">
                    <div className="flex items-center justify-between w-full pr-4">
                      <div className="flex items-center gap-4">
                        <div className="bg-gradient-to-br from-purple-500/20 to-yellow-500/20 p-3 rounded-full">
                          <Crown className="h-8 w-8 text-purple-600" />
                        </div>
                        <div className="text-left">
                          <h3 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-yellow-600 bg-clip-text text-transparent">
                            COMPETITIVE DOMINANCE
                          </h3>
                          <p className="text-sm text-muted-foreground">Elite Multi-Specialist Team + Complete System</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-3xl font-bold text-purple-600">$34,900</div>
                        <Badge className="mt-1 bg-gradient-to-r from-purple-500 to-yellow-500 text-white border-0">💎 Elite</Badge>
                      </div>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="px-6 pb-6">
                    <div className="space-y-6 mt-4">
                      <Card className="bg-gradient-to-r from-purple-500/5 to-yellow-500/5 border-purple-500/20">
                        <CardContent className="pt-6">
                          <p className="text-sm font-semibold mb-2">
                            <strong>Perfect for:</strong> Contractors building a 7-figure business who want the absolute highest win rate through specialized expert guidance
                          </p>
                          <p className="text-xs text-muted-foreground">Everything in Launch System, PLUS:</p>
                        </CardContent>
                      </Card>

                      <Accordion type="single" collapsible className="space-y-3">
                        <AccordionItem value="dom-team" className="border rounded-md bg-card">
                          <AccordionTrigger className="px-4 py-3 text-sm font-semibold">
                            Elite Multi-Specialist Consultant Team
                          </AccordionTrigger>
                          <AccordionContent className="px-4 pb-4 space-y-4">
                            <div>
                              <h4 className="font-semibold text-sm mb-2">Rapid Execution Lead (Extended)</h4>
                              <ul className="space-y-1 text-sm ml-4">
                                <li>• Expanded engagement for ongoing template refinement</li>
                                <li>• Bid process optimization and efficiency coaching</li>
                                <li>• Quick-response proposal support (6 months)</li>
                              </ul>
                            </div>
                            <div>
                              <h4 className="font-semibold text-sm mb-2">Strategic SAM.gov & Process Architect</h4>
                              <ul className="space-y-1 text-sm ml-4">
                                <li>• SAM.gov workflow expert and systems designer</li>
                                <li>• Long-term process design for scalable operations</li>
                                <li>• Weekly strategy calls (16 weeks)</li>
                              </ul>
                            </div>
                            <div>
                              <h4 className="font-semibold text-sm mb-2">Elite Proposal Strategist</h4>
                              <ul className="space-y-1 text-sm ml-4">
                                <li>• High-value proposal development specialist</li>
                                <li>• RFP writing and narrative excellence</li>
                                <li>• Bi-weekly proposal reviews (6 months)</li>
                              </ul>
                            </div>
                          </AccordionContent>
                        </AccordionItem>

                        <AccordionItem value="dom-expansion" className="border rounded-md bg-card">
                          <AccordionTrigger className="px-4 py-3 text-sm font-semibold">
                            Multi-State Discovery & Expansion
                          </AccordionTrigger>
                          <AccordionContent className="px-4 pb-4">
                            <ul className="space-y-2 text-sm">
                              {[
                                "Multi-state portal monitoring (nationwide capability)",
                                "State-by-state opportunity analysis",
                                "Regional market assessment and targeting",
                                "Multi-state subcontractor network development",
                                "Interstate compliance and licensing guidance"
                              ].map((item, idx) => (
                                <li key={idx} className="flex items-start gap-2">
                                  <Check className="h-4 w-4 text-purple-600 mt-0.5 flex-shrink-0" />
                                  <span>{item}</span>
                                </li>
                              ))}
                            </ul>
                          </AccordionContent>
                        </AccordionItem>

                        <AccordionItem value="dom-support" className="border rounded-md bg-card">
                          <AccordionTrigger className="px-4 py-3 text-sm font-semibold">
                            Unlimited Support & Proposal Assistance
                          </AccordionTrigger>
                          <AccordionContent className="px-4 pb-4">
                            <ul className="space-y-2 text-sm">
                              {[
                                "Unlimited ongoing support throughout engagement",
                                "Full proposal support for complex bids (6 months)",
                                "Priority response (12-24 hours)",
                                "Proactive system monitoring and recommendations",
                                "Strategy refinement based on win/loss patterns",
                                "Quarterly optimization reviews (entire first year)"
                              ].map((item, idx) => (
                                <li key={idx} className="flex items-start gap-2">
                                  <Check className="h-4 w-4 text-purple-600 mt-0.5 flex-shrink-0" />
                                  <span>{item}</span>
                                </li>
                              ))}
                            </ul>
                          </AccordionContent>
                        </AccordionItem>
                      </Accordion>

                      <Card className="bg-gradient-to-r from-purple-500/5 to-yellow-500/5 border-purple-500/30">
                        <CardHeader>
                          <CardTitle className="text-lg flex items-center gap-2">
                            <TrendingUp className="h-5 w-5 text-purple-600" />
                            ROI Calculation
                          </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-2 text-sm">
                          <div className="flex justify-between"><span>Investment:</span><strong>$34,900</strong></div>
                          <div className="flex justify-between"><span>Target:</span><strong>5-8 wins at $100K-300K each</strong></div>
                          <Separator className="my-2" />
                          <div className="space-y-1">
                            <div className="flex justify-between"><span>Conservative (3 wins):</span><strong>$90K-157K profit</strong></div>
                            <div className="flex justify-between"><span>Realistic (5 wins):</span><strong className="text-purple-600">$150K-262K profit</strong></div>
                            <div className="flex justify-between"><span>Aggressive (8 wins):</span><strong className="text-purple-600">$240K-420K profit</strong></div>
                          </div>
                          <Separator className="my-2" />
                          <div className="flex justify-between text-base"><span className="font-semibold">Payback:</span><strong className="text-purple-600">2-3 contract wins</strong></div>
                          <div className="flex justify-between"><span>System capacity:</span><strong>25+ bids/month with high win rates</strong></div>
                        </CardContent>
                      </Card>

                      <Card className="border-2 border-purple-500/30 bg-gradient-to-br from-purple-500/10 to-yellow-500/10">
                        <CardHeader>
                          <CardTitle className="text-base">Premium Success Guarantee</CardTitle>
                        </CardHeader>
                        <CardContent className="text-sm space-y-2">
                          <p>If you follow the process and submit 15 quality bids in 6 months with fewer than 3 contract wins, we'll provide:</p>
                          <ul className="ml-4 space-y-1">
                            <li>• Phase 3 AI features (normally $8K value) at no charge</li>
                            <li>• PLUS 6 additional months of proposal support</li>
                            <li>• PLUS 10 hours of strategic consulting</li>
                          </ul>
                        </CardContent>
                      </Card>

                      <div className="flex items-center justify-between p-4 bg-gradient-to-r from-purple-500/10 to-yellow-500/10 rounded-lg">
                        <div>
                          <p className="font-semibold">Timeline</p>
                          <p className="text-sm text-muted-foreground">8-12 weeks from contract signature</p>
                        </div>
                        <Calendar className="h-8 w-8 text-purple-600" />
                      </div>

                      <div className="pt-4">
                        <Button 
                          className="w-full bg-gradient-to-r from-purple-600 to-yellow-600 hover:from-purple-700 hover:to-yellow-700 text-white shadow-lg" 
                          size="lg"
                          onClick={() => {
                            document.getElementById('payment-options')?.scrollIntoView({ 
                              behavior: 'smooth',
                              block: 'start'
                            });
                          }}
                        >
                          Go Elite - Competitive Dominance
                          <Crown className="ml-2 h-5 w-5" />
                        </Button>
                      </div>
                    </div>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </div>
          </div>
        </section>

        {/* Payment Options - Moved here for easy access */}
        <section id="payment-options" className="py-20 bg-background border-t">
          <div className="container mx-auto px-6">
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-12">
                <Badge className="mb-4 bg-[#FF6B1A] text-white border-0 px-4 py-2 text-sm mx-auto block w-fit">
                  <DollarSign className="w-4 h-4 mr-2 inline" />
                  Flexible Payment Plans Available
                </Badge>
                <h2 className="text-4xl font-bold mb-4" style={{ color: '#0A2240' }}>Flexible Payment Options</h2>
                <p className="text-lg text-muted-foreground">Choose the payment plan that works for you</p>
              </div>

              <Accordion type="single" collapsible className="space-y-4">
                <AccordionItem value="payment-foundation" className="border rounded-lg bg-card">
                  <AccordionTrigger className="px-6 py-4 hover:no-underline">
                    <div className="flex items-center gap-3">
                      <DollarSign className="h-6 w-6 text-primary" />
                      <span className="font-semibold">Foundation - $3,900 Payment Plans</span>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="px-6 pb-4">
                    <div className="space-y-4">
                      <Card className="border-primary/20">
                        <CardHeader>
                          <CardTitle className="text-base">Plan A - Split Payment</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-2 text-sm">
                          <div className="flex justify-between"><span>Payment 1:</span><strong>$2,000 at contract signature</strong></div>
                          <div className="flex justify-between"><span>Payment 2:</span><strong>$1,900 at delivery</strong></div>
                        </CardContent>
                      </Card>
                    </div>
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="payment-launch" className="border-2 border-[#FF6B1A]/30 rounded-lg bg-card">
                  <AccordionTrigger className="px-6 py-4 hover:no-underline">
                    <div className="flex items-center gap-3">
                      <DollarSign className="h-6 w-6 text-[#FF6B1A]" />
                      <span className="font-semibold">Launch System - $14,900 Payment Plans</span>
                      <Badge className="bg-[#FF6B1A] text-white border-0 ml-auto mr-4">Best Value</Badge>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="px-6 pb-4">
                    <div className="grid md:grid-cols-3 gap-4">
                      <Card className="border-[#FF6B1A]/30 flex flex-col h-full">
                        <CardHeader>
                          <CardTitle className="text-sm">Plan A - Pay in Full</CardTitle>
                          <Badge className="bg-green-500 text-white border-0 w-fit">5% Discount</Badge>
                        </CardHeader>
                        <CardContent className="flex flex-col flex-1 text-sm">
                          <div className="flex-1 space-y-2">
                            <div className="text-2xl font-bold text-[#FF6B1A]">$14,155</div>
                            <p className="text-xs text-muted-foreground line-through">$14,900</p>
                            <p className="text-green-600 font-semibold">You save: $745</p>
                          </div>
                          
                          <div className="pt-4">
                            <Button 
                              onClick={() => window.open('https://buy.stripe.com/4gM14mcfC9AZ7V5fVXaVa0a', '_blank')}
                              className="w-full bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white font-semibold shadow-lg"
                              size="lg"
                            >
                              <CreditCard className="mr-2 h-4 w-4" />
                              Pay in Full - Save $745
                            </Button>
                          </div>
                        </CardContent>
                      </Card>

                      <Card className="flex flex-col h-full">
                        <CardHeader>
                          <CardTitle className="text-sm">Plan B - Split Payment</CardTitle>
                        </CardHeader>
                        <CardContent className="flex flex-col flex-1 text-sm">
                          <div className="flex-1 space-y-2">
                            <div>Payment 1: <strong>$6,000</strong> at signature</div>
                            <div>Payment 2: <strong>$4,450</strong> at Week 3</div>
                            <div>Payment 3: <strong>$4,450</strong> at Week 5</div>
                          </div>
                          
                          <div className="pt-4">
                            <Button 
                              onClick={() => window.open('https://buy.stripe.com/9B67sK7Zm7sRejt7praVa0b', '_blank')}
                              className="w-full bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white font-semibold shadow-lg"
                              size="lg"
                            >
                              <Calendar className="mr-2 h-4 w-4" />
                              Complete Payment 1
                            </Button>
                          </div>
                        </CardContent>
                      </Card>

                      <Card className="flex flex-col h-full">
                        <CardHeader>
                          <CardTitle className="text-sm">Plan C - Monthly</CardTitle>
                        </CardHeader>
                        <CardContent className="flex flex-col flex-1 text-sm">
                          <div className="flex-1 space-y-2">
                            <div className="text-2xl font-bold">$3,900</div>
                            <p className="text-xs text-muted-foreground">per month x 4 months</p>
                            <p className="text-xs">Total: $15,600</p>
                          </div>
                          
                          <div className="pt-4">
                            <Button 
                              onClick={() => window.open('https://buy.stripe.com/fZu5kCdjG3cB8Z9257aVa0c', '_blank')}
                              className="w-full bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white font-semibold shadow-lg"
                              size="lg"
                            >
                              <Repeat className="mr-2 h-4 w-4" />
                              Start Monthly Plan
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    </div>
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="payment-dominance" className="border-2 border-purple-500/30 rounded-lg bg-card">
                  <AccordionTrigger className="px-6 py-4 hover:no-underline">
                    <div className="flex items-center gap-3">
                      <DollarSign className="h-6 w-6 text-purple-600" />
                      <span className="font-semibold">Competitive Dominance - $34,900 Payment Plans</span>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="px-6 pb-4">
                    <div className="grid md:grid-cols-3 gap-4">
                      <Card className="border-purple-500/30">
                        <CardHeader>
                          <CardTitle className="text-sm">Plan A - Pay in Full</CardTitle>
                          <Badge className="bg-green-500 text-white border-0 w-fit">5% Discount</Badge>
                        </CardHeader>
                        <CardContent className="space-y-2 text-sm">
                          <div className="text-2xl font-bold text-purple-600">$33,155</div>
                          <p className="text-xs text-muted-foreground line-through">$34,900</p>
                          <p className="text-green-600 font-semibold">You save: $1,745</p>
                        </CardContent>
                      </Card>

                      <Card>
                        <CardHeader>
                          <CardTitle className="text-sm">Plan B - Split Payment</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-2 text-sm">
                          <div>Payment 1: <strong>$12,000</strong> at signature</div>
                          <div>Payment 2: <strong>$11,500</strong> at Week 3</div>
                          <div>Payment 3: <strong>$11,400</strong> at Week 7</div>
                        </CardContent>
                      </Card>

                      <Card>
                        <CardHeader>
                          <CardTitle className="text-sm">Plan C - Monthly</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-2 text-sm">
                          <div className="text-2xl font-bold">$6,100</div>
                          <p className="text-xs text-muted-foreground">per month x 6 months</p>
                          <p className="text-xs">Total: $36,600</p>
                        </CardContent>
                      </Card>
                    </div>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>

              <div className="mt-8 max-w-3xl mx-auto">
                <Alert className="border-[#FF6B1A] bg-gradient-to-r from-[#FF6B1A]/10 to-[#FF6B1A]/5 shadow-md">
                  <Shield className="h-5 w-5 text-[#FF6B1A]" />
                  <AlertDescription className="ml-2 text-base">
                    <strong className="text-[#FF6B1A]">90-Day Money-Back Guarantee:</strong> Not satisfied for any reason? We'll refund your entire investment through Stripe—no questions asked.
                  </AlertDescription>
                </Alert>
              </div>
            </div>
          </div>
        </section>

        {/* Challenge Section */}
        <section className="py-16 bg-muted/50">
          <div className="container mx-auto px-6">
            <div className="max-w-6xl mx-auto">
              <Card className="border-l-4 border-l-destructive shadow-lg">
                <CardHeader>
                  <div className="flex items-center gap-3 mb-2">
                    <AlertTriangle className="h-8 w-8 text-destructive" />
                    <CardTitle className="text-3xl" style={{ color: '#0A2240' }}>YOUR CHALLENGE</CardTitle>
                  </div>
                  <CardDescription className="text-base">
                    You have a golden ticket: Blake's Service-Disabled Veteran-Owned Small Business (SDVOSB) certification.
                    This gives you automatic preference on billions of dollars in federal contracts. But there's a problem:
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-3">
                      <div className="flex items-start gap-2">
                        <X className="h-5 w-5 text-destructive mt-0.5 flex-shrink-0" />
                        <p className="text-sm">2,000+ government portals posting opportunities daily</p>
                      </div>
                      <div className="flex items-start gap-2">
                        <X className="h-5 w-5 text-destructive mt-0.5 flex-shrink-0" />
                        <p className="text-sm">100+ page bid packages with constant addendums</p>
                      </div>
                      <div className="flex items-start gap-2">
                        <X className="h-5 w-5 text-destructive mt-0.5 flex-shrink-0" />
                        <p className="text-sm">Miss ONE addendum = automatic disqualification</p>
                      </div>
                      <div className="flex items-start gap-2">
                        <X className="h-5 w-5 text-destructive mt-0.5 flex-shrink-0" />
                        <p className="text-sm">GovDash rejected you as "too small"</p>
                      </div>
                      <div className="flex items-start gap-2">
                        <X className="h-5 w-5 text-destructive mt-0.5 flex-shrink-0" />
                        <p className="text-sm">GovExpert charges $1,200+ but doesn't solve the update problem</p>
                      </div>
                      <div className="flex items-start gap-2">
                        <X className="h-5 w-5 text-destructive mt-0.5 flex-shrink-0" />
                        <p className="text-sm">Manual monitoring is impossible at scale</p>
                      </div>
                    </div>
                    <Card className="bg-destructive/10 border-destructive/20">
                      <CardHeader>
                        <CardTitle className="text-lg text-destructive">Every week without a system, you're missing:</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-2 text-sm">
                        <p>• 50+ SDVOSB set-aside opportunities</p>
                        <p>• $2.3M in contracts awarded in Florida alone</p>
                        <p>• Relationship building with contracting officers</p>
                        <p>• Your competitor (Outlast Roofing) is winning with automation</p>
                        <Separator className="my-3" />
                        <p className="font-bold text-destructive text-base">
                          The brutal truth: One missed $100K contract = $10K-15K in lost profit
                        </p>
                      </CardContent>
                    </Card>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Solution Section */}
        <section className="py-16 bg-muted/50">
          <div className="container mx-auto px-6">
            <div className="max-w-6xl mx-auto">
              <Card className="border-l-4 border-l-[#FF6B1A] shadow-lg">
                <CardHeader>
                  <div className="flex items-center gap-3 mb-2">
                    <Lightbulb className="h-8 w-8 text-[#FF6B1A]" />
                    <CardTitle className="text-3xl" style={{ color: '#0A2240' }}>OUR SOLUTION</CardTitle>
                  </div>
                  <CardDescription className="text-base">
                    We build you a complete government contracting system that you OWN - not a subscription you rent forever.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {[
                      { icon: Target, text: "Custom automation tailored to your NAICS codes (not generic monitoring)" },
                      { icon: Users, text: "Expert consultant team to guide you through the process" },
                      { icon: Shield, text: "Technical QA by Everpeak ensuring enterprise-grade quality" },
                      { icon: Zap, text: "Extended support to ensure your success" },
                      { icon: TrendingUp, text: "Strategic frameworks for scaling nationwide" },
                      { icon: CheckCircle2, text: "You own it — with full control to turn it into your own SaaS with an AI partner", highlight: true },
                    ].map((item, idx) => (
                      <Card key={idx} className={`${item.highlight ? 'bg-[#FF6B1A]/10 border-[#FF6B1A]' : ''}`}>
                        <CardContent className="pt-6">
                          <div className="flex items-start gap-3">
                            <item.icon className={`h-6 w-6 flex-shrink-0 ${item.highlight ? 'text-[#FF6B1A]' : 'text-primary'}`} />
                            <p className="text-sm">{item.text}</p>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Comparison Table */}
        <section id="comparison" className="py-20 bg-muted/50">
          <div className="container mx-auto px-6">
            <div className="max-w-7xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-4xl font-bold mb-4" style={{ color: '#0A2240' }}>Side-by-Side Comparison</h2>
                <p className="text-lg text-muted-foreground">Compare features across all three tiers</p>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full border-collapse bg-card rounded-lg overflow-hidden shadow-lg">
                  <thead>
                    <tr className="bg-gradient-to-r from-[#0A2240] to-[#1a3a5f]">
                      <th className="p-4 text-left text-white font-semibold">Feature</th>
                      <th className="p-4 text-center text-white font-semibold border-l border-white/10">
                        <div>Foundation</div>
                        <div className="text-sm font-normal opacity-80">$3,900</div>
                      </th>
                      <th className="p-4 text-center text-white font-semibold border-l border-white/10 bg-[#FF6B1A]/20">
                        <div>Launch System</div>
                        <div className="text-sm font-normal opacity-80">$14,900</div>
                        <Badge className="mt-1 bg-[#FF6B1A] text-white border-0 text-xs">Best Value</Badge>
                      </th>
                      <th className="p-4 text-center text-white font-semibold border-l border-white/10">
                        <div>Competitive Dominance</div>
                        <div className="text-sm font-normal opacity-80">$34,900</div>
                      </th>
                    </tr>
                  </thead>
                  <tbody className="text-sm">
                    {[
                      { feature: "Timeline", foundation: "1-2 weeks", launch: "4-6 weeks", dominance: "8-12 weeks" },
                      { feature: "Consultant Team", foundation: "Expert consultant", launch: "Extended consulting", dominance: "Multi-specialist team" },
                      { feature: "Automation Phase", foundation: "Discovery only", launch: "Phase 1 + 2 (Full)", dominance: "Phase 1 + 2 (Full)" },
                      { feature: "Technical QA", foundation: false, launch: true, dominance: "Advanced QA by Harry" },
                      { feature: "Capability Statement", foundation: "Draft", launch: "Professional", dominance: "Professional" },
                      { feature: "SAM.gov Optimization", foundation: "Recommendations", launch: "Complete", dominance: "Complete" },
                      { feature: "Portal Coverage", foundation: "Local & State", launch: "Local & State", dominance: "Multi-State (Nationwide)" },
                      { feature: "Bid Templates", foundation: "Framework", launch: "10+ scenarios", dominance: "20+ scenarios (all NAICS)" },
                      { feature: "Contracting Officer CRM", foundation: false, launch: true, dominance: true },
                      { feature: "Win/Loss Analysis", foundation: false, launch: true, dominance: true },
                      { feature: "Ongoing Support", foundation: "None", launch: "120 days premium", dominance: "Unlimited support" },
                      { feature: "Proposal Support", foundation: false, launch: "Coaching included", dominance: "Full support (6 months)" },
                      { feature: "Training Videos", foundation: false, launch: "15+ modules", dominance: "25+ modules" },
                      { feature: "Weekly Strategy Calls", foundation: false, launch: "Monthly check-ins", dominance: "Weekly (16 weeks)" },
                      { feature: "Proposal Reviews", foundation: false, launch: false, dominance: "Bi-weekly (6 months)" },
                      { feature: "Multi-State Expansion", foundation: false, launch: "Roadmap", dominance: "Full planning + execution" },
                    ].map((row, idx) => (
                      <tr key={idx} className={idx % 2 === 0 ? 'bg-muted/30' : ''}>
                        <td className="p-4 font-medium">{row.feature}</td>
                        <td className="p-4 text-center border-l border-muted">
                          {typeof row.foundation === 'boolean' ? (
                            row.foundation ? <Check className="h-5 w-5 text-primary mx-auto" /> : <X className="h-5 w-5 text-muted-foreground mx-auto" />
                          ) : row.foundation}
                        </td>
                        <td className="p-4 text-center border-l border-muted bg-[#FF6B1A]/5">
                          {typeof row.launch === 'boolean' ? (
                            row.launch ? <Check className="h-5 w-5 text-[#FF6B1A] mx-auto" /> : <X className="h-5 w-5 text-muted-foreground mx-auto" />
                          ) : row.launch}
                        </td>
                        <td className="p-4 text-center border-l border-muted">
                          {typeof row.dominance === 'boolean' ? (
                            row.dominance ? <Check className="h-5 w-5 text-purple-600 mx-auto" /> : <X className="h-5 w-5 text-muted-foreground mx-auto" />
                          ) : row.dominance}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>

        {/* Bonuses Section */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-6">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-4xl font-bold mb-4" style={{ color: '#0A2240' }}>Special Launch Bonuses</h2>
                <p className="text-lg text-muted-foreground">Included with all tiers</p>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[
                  { title: "GovExpert Competitive Intelligence", desc: "Alternative to $1,200+ GovExpert subscription", value: "$500", all: true },
                  { title: "NAICS Market Analysis", desc: "Detailed opportunity analysis for your 7 NAICS codes", value: "$750", all: true },
                  { title: "First-Year Bid Calendar", desc: "Pre-populated with typical bid cycles", value: "$300", all: true },
                  { title: "Contracting Officer Database", desc: "50+ key contracting officers researched", value: "$400", tiers: ["Launch", "Dominance"] },
                  { title: "Competitive Intelligence Package", desc: "Analysis of top 10 competitors in your NAICS", value: "$1,200", tiers: ["Dominance"] },
                ].map((bonus, idx) => (
                  <Card key={idx} className="hover:shadow-lg transition-shadow border-2 border-transparent hover:border-[#FF6B1A]/30">
                    <CardHeader>
                      <div className="flex items-start justify-between mb-2">
                        <Gift className="h-8 w-8 text-[#FF6B1A] flex-shrink-0" />
                        <Badge className="bg-green-500 text-white border-0">{bonus.value} VALUE</Badge>
                      </div>
                      <CardTitle className="text-lg">{bonus.title}</CardTitle>
                      <CardDescription>{bonus.desc}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <p className="text-xs text-muted-foreground">
                        {bonus.all ? "Included with all tiers" : `Included with: ${bonus.tiers?.join(", ")}`}
                      </p>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <Card className="mt-8 border-2 border-[#FF6B1A]/30 bg-gradient-to-r from-[#FF6B1A]/5 to-transparent">
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between flex-wrap gap-4">
                    <div>
                      <h3 className="text-xl font-bold mb-2">Total Bonus Value</h3>
                      <p className="text-sm text-muted-foreground">Added value on top of your tier selection</p>
                    </div>
                    <div className="grid grid-cols-3 gap-6 text-center">
                      <div>
                        <div className="text-2xl font-bold text-primary">$1,550</div>
                        <div className="text-xs text-muted-foreground">Foundation</div>
                      </div>
                      <div>
                        <div className="text-2xl font-bold text-[#FF6B1A]">$1,950</div>
                        <div className="text-xs text-muted-foreground">Launch System</div>
                      </div>
                      <div>
                        <div className="text-2xl font-bold text-purple-600">$3,150</div>
                        <div className="text-xs text-muted-foreground">Dominance</div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Decision Framework */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-6">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-4xl font-bold mb-4" style={{ color: '#0A2240' }}>Which Tier Is Right for You?</h2>
                <p className="text-lg text-muted-foreground">Find your perfect match</p>
              </div>

              <div className="grid md:grid-cols-3 gap-8">
                <Card className="border-2 border-primary/30">
                  <CardHeader className="bg-primary/5">
                    <div className="flex items-center gap-3 mb-2">
                      <Wrench className="h-6 w-6 text-primary" />
                      <CardTitle className="text-xl">Choose Foundation if:</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent className="pt-6">
                    <ul className="space-y-3 text-sm">
                      {[
                        "You need to validate technical feasibility first",
                        "You need help organizing onboarding documents",
                        "Budget is tightest constraint right now",
                        "You want proof before larger commitment",
                        "You're still learning about government contracting",
                        "Timeline isn't urgent (exploring over 3-6 months)"
                      ].map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <Check className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>

                <Card className="border-4 border-[#FF6B1A] shadow-2xl transform scale-105">
              <CardHeader className="bg-gradient-to-r from-[#FF6B1A]/10 to-transparent">
                <div className="flex items-center gap-3 mb-2">
                      <Rocket className="h-6 w-6 text-[#FF6B1A]" />
                      <CardTitle className="text-xl">Choose Launch System if:</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent className="pt-6">
                    <ul className="space-y-3 text-sm">
                      {[
                        "You want EVERYTHING you need in a complete system",
                        "You want advanced automation (Phase 1 + Phase 2)",
                        "You want technical QA by Everpeak experts",
                        "You want 120 days of premium support",
                        "You want the best value - enterprise quality without enterprise price",
                        "You're ready to submit bids within 30-45 days",
                        "You're committed to winning contracts",
                        "You want scalable infrastructure for local/state opportunities"
                      ].map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <Check className="h-4 w-4 text-[#FF6B1A] mt-0.5 flex-shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>

                <Card className="border-2 border-purple-500/30 bg-gradient-to-br from-purple-50/50 to-transparent dark:from-purple-950/20">
                  <CardHeader className="bg-gradient-to-r from-purple-500/10 to-transparent">
                    <div className="flex items-center gap-3 mb-2">
                      <Crown className="h-6 w-6 text-purple-600" />
                      <CardTitle className="text-xl">Choose Dominance if:</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent className="pt-6">
                    <ul className="space-y-3 text-sm">
                      {[
                        "You want a TEAM of specialists, not just one consultant",
                        "You're targeting high-value contracts ($500K+)",
                        "You need weekly strategic calls for process design",
                        "You want bi-weekly proposal reviews with elite strategist",
                        "You need unlimited ongoing support and proposal assistance",
                        "You're planning multi-state expansion within 6-12 months",
                        "You want the absolute highest win rate",
                        "You're building a 7-figure business with nationwide footprint"
                      ].map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <Check className="h-4 w-4 text-purple-600 mt-0.5 flex-shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* The Bottom Line */}
        <section className="py-20 bg-gradient-to-r from-[#0A2240] to-[#1a3a5f] text-white">
          <div className="container mx-auto px-6">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-4xl font-bold text-center mb-12">THE BOTTOM LINE</h2>
              
              <div className="space-y-8">
                <Card className="bg-white/10 border-white/20 text-white">
                  <CardContent className="pt-6">
                    <p className="text-lg mb-4">
                      You have a golden ticket with Blake's SDVOSB certification. The question isn't whether you can win government contracts - it's how complete you want your system and whether you need a specialist team.
                    </p>
                    
                    <div className="grid md:grid-cols-2 gap-6 mt-6">
                      <div>
                        <h3 className="font-bold text-xl mb-3 text-[#FF6B1A]">The Problem:</h3>
                        <ul className="space-y-2 text-sm opacity-90">
                          <li>• GovDash rejected you as "too small" ($10K+/year)</li>
                          <li>• GovExpert wants $1,200+ (doesn't solve updates)</li>
                          <li>• Outlast Roofing is winning with automation</li>
                          <li>• ONE $100K contract = $10K profit</li>
                        </ul>
                      </div>
                      <div>
                        <h3 className="font-bold text-xl mb-3 text-[#FF6B1A]">The Solution:</h3>
                        <ul className="space-y-2 text-sm opacity-90">
                          <li>• Launch System: $14,900 one-time</li>
                          <li>• Pays for itself in &lt;2 wins</li>
                          <li>• Complete system you OWN</li>
                          
                        </ul>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-[#FF6B1A] border-[#FF6B1A] text-white transform scale-105 shadow-2xl">
                  <CardHeader>
                    <CardTitle className="text-2xl flex items-center gap-2">
                      <Rocket className="h-8 w-8" />
                      Launch System - The Smart Choice
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <div className="font-bold text-3xl mb-1">$14,900</div>
                        <div className="opacity-90">One-time investment</div>
                      </div>
                      <div>
                        <div className="font-bold text-3xl mb-1">&lt;2 Wins</div>
                        <div className="opacity-90">To break even</div>
                      </div>
                    </div>
                    <Separator className="bg-white/30" />
                    <p className="font-semibold text-lg">
                      This is where 93% of smart contractors invest. Complete system + Technical QA + 120 days support + Strategic framework.
                    </p>
                  </CardContent>
                </Card>

                <div className="text-center space-y-4">
                  <p className="text-xl font-semibold text-[#FF6B1A]">
                    Every week you wait is money missed. Your competitors are bidding right now.
                  </p>
                  <Button 
                    onClick={() => scrollToSection('pricing-tiers')}
                    size="lg" 
                    className="bg-[#FF6B1A] hover:bg-[#FF8B3A] text-white px-12 py-6 text-xl shadow-2xl"
                  >
                    Which system will you choose to dominate?
                    <ArrowRight className="ml-2 h-6 w-6" />
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Next Steps */}
        <section className="py-20 bg-muted/50">
          <div className="container mx-auto px-6">
            <div className="max-w-5xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-4xl font-bold mb-4" style={{ color: '#0A2240' }}>Next Steps</h2>
                <p className="text-lg text-muted-foreground">Your journey to competitive dominance starts here</p>
              </div>

              <div className="grid md:grid-cols-4 gap-6">
                {[
                  { num: "1", title: "Review & Payment", desc: "Download your documents and design proposal, then process your payment using the secure link.", icon: FileText, time: "Today" },
                  { num: "2", title: "Kickoff Call", desc: "We'll schedule your kickoff call to review any final details and ensure everything's ready to go.", icon: MessageSquare, time: "Within 48 hours" },
                  { num: "3", title: "Discovery Begins", desc: "We start the technical discovery process — reviewing goals, gathering documents, and setting up weekly check-ins.", icon: Target, time: "Week 1" },
                  { num: "4", title: "You're Bidding", desc: "Your system is live and operational — with opportunities identified and your first bids ready to go.", icon: Rocket, time: "Week 4" },
                ].map((step, idx) => (
                  <Card key={idx} className="relative border-2 border-primary/20 hover:border-[#FF6B1A]/50 transition-colors">
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                      <div className="w-8 h-8 rounded-full bg-[#FF6B1A] text-white flex items-center justify-center font-bold">
                        {step.num}
                      </div>
                    </div>
                    <CardHeader className="pt-8 text-center">
                      <step.icon className="h-12 w-12 text-[#FF6B1A] mx-auto mb-3" />
                      <CardTitle className="text-lg">{step.title}</CardTitle>
                      <Badge className="mx-auto">{step.time}</Badge>
                    </CardHeader>
                    <CardContent className="text-center">
                      <p className="text-sm text-muted-foreground">{step.desc}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <div className="mt-12 text-center">
                <Button 
                  onClick={() => scrollToSection('payment-options')}
                  size="lg" 
                  className="bg-[#FF6B1A] hover:bg-[#FF8B3A] text-white px-12 py-6 text-xl shadow-lg"
                >
                  <Calendar className="mr-3 h-6 w-6" />
                  Review Your Flexible Payment Options
                  <ArrowRight className="ml-3 h-6 w-6" />
                </Button>
                <p className="mt-4 text-sm text-muted-foreground">
                  Let's talk strategy. Let's build your competitive advantage.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Why Launch System */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-6">
            <div className="max-w-5xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-4xl font-bold mb-4" style={{ color: '#0A2240' }}>Why Launch System is the Smart Choice</h2>
                <p className="text-lg text-muted-foreground">Most contractors think they need to "start small" and upgrade later. Here's the truth:</p>
              </div>

              <div className="grid md:grid-cols-2 gap-8">
                <Card className="border-2 border-destructive/30">
                  <CardHeader className="bg-destructive/5">
                    <CardTitle className="text-xl text-destructive flex items-center gap-2">
                      <X className="h-6 w-6" />
                      "Start Small" Approach
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="pt-6 space-y-3">
                    <div className="flex items-start gap-3">
                      <div className="w-6 h-6 rounded-full bg-destructive/10 flex items-center justify-center flex-shrink-0 text-sm font-bold text-destructive">1</div>
                      <div>
                        <p className="font-semibold">Pay $3,900 for discovery</p>
                        <p className="text-sm text-muted-foreground">Validate feasibility</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-6 h-6 rounded-full bg-destructive/10 flex items-center justify-center flex-shrink-0 text-sm font-bold text-destructive">2</div>
                      <div>
                        <p className="font-semibold">Realize you need the full system</p>
                        <p className="text-sm text-muted-foreground">Discovery confirms it's possible</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-6 h-6 rounded-full bg-destructive/10 flex items-center justify-center flex-shrink-0 text-sm font-bold text-destructive">3</div>
                      <div>
                        <p className="font-semibold">Pay another $11,000 to upgrade</p>
                        <p className="text-sm text-muted-foreground">Credit applied but delays start</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-6 h-6 rounded-full bg-destructive/10 flex items-center justify-center flex-shrink-0 text-sm font-bold text-destructive">4</div>
                      <div>
                        <p className="font-semibold">Wait additional weeks for build</p>
                        <p className="text-sm text-muted-foreground">Lost time = lost opportunities</p>
                      </div>
                    </div>
                    <Separator />
                    <div className="text-center pt-2">
                      <div className="text-2xl font-bold text-destructive mb-1">$14,900 + Lost Time</div>
                      <p className="text-sm text-muted-foreground">Plus delayed revenue from missed bids</p>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-4 border-[#FF6B1A] shadow-2xl">
                  <CardHeader className="bg-gradient-to-r from-[#FF6B1A]/10 to-transparent">
                    <CardTitle className="text-xl text-[#FF6B1A] flex items-center gap-2">
                      <CheckCircle2 className="h-6 w-6" />
                      Launch System Approach
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="pt-6 space-y-3">
                    <div className="flex items-start gap-3">
                      <div className="w-6 h-6 rounded-full bg-[#FF6B1A]/20 flex items-center justify-center flex-shrink-0 text-sm font-bold text-[#FF6B1A]">1</div>
                      <div>
                        <p className="font-semibold">Pay $14,900 once</p>
                        <p className="text-sm text-muted-foreground">Complete system, no surprises</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-6 h-6 rounded-full bg-[#FF6B1A]/20 flex items-center justify-center flex-shrink-0 text-sm font-bold text-[#FF6B1A]">2</div>
                      <div>
                        <p className="font-semibold">Get complete system immediately</p>
                        <p className="text-sm text-muted-foreground">Phase 1 + Phase 2 automation</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-6 h-6 rounded-full bg-[#FF6B1A]/20 flex items-center justify-center flex-shrink-0 text-sm font-bold text-[#FF6B1A]">3</div>
                      <div>
                        <p className="font-semibold">Technical QA by Everpeak included</p>
                        <p className="text-sm text-muted-foreground">Enterprise-grade quality assurance</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-6 h-6 rounded-full bg-[#FF6B1A]/20 flex items-center justify-center flex-shrink-0 text-sm font-bold text-[#FF6B1A]">4</div>
                      <div>
                        <p className="font-semibold">Start bidding in 30-45 days</p>
                        <p className="text-sm text-muted-foreground">Fast track to revenue</p>
                      </div>
                    </div>
                    <Separator />
                    <div className="text-center pt-2">
                      <div className="text-2xl font-bold text-[#FF6B1A] mb-1">$14,900 + No Delays</div>
                      <p className="text-sm text-muted-foreground">Faster to revenue, same total cost</p>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Card className="mt-8 bg-gradient-to-r from-[#FF6B1A]/10 to-transparent border-2 border-[#FF6B1A]/30">
                <CardContent className="pt-6">
                  <div className="text-center space-y-4">
                    <p className="text-xl font-bold" style={{ color: '#0A2240' }}>
                      The Launch System gives you everything Competitive Dominance has except the expanded specialist team and multi-state capabilities.
                    </p>
                    <p className="text-lg text-muted-foreground">
                      It's the same automation, same QA, same support, same strategic framework for your local and state market.
                    </p>
                    <Separator className="max-w-md mx-auto" />
                    <p className="text-base">
                      <strong>For 93% of contractors, Launch System is the complete solution.</strong>
                    </p>
                    <p className="text-sm text-muted-foreground max-w-2xl mx-auto">
                      Only upgrade to Competitive Dominance if you truly need weekly strategic calls, bi-weekly proposal reviews, 
                      unlimited support for $500K+ bids, and multi-state expansion planning.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </div>
    </DashboardLayout>
  );
};

export default Pricing;
