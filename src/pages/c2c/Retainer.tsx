import { useEffect, useState } from 'react';
import { DashboardLayout } from '@/components/c2c/DashboardLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { 
  CheckCircle2, 
  MessageSquare, 
  Zap, 
  Wrench, 
  Target, 
  Users, 
  Shield, 
  Globe, 
  X,
  CreditCard,
  TrendingUp,
  Sparkles,
  ChevronDown,
  ChevronUp,
  Clock,
  Plus
} from 'lucide-react';

const Retainer = () => {
  useEffect(() => {
    document.title = 'Retainer Plans - C2C Dashboard';
  }, []);

  const [expandedAccordions, setExpandedAccordions] = useState<{ [key: string]: string[] }>({
    support: [],
    portfolio: [],
    enterprise: []
  });

  const toggleExpandAll = (optionId: string, totalFeatures: number) => {
    const allValues = Array.from({ length: totalFeatures }, (_, i) => `feature-${i}`);
    const currentExpanded = expandedAccordions[optionId];
    
    if (currentExpanded.length === totalFeatures) {
      setExpandedAccordions(prev => ({ ...prev, [optionId]: [] }));
    } else {
      setExpandedAccordions(prev => ({ ...prev, [optionId]: allValues }));
    }
  };

  const retainerOptions = [
    {
      id: 'support',
      title: 'Support Retainer',
      price: '$3,500',
      period: '/month',
      badge: '⭐',
      recommended: false,
      description: 'Ideal for essential support and lighter ongoing needs.',
      developmentHours: '4-6 hours',
      systemTags: ['Any 2 Systems'],
      features: [
        {
          category: 'Communication & Collaboration',
          icon: MessageSquare,
          items: ['Private Slack channel', 'Priority support', 'Monthly review call']
        },
        {
          category: 'Systems Covered',
          icon: Zap,
          items: [
            'Maintenance and updates for any two systems:',
            'C2C AI Bidding Tool (full automation + QC pipeline)',
            'C2C AI Voice Agents (call qualification, routing, CRM logging)',
            'GHL Integrations & CRM Enhancements',
            'CRM + Backend System',
            'Additional company or in-house project of your choice'
          ]
        },
        {
          category: 'Operational Support',
          icon: Target,
          items: [
            'Quarterly workflow or department audit',
            'Up to 2 SOPs or training documents per month',
            'Light CRM, dashboard, or automation improvements'
          ]
        },
        {
          category: 'Development Hours',
          icon: Wrench,
          items: ['4–6 hours of system enhancements']
        }
      ]
    },
    {
      id: 'portfolio',
      title: 'Portfolio Retainer',
      price: '$6,300',
      period: '/month',
      badge: '⭐🔥',
      recommended: true,
      developmentHours: '15-20 hours',
      systemTags: ['C2C AI Bidding', 'C2C Voice Agents', 'GHL + CRM', 'CRM Backend', '+1 More'],
      features: [
        {
          category: 'Communication & Leadership',
          icon: MessageSquare,
          items: [
            'Private Slack channel',
            'Weekly or bi-weekly strategy calls',
            'Priority turnaround on requests'
          ]
        },
        {
          category: 'Systems Covered (Parallel Progress)',
          icon: Zap,
          items: [
            'All Five Core Systems:',
            'C2C AI Bidding Tool (full automation + QC pipeline)',
            'C2C AI Voice Agents (call qualification, routing, CRM logging)',
            'GHL Integrations & CRM Enhancements',
            'CRM + Backend System',
            'One additional company or in-house project of your choice'
          ]
        },
        {
          category: 'System Maintenance & Enhancements',
          icon: Wrench,
          items: [
            'Ongoing improvements to all dashboards, automations, and backend systems',
            'Refinements to AI agents and communication flows',
            'CRM pipeline optimization',
            'Proactive monitoring and fast issue resolution'
          ]
        },
        {
          category: 'Operational & Process Optimization',
          icon: Target,
          items: [
            'Monthly workflow or departmental audit',
            'SOP creation, documentation, and training materials',
            'Process mapping and efficiency recommendations',
            'Workflow automation implementation and refinement'
          ]
        },
        {
          category: 'HR & Hiring Support',
          icon: Users,
          items: [
            'Access to our Upwork account for posting roles and sourcing candidates',
            'Pre-interview AI agent and candidate hopper',
            'Automated screening workflows',
            'Support with hiring pipelines and onboarding systems'
          ]
        },
        {
          category: 'Vendor & Partner Systems',
          icon: Shield,
          items: [
            'Vendor portal improvements',
            'Intake automation and routing logic',
            'Document and compliance tracking flows'
          ]
        },
        {
          category: 'Website & Online Systems',
          icon: Globe,
          items: [
            'Website redesign or modernization',
            'Website automation pathways (lead intake, routing, forms, tracking, AI-assisted flows)',
            'Integration between website, CRM, and internal operations'
          ]
        },
        {
          category: 'Software & Tool Evaluations',
          icon: Sparkles,
          items: [
            'Attendance on software vendor or demo calls with 48-hour notice',
            'Complete assessments with recommendations'
          ]
        },
        {
          category: 'Development Hours',
          icon: Wrench,
          items: [
            'Up to 15 development hours per month',
            'Includes new micro-tools, internal utilities, and improvements across all systems'
          ]
        }
      ]
    },
    {
      id: 'enterprise',
      title: 'Enterprise Retainer',
      price: '$9,900',
      period: '/month',
      badge: '⭐🚀',
      recommended: false,
      developmentHours: '35-40 hours',
      systemTags: ['All 5 Core Systems', '+5 Additional Projects'],
      features: [
        {
          category: 'Systems Covered (Parallel Progress)',
          icon: Zap,
          items: [
            'All Five Core Systems:',
            'C2C AI Bidding Tool (full automation + QC pipeline)',
            'C2C AI Voice Agents (call qualification, routing, CRM logging)',
            'GHL Integrations & CRM Enhancements',
            'CRM + Backend System',
            'Five additional companies or in-house projects of your choice'
          ]
        },
        {
          category: 'Premium Features',
          icon: Sparkles,
          items: [
            '30–40 development hours per month',
            'Multi-agent support and advanced automations',
            'Same-day or next-day turnaround',
            'Full CRM and backend oversight',
            'Multi-department workflow integration',
            'Dedicated priority execution lane'
          ]
        }
      ]
    }
  ];

  const exclusions = [
    'Full custom software development or custom-coded applications',
    'Full CRM or ERP rebuilds (beyond monthly enhancements)',
    'New branding packages outside of website redesign',
    'Paid advertising, social media, or marketing management',
    'Contractor or third-party software fees'
  ];

  return (
    <DashboardLayout>
      <div className="space-y-8">
        {/* Hero Section */}
        <div className="bg-gradient-to-r from-[#0A2240] to-[#0A2240]/90 rounded-lg p-12 text-white">
          <h1 className="text-4xl font-bold mb-8">Portfolio Retainer Model</h1>
          
          <div className="space-y-6 text-lg max-w-5xl">
            <p className="text-white/95 leading-relaxed">
              Your organization is scaling fast — and so is the volume of systems, automations, and AI-driven workflows required to support that growth. Instead of managing each build as a separate project with unpredictable timelines and invoices, our <span className="font-semibold text-white">Portfolio Retainer</span> gives you a dedicated, fractional development and AI strategy team that works across all of your companies, subsidiaries, and initiatives under one predictable monthly plan.
            </p>
            
            <p className="text-white/95 leading-relaxed">
              With a retainer, you choose how many active projects you want running at any given time — from CRM systems to automations, dashboards, AI agents, operational tools, and new business launches. We keep <span className="font-semibold text-white">up to five concurrent projects</span> in your hopper, completing them one by one and immediately cycling in the next priority, without any slowdown or renegotiation.
            </p>
            
            <div className="mt-8 mb-8">
              <h2 className="text-2xl font-bold mb-6 border-b border-white/20 pb-3">Each plan includes:</h2>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="flex items-start gap-3">
                  <div className="mt-1.5 h-2 w-2 rounded-full bg-[#FF6B1A] flex-shrink-0"></div>
                  <span className="text-white/95">Dedicated development hours</span>
                </div>
                <div className="flex items-start gap-3">
                  <div className="mt-1.5 h-2 w-2 rounded-full bg-[#FF6B1A] flex-shrink-0"></div>
                  <span className="text-white/95">AI architecture + solutions consulting</span>
                </div>
                <div className="flex items-start gap-3">
                  <div className="mt-1.5 h-2 w-2 rounded-full bg-[#FF6B1A] flex-shrink-0"></div>
                  <span className="text-white/95">Project management</span>
                </div>
                <div className="flex items-start gap-3">
                  <div className="mt-1.5 h-2 w-2 rounded-full bg-[#FF6B1A] flex-shrink-0"></div>
                  <span className="text-white/95">Admin + support</span>
                </div>
                <div className="flex items-start gap-3">
                  <div className="mt-1.5 h-2 w-2 rounded-full bg-[#FF6B1A] flex-shrink-0"></div>
                  <span className="text-white/95">Phone, email, and AI agent support</span>
                </div>
                <div className="flex items-start gap-3">
                  <div className="mt-1.5 h-2 w-2 rounded-full bg-[#FF6B1A] flex-shrink-0"></div>
                  <span className="text-white/95">Maintenance & improvements after launch</span>
                </div>
                <div className="flex items-start gap-3 md:col-span-2">
                  <div className="mt-1.5 h-2 w-2 rounded-full bg-[#FF6B1A] flex-shrink-0"></div>
                  <span className="text-white/95">Priority handling as your ecosystem expands</span>
                </div>
              </div>
            </div>
            
            <p className="text-white/95 leading-relaxed">
              This model gives you <span className="font-semibold text-white">long-term efficiency, predictable costs, faster iteration cycles</span>, and the ability to scale your tech ecosystem across multiple companies — all with a single, unified team.
            </p>
            
            <p className="text-white font-medium text-xl mt-8">
              Below are the current options. Select the plan that matches the pace you want to move at.
            </p>
          </div>
        </div>

        {/* Project Portfolio & Pipeline Section */}
        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12 mb-16">
          {/* Header */}
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[#0A2240] mb-4">
              Your Project Portfolio & Pipeline
            </h2>
            <p className="text-lg text-gray-600 max-w-4xl mx-auto">
              With our retainer model, you get dedicated development hours each month allocated across your active projects. As projects complete, we seamlessly transition to the next priority in your pipeline.
            </p>
          </div>

          {/* Capacity Indicators */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <Card className="border-2 border-gray-300 p-6">
              <div className="text-center">
                <h3 className="text-xl font-bold text-[#0A2240] mb-2">Support</h3>
                <div className="text-4xl font-bold text-[#FF6B1A] mb-2">2</div>
                <p className="text-sm text-gray-600">Active Systems</p>
              </div>
            </Card>
            <Card className="border-2 border-[#FF6B1A] p-6 shadow-lg">
              <div className="text-center">
                <h3 className="text-xl font-bold text-[#0A2240] mb-2">Portfolio</h3>
                <div className="text-4xl font-bold text-[#FF6B1A] mb-2">6</div>
                <p className="text-sm text-gray-600">Active Systems</p>
                <Badge className="bg-green-600 text-white mt-2">Recommended</Badge>
              </div>
            </Card>
            <Card className="border-2 border-gray-300 p-6">
              <div className="text-center">
                <h3 className="text-xl font-bold text-[#0A2240] mb-2">Enterprise</h3>
                <div className="text-4xl font-bold text-[#FF6B1A] mb-2">10</div>
                <p className="text-sm text-gray-600">Active Systems</p>
              </div>
            </Card>
          </div>

          {/* Active Projects */}
          <div className="mb-12">
            <div className="flex items-center gap-3 mb-6">
              <CheckCircle2 className="h-6 w-6 text-green-600" />
              <h3 className="text-2xl font-bold text-[#0A2240]">Active Priority Projects</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              <Card className="border-l-4 border-green-600 p-4 hover:shadow-md transition-shadow">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-[#0A2240]">C2C AI Bidding Tool</h4>
                    <Badge variant="outline" className="mt-2 text-xs">Active</Badge>
                  </div>
                </div>
              </Card>
              <Card className="border-l-4 border-green-600 p-4 hover:shadow-md transition-shadow">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-[#0A2240]">C2C AI Voice Agents</h4>
                    <Badge variant="outline" className="mt-2 text-xs">Active</Badge>
                  </div>
                </div>
              </Card>
              <Card className="border-l-4 border-green-600 p-4 hover:shadow-md transition-shadow">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-[#0A2240]">GHL Integrations & CRM</h4>
                    <Badge variant="outline" className="mt-2 text-xs">Active</Badge>
                  </div>
                </div>
              </Card>
              <Card className="border-l-4 border-green-600 p-4 hover:shadow-md transition-shadow">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-[#0A2240]">CRM + Backend System</h4>
                    <Badge variant="outline" className="mt-2 text-xs">Active</Badge>
                  </div>
                </div>
              </Card>
              <Card className="border-l-4 border-green-600 p-4 hover:shadow-md transition-shadow">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-[#0A2240]">Website & Digital Assets</h4>
                    <Badge variant="outline" className="mt-2 text-xs">Active</Badge>
                  </div>
                </div>
              </Card>
              <Card className="border-l-4 border-[#FF6B1A] p-4 hover:shadow-md transition-shadow bg-orange-50/30">
                <div className="flex items-start gap-3">
                  <Plus className="h-5 w-5 text-[#FF6B1A] mt-0.5 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-[#0A2240]">+1 Additional Project Slot</h4>
                    <Badge className="bg-[#FF6B1A] text-white mt-2 text-xs">Available</Badge>
                  </div>
                </div>
              </Card>
            </div>
          </div>

          {/* Project Backlog */}
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-6">
              <Clock className="h-6 w-6 text-blue-600" />
              <h3 className="text-2xl font-bold text-[#0A2240]">Project Backlog</h3>
              <Badge variant="outline" className="text-blue-600">Ready to Start</Badge>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              <Card className="border-l-4 border-blue-400 p-4 hover:shadow-md transition-shadow bg-blue-50/30">
                <div className="flex items-start gap-3">
                  <Clock className="h-5 w-5 text-blue-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-[#0A2240]">New AI Receptionist Agent Features</h4>
                    <Badge variant="outline" className="mt-2 text-xs text-blue-600 border-blue-600">In Pipeline</Badge>
                  </div>
                </div>
              </Card>
              <Card className="border-l-4 border-blue-400 p-4 hover:shadow-md transition-shadow bg-blue-50/30">
                <div className="flex items-start gap-3">
                  <Clock className="h-5 w-5 text-blue-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-[#0A2240]">Invoice Reconciliation System</h4>
                    <Badge variant="outline" className="mt-2 text-xs text-blue-600 border-blue-600">In Pipeline</Badge>
                  </div>
                </div>
              </Card>
              <Card className="border-l-4 border-blue-400 p-4 hover:shadow-md transition-shadow bg-blue-50/30">
                <div className="flex items-start gap-3">
                  <Clock className="h-5 w-5 text-blue-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-[#0A2240]">Subcontractor Network CRM</h4>
                    <Badge variant="outline" className="mt-2 text-xs text-blue-600 border-blue-600">In Pipeline</Badge>
                  </div>
                </div>
              </Card>
              <Card className="border-l-4 border-blue-400 p-4 hover:shadow-md transition-shadow bg-blue-50/30">
                <div className="flex items-start gap-3">
                  <Clock className="h-5 w-5 text-blue-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-[#0A2240]">Past Performance Library Builder</h4>
                    <Badge variant="outline" className="mt-2 text-xs text-blue-600 border-blue-600">In Pipeline</Badge>
                  </div>
                </div>
              </Card>
              <Card className="border-l-4 border-blue-400 p-4 hover:shadow-md transition-shadow bg-blue-50/30">
                <div className="flex items-start gap-3">
                  <Clock className="h-5 w-5 text-blue-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-[#0A2240]">Multi-State Licensing Tracker</h4>
                    <Badge variant="outline" className="mt-2 text-xs text-blue-600 border-blue-600">In Pipeline</Badge>
                  </div>
                </div>
              </Card>
              <Card className="border-l-4 border-blue-400 p-4 hover:shadow-md transition-shadow bg-blue-50/30">
                <div className="flex items-start gap-3">
                  <Clock className="h-5 w-5 text-blue-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-[#0A2240]">Additional Company-Specific Systems</h4>
                    <Badge variant="outline" className="mt-2 text-xs text-blue-600 border-blue-600">In Pipeline</Badge>
                  </div>
                </div>
              </Card>
              <Card className="border-l-4 border-blue-400 p-4 hover:shadow-md transition-shadow bg-blue-50/30">
                <div className="flex items-start gap-3">
                  <Clock className="h-5 w-5 text-blue-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-[#0A2240]">Other Workflow Improvements</h4>
                    <Badge variant="outline" className="mt-2 text-xs text-blue-600 border-blue-600">In Pipeline</Badge>
                  </div>
                </div>
              </Card>
            </div>
          </div>

          {/* CTA Message */}
          <div className="bg-gradient-to-r from-[#0A2240] to-[#0A2240]/90 rounded-xl p-6 text-center">
            <p className="text-white text-lg">
              <span className="font-semibold">As we complete active projects</span>, we'll work with you to prioritize which backlog items move into active development based on your business needs.
            </p>
          </div>
        </div>

        {/* Detailed Pricing Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {retainerOptions.map((option) => (
            <Card 
              key={option.id} 
              className={`relative ${option.recommended ? 'border-[#FF6B1A] border-2 shadow-lg' : ''}`}
            >
              {option.recommended && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                  <Badge className="bg-green-600 text-white px-4 py-1">
                    Recommended
                  </Badge>
                </div>
              )}
              
              <CardHeader>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-3xl">{option.badge}</span>
                  <Badge variant="outline">{option.id.toUpperCase()}</Badge>
                </div>
                <CardTitle className="text-2xl">{option.title}</CardTitle>
                <div className="flex items-baseline gap-1 mt-4">
                  <span className="text-4xl font-bold text-[#FF6B1A]">{option.price}</span>
                  <span className="text-muted-foreground">{option.period}</span>
                </div>
                <CardDescription className="mt-4">{option.description}</CardDescription>
              </CardHeader>

              <CardContent className="space-y-4">
                {/* Key Metrics Section */}
                <div className="bg-gradient-to-br from-muted/50 to-muted/30 border border-[#FF6B1A]/20 rounded-lg p-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-muted-foreground">Development Hours</span>
                    <Badge className="bg-[#FF6B1A] hover:bg-[#FF6B1A]/90 text-white px-4 py-2 text-base font-bold">
                      {option.developmentHours}
                    </Badge>
                  </div>
                  
                  <div className="space-y-2">
                    <span className="text-sm font-medium text-muted-foreground">Systems Covered:</span>
                    <div className="flex flex-wrap gap-1.5">
                      {option.systemTags.map((tag, tagIdx) => (
                        <Badge 
                          key={tagIdx} 
                          className="bg-[#0A2240] hover:bg-[#0A2240]/90 text-white text-xs px-2 py-1"
                        >
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Expand/Collapse Button */}
                <Button 
                  variant="outline" 
                  size="sm" 
                  onClick={() => toggleExpandAll(option.id, option.features.length)}
                  className="w-full"
                >
                  {expandedAccordions[option.id].length === option.features.length ? (
                    <>
                      <ChevronUp className="h-4 w-4 mr-2" />
                      Collapse All Details
                    </>
                  ) : (
                    <>
                      <ChevronDown className="h-4 w-4 mr-2" />
                      Expand All Details
                    </>
                  )}
                </Button>

                <Accordion 
                  type="multiple" 
                  value={expandedAccordions[option.id]}
                  onValueChange={(value) => setExpandedAccordions(prev => ({ ...prev, [option.id]: value }))}
                  className="space-y-2"
                >
                  {option.features.map((feature, idx) => (
                    <AccordionItem key={`feature-${idx}`} value={`feature-${idx}`}>
                      <AccordionTrigger className="hover:no-underline py-3">
                        <div className="flex items-center gap-3 text-left">
                          <feature.icon className="h-5 w-5 text-[#FF6B1A] flex-shrink-0" />
                          <span className="font-medium">{feature.category}</span>
                        </div>
                      </AccordionTrigger>
                      <AccordionContent>
                        <ul className="space-y-2 pl-8">
                          {feature.items.map((item, itemIdx) => (
                            <li key={itemIdx} className="flex items-start gap-2 text-sm">
                              <CheckCircle2 className="h-4 w-4 text-green-600 flex-shrink-0 mt-0.5" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>

                <Button className="w-full bg-[#FF6B1A] hover:bg-[#FF6B1A]/90 text-white">
                  Choose {option.title}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Comparison Table */}
        <div className="mb-16">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold mb-2">Compare Plans</h2>
            <p className="text-muted-foreground">Choose the right level of support for your organization</p>
          </div>
          
          <div className="w-full overflow-x-auto">
            <Table className="border">
              <TableHeader>
                <TableRow className="bg-[#0A2240] hover:bg-[#0A2240]">
                  <TableHead className="text-white font-bold">Features</TableHead>
                  <TableHead className="text-white font-bold text-center min-w-[180px]">
                    <div className="flex flex-col items-center gap-1">
                      <span>⭐ Support</span>
                      <span className="text-2xl font-bold">$3,500</span>
                      <span className="text-xs opacity-80">/month</span>
                    </div>
                  </TableHead>
                  <TableHead className="text-white font-bold text-center min-w-[180px] bg-[#FF6B1A]">
                    <div className="flex flex-col items-center gap-1">
                      <span>⭐🔥 Portfolio</span>
                      <Badge className="bg-emerald-500 text-white text-xs">RECOMMENDED</Badge>
                      <span className="text-2xl font-bold">$6,300</span>
                      <span className="text-xs opacity-80">/month</span>
                    </div>
                  </TableHead>
                  <TableHead className="text-white font-bold text-center min-w-[180px]">
                    <div className="flex flex-col items-center gap-1">
                      <span>⭐🚀 Enterprise</span>
                      <span className="text-2xl font-bold">$9,900</span>
                      <span className="text-xs opacity-80">/month</span>
                    </div>
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {/* Pricing & Payment */}
                <TableRow className="bg-muted/50">
                  <TableCell className="font-semibold">Payment Flexibility</TableCell>
                  <TableCell className="text-center">Monthly</TableCell>
                  <TableCell className="text-center bg-[#FF6B1A]/5">Weekly or Bi-weekly</TableCell>
                  <TableCell className="text-center">Weekly or Bi-weekly</TableCell>
                </TableRow>
                
                {/* Core Metrics */}
                <TableRow>
                  <TableCell className="font-semibold">Development Hours</TableCell>
                  <TableCell className="text-center">4-6 hrs/month</TableCell>
                  <TableCell className="text-center bg-[#FF6B1A]/5">15-20 hrs/month</TableCell>
                  <TableCell className="text-center">35-40 hrs/month</TableCell>
                </TableRow>
                <TableRow className="bg-muted/50">
                  <TableCell className="font-semibold">Systems Covered</TableCell>
                  <TableCell className="text-center">2 systems</TableCell>
                  <TableCell className="text-center bg-[#FF6B1A]/5">6 systems</TableCell>
                  <TableCell className="text-center">10 systems</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="font-semibold">Response Time</TableCell>
                  <TableCell className="text-center">Standard</TableCell>
                  <TableCell className="text-center bg-[#FF6B1A]/5">Priority</TableCell>
                  <TableCell className="text-center">Same/Next Day</TableCell>
                </TableRow>
                
                {/* Communication */}
                <TableRow className="bg-muted/50">
                  <TableCell className="font-semibold">Slack Channel</TableCell>
                  <TableCell className="text-center"><CheckCircle2 className="h-5 w-5 text-emerald-500 mx-auto" /></TableCell>
                  <TableCell className="text-center bg-[#FF6B1A]/5"><CheckCircle2 className="h-5 w-5 text-emerald-500 mx-auto" /></TableCell>
                  <TableCell className="text-center"><CheckCircle2 className="h-5 w-5 text-emerald-500 mx-auto" /></TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="font-semibold">Strategy Calls</TableCell>
                  <TableCell className="text-center">Monthly</TableCell>
                  <TableCell className="text-center bg-[#FF6B1A]/5">Weekly/Bi-weekly</TableCell>
                  <TableCell className="text-center">On-demand</TableCell>
                </TableRow>
                
                {/* Services */}
                <TableRow className="bg-muted/50">
                  <TableCell className="font-semibold">Workflow Audits</TableCell>
                  <TableCell className="text-center">Quarterly</TableCell>
                  <TableCell className="text-center bg-[#FF6B1A]/5">Monthly</TableCell>
                  <TableCell className="text-center">Multi-department</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="font-semibold">SOP Creation</TableCell>
                  <TableCell className="text-center">Up to 2/month</TableCell>
                  <TableCell className="text-center bg-[#FF6B1A]/5"><CheckCircle2 className="h-5 w-5 text-emerald-500 mx-auto" /></TableCell>
                  <TableCell className="text-center"><CheckCircle2 className="h-5 w-5 text-emerald-500 mx-auto" /></TableCell>
                </TableRow>
                <TableRow className="bg-muted/50">
                  <TableCell className="font-semibold">HR & Hiring Support</TableCell>
                  <TableCell className="text-center"><X className="h-5 w-5 text-red-500 mx-auto" /></TableCell>
                  <TableCell className="text-center bg-[#FF6B1A]/5"><CheckCircle2 className="h-5 w-5 text-emerald-500 mx-auto" /></TableCell>
                  <TableCell className="text-center"><CheckCircle2 className="h-5 w-5 text-emerald-500 mx-auto" /></TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="font-semibold">Vendor Portal Management</TableCell>
                  <TableCell className="text-center"><X className="h-5 w-5 text-red-500 mx-auto" /></TableCell>
                  <TableCell className="text-center bg-[#FF6B1A]/5"><CheckCircle2 className="h-5 w-5 text-emerald-500 mx-auto" /></TableCell>
                  <TableCell className="text-center"><CheckCircle2 className="h-5 w-5 text-emerald-500 mx-auto" /></TableCell>
                </TableRow>
                <TableRow className="bg-muted/50">
                  <TableCell className="font-semibold">Website Development</TableCell>
                  <TableCell className="text-center"><X className="h-5 w-5 text-red-500 mx-auto" /></TableCell>
                  <TableCell className="text-center bg-[#FF6B1A]/5"><CheckCircle2 className="h-5 w-5 text-emerald-500 mx-auto" /></TableCell>
                  <TableCell className="text-center"><CheckCircle2 className="h-5 w-5 text-emerald-500 mx-auto" /></TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="font-semibold">Software Evaluations</TableCell>
                  <TableCell className="text-center"><X className="h-5 w-5 text-red-500 mx-auto" /></TableCell>
                  <TableCell className="text-center bg-[#FF6B1A]/5"><CheckCircle2 className="h-5 w-5 text-emerald-500 mx-auto" /></TableCell>
                  <TableCell className="text-center"><CheckCircle2 className="h-5 w-5 text-emerald-500 mx-auto" /></TableCell>
                </TableRow>
                <TableRow className="bg-muted/50">
                  <TableCell className="font-semibold">CRM Optimization</TableCell>
                  <TableCell className="text-center">Light</TableCell>
                  <TableCell className="text-center bg-[#FF6B1A]/5">Advanced</TableCell>
                  <TableCell className="text-center">Full Oversight</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="font-semibold">Multi-Agent Support</TableCell>
                  <TableCell className="text-center"><X className="h-5 w-5 text-red-500 mx-auto" /></TableCell>
                  <TableCell className="text-center bg-[#FF6B1A]/5"><X className="h-5 w-5 text-red-500 mx-auto" /></TableCell>
                  <TableCell className="text-center"><CheckCircle2 className="h-5 w-5 text-emerald-500 mx-auto" /></TableCell>
                </TableRow>
                
                {/* Best For */}
                <TableRow className="bg-muted/50">
                  <TableCell className="font-semibold">Best For</TableCell>
                  <TableCell className="text-center text-sm">Essential support & light needs</TableCell>
                  <TableCell className="text-center text-sm bg-[#FF6B1A]/5">Multi-company operations & growth</TableCell>
                  <TableCell className="text-center text-sm">Complex multi-brand enterprises</TableCell>
                </TableRow>
                
                {/* CTA Row */}
                <TableRow>
                  <TableCell className="font-semibold">Choose Plan</TableCell>
                  <TableCell className="text-center py-4">
                    <Button className="bg-[#0A2240] hover:bg-[#0A2240]/90">Select Support</Button>
                  </TableCell>
                  <TableCell className="text-center py-4 bg-[#FF6B1A]/5">
                    <Button className="bg-[#FF6B1A] hover:bg-[#FF6B1A]/90">Select Portfolio</Button>
                  </TableCell>
                  <TableCell className="text-center py-4">
                    <Button className="bg-[#0A2240] hover:bg-[#0A2240]/90">Select Enterprise</Button>
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </div>
        </div>

        {/* Comprehensive Feature Comparison Matrix */}
        <div className="space-y-6">
          <div className="text-center space-y-2">
            <h2 className="text-3xl font-bold">Complete Feature Comparison</h2>
            <p className="text-muted-foreground">
              Side-by-side breakdown of every feature across all three retainer plans
            </p>
          </div>
          
          <Card>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-[#0A2240]">
                      <TableHead className="text-white font-bold w-1/2 sticky left-0 bg-[#0A2240] z-10">
                        Feature
                      </TableHead>
                      <TableHead className="text-white font-bold text-center min-w-[150px]">
                        <div>⭐ Support</div>
                        <div className="text-sm font-normal mt-1">$3,500/mo</div>
                      </TableHead>
                      <TableHead className="text-white font-bold text-center bg-[#FF6B1A] min-w-[150px]">
                        <div>⭐🔥 Portfolio</div>
                        <div className="text-sm font-normal mt-1">$6,300/mo</div>
                      </TableHead>
                      <TableHead className="text-white font-bold text-center min-w-[150px]">
                        <div>⭐🚀 Enterprise</div>
                        <div className="text-sm font-normal mt-1">$9,900/mo</div>
                      </TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {/* Development Hours Category */}
                    <TableRow className="bg-muted">
                      <TableCell colSpan={4} className="font-bold text-base py-3">
                        <div className="flex items-center gap-2">
                          <Wrench className="h-5 w-5 text-[#FF6B1A]" />
                          Development & Technical
                        </div>
                      </TableCell>
                    </TableRow>
                    <TableRow className="hover:bg-muted/50">
                      <TableCell className="font-medium py-3 sticky left-0 bg-white">Development hours per month</TableCell>
                      <TableCell className="text-center">
                        <Badge className="bg-[#0A2240] text-white">4-6 hours</Badge>
                      </TableCell>
                      <TableCell className="text-center bg-orange-50/50">
                        <Badge className="bg-[#FF6B1A] text-white">15-20 hours</Badge>
                      </TableCell>
                      <TableCell className="text-center">
                        <Badge className="bg-[#0A2240] text-white">35-40 hours</Badge>
                      </TableCell>
                    </TableRow>
                    <TableRow className="hover:bg-muted/50">
                      <TableCell className="font-medium py-3 sticky left-0 bg-white">System enhancements & updates</TableCell>
                      <TableCell className="text-center">
                        <CheckCircle2 className="h-5 w-5 text-green-600 mx-auto" />
                      </TableCell>
                      <TableCell className="text-center bg-orange-50/50">
                        <CheckCircle2 className="h-5 w-5 text-green-600 mx-auto" />
                      </TableCell>
                      <TableCell className="text-center">
                        <CheckCircle2 className="h-5 w-5 text-green-600 mx-auto" />
                      </TableCell>
                    </TableRow>
                    <TableRow className="hover:bg-muted/50">
                      <TableCell className="font-medium py-3 sticky left-0 bg-white">New micro-tools development</TableCell>
                      <TableCell className="text-center">
                        <X className="h-5 w-5 text-gray-400 mx-auto" />
                      </TableCell>
                      <TableCell className="text-center bg-orange-50/50">
                        <CheckCircle2 className="h-5 w-5 text-green-600 mx-auto" />
                      </TableCell>
                      <TableCell className="text-center">
                        <CheckCircle2 className="h-5 w-5 text-green-600 mx-auto" />
                      </TableCell>
                    </TableRow>
                    <TableRow className="hover:bg-muted/50">
                      <TableCell className="font-medium py-3 sticky left-0 bg-white">Dashboard improvements</TableCell>
                      <TableCell className="text-center">
                        <CheckCircle2 className="h-5 w-5 text-green-600 mx-auto" />
                      </TableCell>
                      <TableCell className="text-center bg-orange-50/50">
                        <CheckCircle2 className="h-5 w-5 text-green-600 mx-auto" />
                      </TableCell>
                      <TableCell className="text-center">
                        <CheckCircle2 className="h-5 w-5 text-green-600 mx-auto" />
                      </TableCell>
                    </TableRow>
                    <TableRow className="hover:bg-muted/50">
                      <TableCell className="font-medium py-3 sticky left-0 bg-white">Backend system oversight</TableCell>
                      <TableCell className="text-center">
                        <X className="h-5 w-5 text-gray-400 mx-auto" />
                      </TableCell>
                      <TableCell className="text-center bg-orange-50/50">
                        <CheckCircle2 className="h-5 w-5 text-green-600 mx-auto" />
                      </TableCell>
                      <TableCell className="text-center">
                        <CheckCircle2 className="h-5 w-5 text-green-600 mx-auto" />
                      </TableCell>
                    </TableRow>
                    <TableRow className="hover:bg-muted/50">
                      <TableCell className="font-medium py-3 sticky left-0 bg-white">Multi-agent AI support</TableCell>
                      <TableCell className="text-center">
                        <X className="h-5 w-5 text-gray-400 mx-auto" />
                      </TableCell>
                      <TableCell className="text-center bg-orange-50/50">
                        <X className="h-5 w-5 text-gray-400 mx-auto" />
                      </TableCell>
                      <TableCell className="text-center">
                        <CheckCircle2 className="h-5 w-5 text-green-600 mx-auto" />
                      </TableCell>
                    </TableRow>
                    <TableRow className="hover:bg-muted/50">
                      <TableCell className="font-medium py-3 sticky left-0 bg-white">Advanced automations</TableCell>
                      <TableCell className="text-center">
                        <X className="h-5 w-5 text-gray-400 mx-auto" />
                      </TableCell>
                      <TableCell className="text-center bg-orange-50/50">
                        <CheckCircle2 className="h-5 w-5 text-green-600 mx-auto" />
                      </TableCell>
                      <TableCell className="text-center">
                        <CheckCircle2 className="h-5 w-5 text-green-600 mx-auto" />
                      </TableCell>
                    </TableRow>

                    {/* Communication & Collaboration Category */}
                    <TableRow className="bg-muted">
                      <TableCell colSpan={4} className="font-bold text-base py-3">
                        <div className="flex items-center gap-2">
                          <MessageSquare className="h-5 w-5 text-[#FF6B1A]" />
                          Communication & Collaboration
                        </div>
                      </TableCell>
                    </TableRow>
                    <TableRow className="hover:bg-muted/50">
                      <TableCell className="font-medium py-3 sticky left-0 bg-white">Private Slack channel access</TableCell>
                      <TableCell className="text-center">
                        <CheckCircle2 className="h-5 w-5 text-green-600 mx-auto" />
                      </TableCell>
                      <TableCell className="text-center bg-orange-50/50">
                        <CheckCircle2 className="h-5 w-5 text-green-600 mx-auto" />
                      </TableCell>
                      <TableCell className="text-center">
                        <CheckCircle2 className="h-5 w-5 text-green-600 mx-auto" />
                      </TableCell>
                    </TableRow>
                    <TableRow className="hover:bg-muted/50">
                      <TableCell className="font-medium py-3 sticky left-0 bg-white">Monthly review calls</TableCell>
                      <TableCell className="text-center">
                        <CheckCircle2 className="h-5 w-5 text-green-600 mx-auto" />
                      </TableCell>
                      <TableCell className="text-center bg-orange-50/50">
                        <X className="h-5 w-5 text-gray-400 mx-auto" />
                      </TableCell>
                      <TableCell className="text-center">
                        <X className="h-5 w-5 text-gray-400 mx-auto" />
                      </TableCell>
                    </TableRow>
                    <TableRow className="hover:bg-muted/50">
                      <TableCell className="font-medium py-3 sticky left-0 bg-white">Weekly strategy calls</TableCell>
                      <TableCell className="text-center">
                        <X className="h-5 w-5 text-gray-400 mx-auto" />
                      </TableCell>
                      <TableCell className="text-center bg-orange-50/50">
                        <CheckCircle2 className="h-5 w-5 text-green-600 mx-auto" />
                      </TableCell>
                      <TableCell className="text-center">
                        <CheckCircle2 className="h-5 w-5 text-green-600 mx-auto" />
                      </TableCell>
                    </TableRow>
                    <TableRow className="hover:bg-muted/50">
                      <TableCell className="font-medium py-3 sticky left-0 bg-white">Bi-weekly strategy calls</TableCell>
                      <TableCell className="text-center">
                        <X className="h-5 w-5 text-gray-400 mx-auto" />
                      </TableCell>
                      <TableCell className="text-center bg-orange-50/50">
                        <CheckCircle2 className="h-5 w-5 text-green-600 mx-auto" />
                      </TableCell>
                      <TableCell className="text-center">
                        <CheckCircle2 className="h-5 w-5 text-green-600 mx-auto" />
                      </TableCell>
                    </TableRow>
                    <TableRow className="hover:bg-muted/50">
                      <TableCell className="font-medium py-3 sticky left-0 bg-white">Priority support</TableCell>
                      <TableCell className="text-center">
                        <CheckCircle2 className="h-5 w-5 text-green-600 mx-auto" />
                      </TableCell>
                      <TableCell className="text-center bg-orange-50/50">
                        <CheckCircle2 className="h-5 w-5 text-green-600 mx-auto" />
                      </TableCell>
                      <TableCell className="text-center">
                        <CheckCircle2 className="h-5 w-5 text-green-600 mx-auto" />
                      </TableCell>
                    </TableRow>
                    <TableRow className="hover:bg-muted/50">
                      <TableCell className="font-medium py-3 sticky left-0 bg-white">Priority turnaround on requests</TableCell>
                      <TableCell className="text-center">
                        <X className="h-5 w-5 text-gray-400 mx-auto" />
                      </TableCell>
                      <TableCell className="text-center bg-orange-50/50">
                        <CheckCircle2 className="h-5 w-5 text-green-600 mx-auto" />
                      </TableCell>
                      <TableCell className="text-center">
                        <CheckCircle2 className="h-5 w-5 text-green-600 mx-auto" />
                      </TableCell>
                    </TableRow>
                    <TableRow className="hover:bg-muted/50">
                      <TableCell className="font-medium py-3 sticky left-0 bg-white">Same-day/next-day turnaround</TableCell>
                      <TableCell className="text-center">
                        <X className="h-5 w-5 text-gray-400 mx-auto" />
                      </TableCell>
                      <TableCell className="text-center bg-orange-50/50">
                        <X className="h-5 w-5 text-gray-400 mx-auto" />
                      </TableCell>
                      <TableCell className="text-center">
                        <CheckCircle2 className="h-5 w-5 text-green-600 mx-auto" />
                      </TableCell>
                    </TableRow>

                    {/* Systems & Coverage Category */}
                    <TableRow className="bg-muted">
                      <TableCell colSpan={4} className="font-bold text-base py-3">
                        <div className="flex items-center gap-2">
                          <Zap className="h-5 w-5 text-[#FF6B1A]" />
                          Systems & Coverage
                        </div>
                      </TableCell>
                    </TableRow>
                    <TableRow className="hover:bg-muted/50">
                      <TableCell className="font-medium py-3 sticky left-0 bg-white">Number of systems covered</TableCell>
                      <TableCell className="text-center">
                        <Badge variant="outline">2 Systems</Badge>
                      </TableCell>
                      <TableCell className="text-center bg-orange-50/50">
                        <Badge className="bg-[#FF6B1A] text-white">6 Systems</Badge>
                      </TableCell>
                      <TableCell className="text-center">
                        <Badge variant="outline">10 Systems</Badge>
                      </TableCell>
                    </TableRow>
                    <TableRow className="hover:bg-muted/50">
                      <TableCell className="font-medium py-3 sticky left-0 bg-white">C2C AI Bidding Tool included</TableCell>
                      <TableCell className="text-center">
                        <span className="text-sm text-muted-foreground">Optional</span>
                      </TableCell>
                      <TableCell className="text-center bg-orange-50/50">
                        <CheckCircle2 className="h-5 w-5 text-green-600 mx-auto" />
                      </TableCell>
                      <TableCell className="text-center">
                        <CheckCircle2 className="h-5 w-5 text-green-600 mx-auto" />
                      </TableCell>
                    </TableRow>
                    <TableRow className="hover:bg-muted/50">
                      <TableCell className="font-medium py-3 sticky left-0 bg-white">C2C AI Voice Agent included</TableCell>
                      <TableCell className="text-center">
                        <span className="text-sm text-muted-foreground">Optional</span>
                      </TableCell>
                      <TableCell className="text-center bg-orange-50/50">
                        <CheckCircle2 className="h-5 w-5 text-green-600 mx-auto" />
                      </TableCell>
                      <TableCell className="text-center">
                        <CheckCircle2 className="h-5 w-5 text-green-600 mx-auto" />
                      </TableCell>
                    </TableRow>
                    <TableRow className="hover:bg-muted/50">
                      <TableCell className="font-medium py-3 sticky left-0 bg-white">GHL Integrations & CRM Enhancements included</TableCell>
                      <TableCell className="text-center">
                        <span className="text-sm text-muted-foreground">Optional</span>
                      </TableCell>
                      <TableCell className="text-center bg-orange-50/50">
                        <CheckCircle2 className="h-5 w-5 text-green-600 mx-auto" />
                      </TableCell>
                      <TableCell className="text-center">
                        <CheckCircle2 className="h-5 w-5 text-green-600 mx-auto" />
                      </TableCell>
                    </TableRow>
                    <TableRow className="hover:bg-muted/50">
                      <TableCell className="font-medium py-3 sticky left-0 bg-white">CRM + Backend System included</TableCell>
                      <TableCell className="text-center">
                        <span className="text-sm text-muted-foreground">Optional</span>
                      </TableCell>
                      <TableCell className="text-center bg-orange-50/50">
                        <CheckCircle2 className="h-5 w-5 text-green-600 mx-auto" />
                      </TableCell>
                      <TableCell className="text-center">
                        <CheckCircle2 className="h-5 w-5 text-green-600 mx-auto" />
                      </TableCell>
                    </TableRow>
                    <TableRow className="hover:bg-muted/50">
                      <TableCell className="font-medium py-3 sticky left-0 bg-white">Additional project slots</TableCell>
                      <TableCell className="text-center">
                        <X className="h-5 w-5 text-gray-400 mx-auto" />
                      </TableCell>
                      <TableCell className="text-center bg-orange-50/50">
                        <Badge className="bg-[#FF6B1A] text-white">+1 More</Badge>
                      </TableCell>
                      <TableCell className="text-center">
                        <Badge className="bg-[#0A2240] text-white">+5 Additional</Badge>
                      </TableCell>
                    </TableRow>
                    <TableRow className="hover:bg-muted/50">
                      <TableCell className="font-medium py-3 sticky left-0 bg-white">Parallel progress on all systems</TableCell>
                      <TableCell className="text-center">
                        <X className="h-5 w-5 text-gray-400 mx-auto" />
                      </TableCell>
                      <TableCell className="text-center bg-orange-50/50">
                        <CheckCircle2 className="h-5 w-5 text-green-600 mx-auto" />
                      </TableCell>
                      <TableCell className="text-center">
                        <CheckCircle2 className="h-5 w-5 text-green-600 mx-auto" />
                      </TableCell>
                    </TableRow>
                    <TableRow className="hover:bg-muted/50">
                      <TableCell className="font-medium py-3 sticky left-0 bg-white">Dedicated priority execution lane</TableCell>
                      <TableCell className="text-center">
                        <X className="h-5 w-5 text-gray-400 mx-auto" />
                      </TableCell>
                      <TableCell className="text-center bg-orange-50/50">
                        <X className="h-5 w-5 text-gray-400 mx-auto" />
                      </TableCell>
                      <TableCell className="text-center">
                        <CheckCircle2 className="h-5 w-5 text-green-600 mx-auto" />
                      </TableCell>
                    </TableRow>

                    {/* Operational Support Category */}
                    <TableRow className="bg-muted">
                      <TableCell colSpan={4} className="font-bold text-base py-3">
                        <div className="flex items-center gap-2">
                          <Target className="h-5 w-5 text-[#FF6B1A]" />
                          Operational Support
                        </div>
                      </TableCell>
                    </TableRow>
                    <TableRow className="hover:bg-muted/50">
                      <TableCell className="font-medium py-3 sticky left-0 bg-white">Workflow/department audits</TableCell>
                      <TableCell className="text-center">
                        <span className="text-sm">Quarterly</span>
                      </TableCell>
                      <TableCell className="text-center bg-orange-50/50">
                        <span className="text-sm font-semibold">Monthly</span>
                      </TableCell>
                      <TableCell className="text-center">
                        <span className="text-sm font-semibold">Monthly</span>
                      </TableCell>
                    </TableRow>
                    <TableRow className="hover:bg-muted/50">
                      <TableCell className="font-medium py-3 sticky left-0 bg-white">SOP creation</TableCell>
                      <TableCell className="text-center">
                        <span className="text-sm">2/month</span>
                      </TableCell>
                      <TableCell className="text-center bg-orange-50/50">
                        <span className="text-sm font-semibold">Unlimited</span>
                      </TableCell>
                      <TableCell className="text-center">
                        <span className="text-sm font-semibold">Unlimited</span>
                      </TableCell>
                    </TableRow>
                    <TableRow className="hover:bg-muted/50">
                      <TableCell className="font-medium py-3 sticky left-0 bg-white">Training documentation</TableCell>
                      <TableCell className="text-center">
                        <CheckCircle2 className="h-5 w-5 text-green-600 mx-auto" />
                      </TableCell>
                      <TableCell className="text-center bg-orange-50/50">
                        <CheckCircle2 className="h-5 w-5 text-green-600 mx-auto" />
                      </TableCell>
                      <TableCell className="text-center">
                        <CheckCircle2 className="h-5 w-5 text-green-600 mx-auto" />
                      </TableCell>
                    </TableRow>
                    <TableRow className="hover:bg-muted/50">
                      <TableCell className="font-medium py-3 sticky left-0 bg-white">Process mapping</TableCell>
                      <TableCell className="text-center">
                        <X className="h-5 w-5 text-gray-400 mx-auto" />
                      </TableCell>
                      <TableCell className="text-center bg-orange-50/50">
                        <CheckCircle2 className="h-5 w-5 text-green-600 mx-auto" />
                      </TableCell>
                      <TableCell className="text-center">
                        <CheckCircle2 className="h-5 w-5 text-green-600 mx-auto" />
                      </TableCell>
                    </TableRow>
                    <TableRow className="hover:bg-muted/50">
                      <TableCell className="font-medium py-3 sticky left-0 bg-white">Efficiency recommendations</TableCell>
                      <TableCell className="text-center">
                        <CheckCircle2 className="h-5 w-5 text-green-600 mx-auto" />
                      </TableCell>
                      <TableCell className="text-center bg-orange-50/50">
                        <CheckCircle2 className="h-5 w-5 text-green-600 mx-auto" />
                      </TableCell>
                      <TableCell className="text-center">
                        <CheckCircle2 className="h-5 w-5 text-green-600 mx-auto" />
                      </TableCell>
                    </TableRow>
                    <TableRow className="hover:bg-muted/50">
                      <TableCell className="font-medium py-3 sticky left-0 bg-white">Workflow automation implementation</TableCell>
                      <TableCell className="text-center">
                        <X className="h-5 w-5 text-gray-400 mx-auto" />
                      </TableCell>
                      <TableCell className="text-center bg-orange-50/50">
                        <CheckCircle2 className="h-5 w-5 text-green-600 mx-auto" />
                      </TableCell>
                      <TableCell className="text-center">
                        <CheckCircle2 className="h-5 w-5 text-green-600 mx-auto" />
                      </TableCell>
                    </TableRow>
                    <TableRow className="hover:bg-muted/50">
                      <TableCell className="font-medium py-3 sticky left-0 bg-white">CRM pipeline optimization</TableCell>
                      <TableCell className="text-center">
                        <span className="text-sm">Light</span>
                      </TableCell>
                      <TableCell className="text-center bg-orange-50/50">
                        <span className="text-sm font-semibold">Advanced</span>
                      </TableCell>
                      <TableCell className="text-center">
                        <span className="text-sm font-semibold">Full Oversight</span>
                      </TableCell>
                    </TableRow>
                    <TableRow className="hover:bg-muted/50">
                      <TableCell className="font-medium py-3 sticky left-0 bg-white">Multi-department workflow integration</TableCell>
                      <TableCell className="text-center">
                        <X className="h-5 w-5 text-gray-400 mx-auto" />
                      </TableCell>
                      <TableCell className="text-center bg-orange-50/50">
                        <X className="h-5 w-5 text-gray-400 mx-auto" />
                      </TableCell>
                      <TableCell className="text-center">
                        <CheckCircle2 className="h-5 w-5 text-green-600 mx-auto" />
                      </TableCell>
                    </TableRow>

                    {/* HR & Hiring Category */}
                    <TableRow className="bg-muted">
                      <TableCell colSpan={4} className="font-bold text-base py-3">
                        <div className="flex items-center gap-2">
                          <Users className="h-5 w-5 text-[#FF6B1A]" />
                          HR & Hiring
                        </div>
                      </TableCell>
                    </TableRow>
                    <TableRow className="hover:bg-muted/50">
                      <TableCell className="font-medium py-3 sticky left-0 bg-white">Upwork account access</TableCell>
                      <TableCell className="text-center">
                        <X className="h-5 w-5 text-gray-400 mx-auto" />
                      </TableCell>
                      <TableCell className="text-center bg-orange-50/50">
                        <CheckCircle2 className="h-5 w-5 text-green-600 mx-auto" />
                      </TableCell>
                      <TableCell className="text-center">
                        <CheckCircle2 className="h-5 w-5 text-green-600 mx-auto" />
                      </TableCell>
                    </TableRow>
                    <TableRow className="hover:bg-muted/50">
                      <TableCell className="font-medium py-3 sticky left-0 bg-white">Pre-interview AI agent</TableCell>
                      <TableCell className="text-center">
                        <X className="h-5 w-5 text-gray-400 mx-auto" />
                      </TableCell>
                      <TableCell className="text-center bg-orange-50/50">
                        <CheckCircle2 className="h-5 w-5 text-green-600 mx-auto" />
                      </TableCell>
                      <TableCell className="text-center">
                        <CheckCircle2 className="h-5 w-5 text-green-600 mx-auto" />
                      </TableCell>
                    </TableRow>
                    <TableRow className="hover:bg-muted/50">
                      <TableCell className="font-medium py-3 sticky left-0 bg-white">Candidate hopper system</TableCell>
                      <TableCell className="text-center">
                        <X className="h-5 w-5 text-gray-400 mx-auto" />
                      </TableCell>
                      <TableCell className="text-center bg-orange-50/50">
                        <CheckCircle2 className="h-5 w-5 text-green-600 mx-auto" />
                      </TableCell>
                      <TableCell className="text-center">
                        <CheckCircle2 className="h-5 w-5 text-green-600 mx-auto" />
                      </TableCell>
                    </TableRow>
                    <TableRow className="hover:bg-muted/50">
                      <TableCell className="font-medium py-3 sticky left-0 bg-white">Automated screening workflows</TableCell>
                      <TableCell className="text-center">
                        <X className="h-5 w-5 text-gray-400 mx-auto" />
                      </TableCell>
                      <TableCell className="text-center bg-orange-50/50">
                        <CheckCircle2 className="h-5 w-5 text-green-600 mx-auto" />
                      </TableCell>
                      <TableCell className="text-center">
                        <CheckCircle2 className="h-5 w-5 text-green-600 mx-auto" />
                      </TableCell>
                    </TableRow>
                    <TableRow className="hover:bg-muted/50">
                      <TableCell className="font-medium py-3 sticky left-0 bg-white">Hiring pipeline support</TableCell>
                      <TableCell className="text-center">
                        <X className="h-5 w-5 text-gray-400 mx-auto" />
                      </TableCell>
                      <TableCell className="text-center bg-orange-50/50">
                        <CheckCircle2 className="h-5 w-5 text-green-600 mx-auto" />
                      </TableCell>
                      <TableCell className="text-center">
                        <CheckCircle2 className="h-5 w-5 text-green-600 mx-auto" />
                      </TableCell>
                    </TableRow>
                    <TableRow className="hover:bg-muted/50">
                      <TableCell className="font-medium py-3 sticky left-0 bg-white">Onboarding systems</TableCell>
                      <TableCell className="text-center">
                        <X className="h-5 w-5 text-gray-400 mx-auto" />
                      </TableCell>
                      <TableCell className="text-center bg-orange-50/50">
                        <X className="h-5 w-5 text-gray-400 mx-auto" />
                      </TableCell>
                      <TableCell className="text-center">
                        <CheckCircle2 className="h-5 w-5 text-green-600 mx-auto" />
                      </TableCell>
                    </TableRow>

                    {/* Vendor & Partner Management Category */}
                    <TableRow className="bg-muted">
                      <TableCell colSpan={4} className="font-bold text-base py-3">
                        <div className="flex items-center gap-2">
                          <Shield className="h-5 w-5 text-[#FF6B1A]" />
                          Vendor & Partner Management
                        </div>
                      </TableCell>
                    </TableRow>
                    <TableRow className="hover:bg-muted/50">
                      <TableCell className="font-medium py-3 sticky left-0 bg-white">Vendor portal improvements</TableCell>
                      <TableCell className="text-center">
                        <X className="h-5 w-5 text-gray-400 mx-auto" />
                      </TableCell>
                      <TableCell className="text-center bg-orange-50/50">
                        <CheckCircle2 className="h-5 w-5 text-green-600 mx-auto" />
                      </TableCell>
                      <TableCell className="text-center">
                        <CheckCircle2 className="h-5 w-5 text-green-600 mx-auto" />
                      </TableCell>
                    </TableRow>
                    <TableRow className="hover:bg-muted/50">
                      <TableCell className="font-medium py-3 sticky left-0 bg-white">Intake automation & routing</TableCell>
                      <TableCell className="text-center">
                        <X className="h-5 w-5 text-gray-400 mx-auto" />
                      </TableCell>
                      <TableCell className="text-center bg-orange-50/50">
                        <CheckCircle2 className="h-5 w-5 text-green-600 mx-auto" />
                      </TableCell>
                      <TableCell className="text-center">
                        <CheckCircle2 className="h-5 w-5 text-green-600 mx-auto" />
                      </TableCell>
                    </TableRow>
                    <TableRow className="hover:bg-muted/50">
                      <TableCell className="font-medium py-3 sticky left-0 bg-white">Document tracking</TableCell>
                      <TableCell className="text-center">
                        <X className="h-5 w-5 text-gray-400 mx-auto" />
                      </TableCell>
                      <TableCell className="text-center bg-orange-50/50">
                        <CheckCircle2 className="h-5 w-5 text-green-600 mx-auto" />
                      </TableCell>
                      <TableCell className="text-center">
                        <CheckCircle2 className="h-5 w-5 text-green-600 mx-auto" />
                      </TableCell>
                    </TableRow>
                    <TableRow className="hover:bg-muted/50">
                      <TableCell className="font-medium py-3 sticky left-0 bg-white">Compliance tracking flows</TableCell>
                      <TableCell className="text-center">
                        <X className="h-5 w-5 text-gray-400 mx-auto" />
                      </TableCell>
                      <TableCell className="text-center bg-orange-50/50">
                        <X className="h-5 w-5 text-gray-400 mx-auto" />
                      </TableCell>
                      <TableCell className="text-center">
                        <CheckCircle2 className="h-5 w-5 text-green-600 mx-auto" />
                      </TableCell>
                    </TableRow>

                    {/* Website & Digital Category */}
                    <TableRow className="bg-muted">
                      <TableCell colSpan={4} className="font-bold text-base py-3">
                        <div className="flex items-center gap-2">
                          <Globe className="h-5 w-5 text-[#FF6B1A]" />
                          Website & Digital
                        </div>
                      </TableCell>
                    </TableRow>
                    <TableRow className="hover:bg-muted/50">
                      <TableCell className="font-medium py-3 sticky left-0 bg-white">Website redesign/modernization</TableCell>
                      <TableCell className="text-center">
                        <X className="h-5 w-5 text-gray-400 mx-auto" />
                      </TableCell>
                      <TableCell className="text-center bg-orange-50/50">
                        <CheckCircle2 className="h-5 w-5 text-green-600 mx-auto" />
                      </TableCell>
                      <TableCell className="text-center">
                        <CheckCircle2 className="h-5 w-5 text-green-600 mx-auto" />
                      </TableCell>
                    </TableRow>
                    <TableRow className="hover:bg-muted/50">
                      <TableCell className="font-medium py-3 sticky left-0 bg-white">Website automation pathways</TableCell>
                      <TableCell className="text-center">
                        <X className="h-5 w-5 text-gray-400 mx-auto" />
                      </TableCell>
                      <TableCell className="text-center bg-orange-50/50">
                        <CheckCircle2 className="h-5 w-5 text-green-600 mx-auto" />
                      </TableCell>
                      <TableCell className="text-center">
                        <CheckCircle2 className="h-5 w-5 text-green-600 mx-auto" />
                      </TableCell>
                    </TableRow>
                    <TableRow className="hover:bg-muted/50">
                      <TableCell className="font-medium py-3 sticky left-0 bg-white">Lead intake automation</TableCell>
                      <TableCell className="text-center">
                        <X className="h-5 w-5 text-gray-400 mx-auto" />
                      </TableCell>
                      <TableCell className="text-center bg-orange-50/50">
                        <CheckCircle2 className="h-5 w-5 text-green-600 mx-auto" />
                      </TableCell>
                      <TableCell className="text-center">
                        <CheckCircle2 className="h-5 w-5 text-green-600 mx-auto" />
                      </TableCell>
                    </TableRow>
                    <TableRow className="hover:bg-muted/50">
                      <TableCell className="font-medium py-3 sticky left-0 bg-white">Form routing & tracking</TableCell>
                      <TableCell className="text-center">
                        <X className="h-5 w-5 text-gray-400 mx-auto" />
                      </TableCell>
                      <TableCell className="text-center bg-orange-50/50">
                        <CheckCircle2 className="h-5 w-5 text-green-600 mx-auto" />
                      </TableCell>
                      <TableCell className="text-center">
                        <CheckCircle2 className="h-5 w-5 text-green-600 mx-auto" />
                      </TableCell>
                    </TableRow>
                    <TableRow className="hover:bg-muted/50">
                      <TableCell className="font-medium py-3 sticky left-0 bg-white">AI-assisted flows</TableCell>
                      <TableCell className="text-center">
                        <X className="h-5 w-5 text-gray-400 mx-auto" />
                      </TableCell>
                      <TableCell className="text-center bg-orange-50/50">
                        <CheckCircle2 className="h-5 w-5 text-green-600 mx-auto" />
                      </TableCell>
                      <TableCell className="text-center">
                        <CheckCircle2 className="h-5 w-5 text-green-600 mx-auto" />
                      </TableCell>
                    </TableRow>
                    <TableRow className="hover:bg-muted/50">
                      <TableCell className="font-medium py-3 sticky left-0 bg-white">Website-CRM integration</TableCell>
                      <TableCell className="text-center">
                        <X className="h-5 w-5 text-gray-400 mx-auto" />
                      </TableCell>
                      <TableCell className="text-center bg-orange-50/50">
                        <X className="h-5 w-5 text-gray-400 mx-auto" />
                      </TableCell>
                      <TableCell className="text-center">
                        <CheckCircle2 className="h-5 w-5 text-green-600 mx-auto" />
                      </TableCell>
                    </TableRow>

                    {/* Software & Tools Category */}
                    <TableRow className="bg-muted">
                      <TableCell colSpan={4} className="font-bold text-base py-3">
                        <div className="flex items-center gap-2">
                          <Sparkles className="h-5 w-5 text-[#FF6B1A]" />
                          Software & Tools
                        </div>
                      </TableCell>
                    </TableRow>
                    <TableRow className="hover:bg-muted/50">
                      <TableCell className="font-medium py-3 sticky left-0 bg-white">Software vendor call attendance</TableCell>
                      <TableCell className="text-center">
                        <X className="h-5 w-5 text-gray-400 mx-auto" />
                      </TableCell>
                      <TableCell className="text-center bg-orange-50/50">
                        <CheckCircle2 className="h-5 w-5 text-green-600 mx-auto" />
                      </TableCell>
                      <TableCell className="text-center">
                        <CheckCircle2 className="h-5 w-5 text-green-600 mx-auto" />
                      </TableCell>
                    </TableRow>
                    <TableRow className="hover:bg-muted/50">
                      <TableCell className="font-medium py-3 sticky left-0 bg-white">Demo call participation</TableCell>
                      <TableCell className="text-center">
                        <X className="h-5 w-5 text-gray-400 mx-auto" />
                      </TableCell>
                      <TableCell className="text-center bg-orange-50/50">
                        <CheckCircle2 className="h-5 w-5 text-green-600 mx-auto" />
                      </TableCell>
                      <TableCell className="text-center">
                        <CheckCircle2 className="h-5 w-5 text-green-600 mx-auto" />
                      </TableCell>
                    </TableRow>
                    <TableRow className="hover:bg-muted/50">
                      <TableCell className="font-medium py-3 sticky left-0 bg-white">Complete assessments</TableCell>
                      <TableCell className="text-center">
                        <X className="h-5 w-5 text-gray-400 mx-auto" />
                      </TableCell>
                      <TableCell className="text-center bg-orange-50/50">
                        <CheckCircle2 className="h-5 w-5 text-green-600 mx-auto" />
                      </TableCell>
                      <TableCell className="text-center">
                        <CheckCircle2 className="h-5 w-5 text-green-600 mx-auto" />
                      </TableCell>
                    </TableRow>
                    <TableRow className="hover:bg-muted/50">
                      <TableCell className="font-medium py-3 sticky left-0 bg-white">Recommendations & reports</TableCell>
                      <TableCell className="text-center">
                        <X className="h-5 w-5 text-gray-400 mx-auto" />
                      </TableCell>
                      <TableCell className="text-center bg-orange-50/50">
                        <CheckCircle2 className="h-5 w-5 text-green-600 mx-auto" />
                      </TableCell>
                      <TableCell className="text-center">
                        <CheckCircle2 className="h-5 w-5 text-green-600 mx-auto" />
                      </TableCell>
                    </TableRow>

                    {/* Additional Services Category */}
                    <TableRow className="bg-muted">
                      <TableCell colSpan={4} className="font-bold text-base py-3">
                        <div className="flex items-center gap-2">
                          <TrendingUp className="h-5 w-5 text-[#FF6B1A]" />
                          Additional Services
                        </div>
                      </TableCell>
                    </TableRow>
                    <TableRow className="hover:bg-muted/50">
                      <TableCell className="font-medium py-3 sticky left-0 bg-white">Proactive monitoring</TableCell>
                      <TableCell className="text-center">
                        <CheckCircle2 className="h-5 w-5 text-green-600 mx-auto" />
                      </TableCell>
                      <TableCell className="text-center bg-orange-50/50">
                        <CheckCircle2 className="h-5 w-5 text-green-600 mx-auto" />
                      </TableCell>
                      <TableCell className="text-center">
                        <CheckCircle2 className="h-5 w-5 text-green-600 mx-auto" />
                      </TableCell>
                    </TableRow>
                    <TableRow className="hover:bg-muted/50">
                      <TableCell className="font-medium py-3 sticky left-0 bg-white">Fast issue resolution</TableCell>
                      <TableCell className="text-center">
                        <CheckCircle2 className="h-5 w-5 text-green-600 mx-auto" />
                      </TableCell>
                      <TableCell className="text-center bg-orange-50/50">
                        <CheckCircle2 className="h-5 w-5 text-green-600 mx-auto" />
                      </TableCell>
                      <TableCell className="text-center">
                        <CheckCircle2 className="h-5 w-5 text-green-600 mx-auto" />
                      </TableCell>
                    </TableRow>
                    <TableRow className="hover:bg-muted/50">
                      <TableCell className="font-medium py-3 sticky left-0 bg-white">Dashboard automation improvements</TableCell>
                      <TableCell className="text-center">
                        <CheckCircle2 className="h-5 w-5 text-green-600 mx-auto" />
                      </TableCell>
                      <TableCell className="text-center bg-orange-50/50">
                        <CheckCircle2 className="h-5 w-5 text-green-600 mx-auto" />
                      </TableCell>
                      <TableCell className="text-center">
                        <CheckCircle2 className="h-5 w-5 text-green-600 mx-auto" />
                      </TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Exclusions */}
        <Alert className="border-orange-200 bg-orange-50">
          <X className="h-4 w-4 text-orange-600" />
          <AlertDescription>
            <h3 className="font-semibold mb-3 text-orange-900">Exclusions (Applies to All Plans)</h3>
            <p className="text-sm text-orange-800 mb-2">The retainer does not include:</p>
            <ul className="space-y-1">
              {exclusions.map((exclusion, idx) => (
                <li key={idx} className="flex items-start gap-2 text-sm text-orange-800">
                  <X className="h-3 w-3 mt-0.5 flex-shrink-0" />
                  <span>{exclusion}</span>
                </li>
              ))}
            </ul>
            <p className="text-sm text-orange-800 mt-3 italic">
              (Larger one-time initiatives can be quoted separately.)
            </p>
          </AlertDescription>
        </Alert>

        {/* Payment Flexibility */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <CreditCard className="h-5 w-5 text-[#FF6B1A]" />
                <CardTitle className="text-lg">Flexible Payment</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Option 2 & 3 can be split into weekly or bi-weekly payments for easier cash flow management.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <Target className="h-5 w-5 text-[#FF6B1A]" />
                <CardTitle className="text-lg">Full Control</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Client can upgrade, downgrade, cancel, or pause at any time. No long-term commitments required.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-[#FF6B1A]" />
                <CardTitle className="text-lg">ROI-Based</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                ROI-based performance. We focus on delivering measurable value and tangible results for your business.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Retainer;
