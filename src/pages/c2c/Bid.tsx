import { useState, useEffect } from 'react';
import { DashboardLayout } from '@/components/c2c/DashboardLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { useNavigate } from 'react-router-dom';
import {
  FileText,
  Download,
  Clock,
  AlertTriangle,
  CheckCircle2,
  Building2,
  DollarSign,
  Calendar,
  Users,
  Briefcase,
  Shield,
  ExternalLink,
  CheckSquare,
  Target,
  Mail,
  Phone,
  Bell
} from 'lucide-react';
import {
  projectInfo,
  timeline,
  requirements,
  documents,
  contacts,
  bidSections,
  scopeOfWork,
  preparationPhases
} from '@/lib/c2c/bidData';

const Bid = () => {
  const navigate = useNavigate();
  const [timeRemaining, setTimeRemaining] = useState<{ days: number; hours: number; minutes: number; seconds: number }>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  useEffect(() => {
    const calculateTimeRemaining = () => {
      const deadline = new Date(projectInfo.bidDeadline);
      const now = new Date();
      const diff = deadline.getTime() - now.getTime();

      if (diff > 0) {
        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((diff % (1000 * 60)) / 1000);
        setTimeRemaining({ days, hours, minutes, seconds });
      }
    };

    calculateTimeRemaining();
    const interval = setInterval(calculateTimeRemaining, 1000);
    return () => clearInterval(interval);
  }, []);

  // Scroll to top when component mounts
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'critical': return 'bg-[#FF6B1A] text-white';
      case 'high': return 'bg-[#4A90E2] text-white';
      case 'medium': return 'bg-amber-500 text-white';
      default: return 'bg-gray-500 text-white';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'complete': return <CheckCircle2 className="h-5 w-5 text-green-600" />;
      case 'critical': return <AlertTriangle className="h-5 w-5 text-[#FF6B1A]" />;
      default: return <Clock className="h-5 w-5 text-[#4A90E2]" />;
    }
  };

  const formatLocalDate = (dateStr: string) => {
    if (!dateStr) return '';
    if (dateStr.includes('T')) {
      const d = new Date(dateStr);
      return d.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
    }
    const [y, m, dPart] = dateStr.split('-').map(Number);
    const local = new Date(y, (m || 1) - 1, dPart || 1);
    return local.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
  };

  const completedReqs = requirements.filter(r => r.completed).length;
  const totalReqs = requirements.length;
  const readinessScore = Math.round((completedReqs / totalReqs) * 100);

  return (
    <DashboardLayout activePage="bid">
      <div className="max-w-7xl mx-auto">
        {/* Critical Updates Alert Banner */}
        <Alert className="border-red-500 bg-red-50 dark:bg-red-950/20 border-2 mb-6">
          <Bell className="h-5 w-5 text-red-600 dark:text-red-400 animate-pulse" />
          <AlertTitle className="text-red-800 dark:text-red-300 font-bold text-lg">
            New Critical Updates from Harry Edelman
          </AlertTitle>
          <AlertDescription className="text-red-700 dark:text-red-200 mt-2">
            <p className="mb-3">
              Important bid strategy insights and mandatory requirements have been identified by our government contracting consultant. 
              <span className="font-semibold"> 5 critical updates</span> require immediate attention before submission.
            </p>
            <Button 
              onClick={() => navigate('/c2c/bid/updates')}
              className="bg-red-600 hover:bg-red-700 text-white"
            >
              <AlertTriangle className="h-4 w-4 mr-2" />
              View All Updates
            </Button>
          </AlertDescription>
        </Alert>

        {/* Hero Section */}
        <div className="mb-8 bg-gradient-to-r from-[#0A2240] to-[#0A2240]/90 rounded-lg p-8 text-white">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <Briefcase className="h-8 w-8 text-[#FF6B1A]" />
                <h1 className="text-3xl md:text-4xl font-bold">Bid Package Breakdown</h1>
              </div>
              <p className="text-xl mb-2">{projectInfo.name}</p>
              <p className="text-white/80 mb-1">Project #{projectInfo.number}</p>
              <p className="text-white/80">{projectInfo.agency}</p>
              <div className="flex flex-wrap gap-2 mt-4">
                <Badge className="bg-[#FF6B1A] hover:bg-[#FF6B1A]/90">Pre-Bid Required</Badge>
                <Badge className="bg-[#4A90E2] hover:bg-[#4A90E2]/90">Bonding Required</Badge>
                <Badge className="bg-green-600 hover:bg-green-600/90">State Contract</Badge>
              </div>
            </div>
            <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 text-center min-w-[280px] border border-white/20 shadow-xl">
              <div className="flex items-center justify-center gap-2 mb-4">
                <Clock className="h-5 w-5 text-[#FF6B1A]" />
                <div className="text-sm font-semibold text-white/90 uppercase tracking-wider">
                  Time Until Deadline
                </div>
              </div>
              
              {/* Days Display - Large and Prominent */}
              <div className="mb-4">
                <div className="inline-flex items-baseline justify-center bg-white/15 backdrop-blur border border-white/30 rounded-lg px-6 py-3 shadow-lg">
                  <span className="text-6xl font-bold tabular-nums tracking-tight" style={{ fontVariantNumeric: 'tabular-nums' }}>
                    {timeRemaining.days}
                  </span>
                  <span className="text-xl font-medium text-white/80 ml-2">
                    days
                  </span>
                </div>
              </div>

              {/* Hours, Minutes, Seconds Grid */}
              <div className="grid grid-cols-3 gap-3 mb-4">
                {/* Hours */}
                <div className="bg-white/10 backdrop-blur border border-white/20 rounded-lg p-3 shadow-md">
                  <div className="text-2xl font-bold tabular-nums" style={{ fontVariantNumeric: 'tabular-nums' }}>
                    {String(timeRemaining.hours).padStart(2, '0')}
                  </div>
                  <div className="text-xs text-white/70 uppercase tracking-wide mt-1">
                    Hours
                  </div>
                </div>

                {/* Minutes */}
                <div className="bg-white/10 backdrop-blur border border-white/20 rounded-lg p-3 shadow-md">
                  <div className="text-2xl font-bold tabular-nums" style={{ fontVariantNumeric: 'tabular-nums' }}>
                    {String(timeRemaining.minutes).padStart(2, '0')}
                  </div>
                  <div className="text-xs text-white/70 uppercase tracking-wide mt-1">
                    Mins
                  </div>
                </div>

                {/* Seconds */}
                <div className="bg-white/10 backdrop-blur border border-white/20 rounded-lg p-3 shadow-md">
                  <div className="text-2xl font-bold tabular-nums" style={{ fontVariantNumeric: 'tabular-nums' }}>
                    {String(timeRemaining.seconds).padStart(2, '0')}
                  </div>
                  <div className="text-xs text-white/70 uppercase tracking-wide mt-1">
                    Secs
                  </div>
                </div>
              </div>

              {/* Deadline Date */}
              <div className="flex items-center justify-center gap-2 pt-3 border-t border-white/20">
                <Calendar className="h-4 w-4 text-white/60" />
                <div className="text-sm text-white/80 font-medium">
                  Nov 26, 2025 @ 2:00 PM
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Contract Value</p>
                  <p className="text-2xl font-bold text-[#0A2240]">
                    ${(projectInfo.value / 1000).toFixed(0)}K
                  </p>
                </div>
                <DollarSign className="h-8 w-8 text-green-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Bid Readiness</p>
                  <p className="text-2xl font-bold text-[#0A2240]">{readinessScore}%</p>
                </div>
                <Target className="h-8 w-8 text-[#4A90E2]" />
              </div>
              <Progress value={readinessScore} className="mt-2" indicatorClassName="bg-[#4A90E2]" />
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Requirements</p>
                  <p className="text-2xl font-bold text-[#0A2240]">
                    {completedReqs}/{totalReqs}
                  </p>
                </div>
                <CheckSquare className="h-8 w-8 text-[#FF6B1A]" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Documents</p>
                  <p className="text-2xl font-bold text-[#0A2240]">{documents.length}</p>
                </div>
                <FileText className="h-8 w-8 text-amber-500" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Project Documents Library - Compact */}
        <div className="mb-6 border-2 border-[#4A90E2]/20 rounded-lg p-4 bg-white/50">
          <div className="flex items-center gap-2 mb-3">
            <Download className="h-4 w-4 text-[#FF6B1A]" />
            <h3 className="text-lg font-bold text-[#0A2240]">Project Documents Library</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {documents.map((doc) => (
              <div key={doc.id} className="flex items-start justify-between p-3 border rounded-lg hover:bg-muted/30 transition-colors">
                <div className="flex items-start gap-2 flex-1">
                  <FileText className="h-5 w-5 text-[#4A90E2] flex-shrink-0 mt-0.5" />
                  <div className="flex-1 min-w-0">
                    <h4 className="font-semibold text-sm text-[#0A2240] leading-tight mb-1">{doc.title}</h4>
                    <div className="flex flex-wrap gap-2 text-xs text-muted-foreground mb-2">
                      <span>{doc.type}</span>
                      {doc.fileSize && <span>• {doc.fileSize}</span>}
                      {doc.pageCount && <span>• {doc.pageCount}p</span>}
                    </div>
                    <Button 
                      size="sm" 
                      variant="outline"
                      className="w-full h-7 text-xs"
                      onClick={() => window.open(doc.fileUrl, '_blank')}
                    >
                      <Download className="h-3 w-3 mr-1" />
                      Download
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Critical Timeline */}
        <Card className="mb-8">
          <CardHeader>
            <div className="flex items-center gap-2">
              <Calendar className="h-5 w-5 text-[#FF6B1A]" />
              <CardTitle>Critical Timeline</CardTitle>
            </div>
            <CardDescription>Key milestones and deadlines for this bid</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {timeline.map((item) => (
                <div key={item.id} className="flex items-start gap-4 pb-4 border-b last:border-0">
                  <div className="mt-1">{getStatusIcon(item.status)}</div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="font-semibold text-[#0A2240]">{item.milestone}</h4>
                      {item.required && (
                        <Badge variant="outline" className="text-xs border-[#FF6B1A] text-[#FF6B1A]">
                          Required
                        </Badge>
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground mb-1">
                      {formatLocalDate(item.date)}
                      {item.time && ` @ ${item.time}`}
                    </p>
                    <p className="text-sm text-muted-foreground">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Bid Components */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-[#0A2240] mb-4 flex items-center gap-2">
            <Briefcase className="h-6 w-6 text-[#FF6B1A]" />
            Bid Components Breakdown
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {bidSections.map((section) => (
              <Card key={section.id} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-start justify-between mb-2">
                    <CardTitle className="text-lg">{section.title}</CardTitle>
                    <Badge className={getPriorityColor(section.priority)}>
                      {section.priority.toUpperCase()}
                    </Badge>
                  </div>
                  <CardDescription>{section.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-semibold text-sm mb-2 text-[#0A2240]">Components:</h4>
                      <ul className="space-y-1">
                        {section.components.map((comp, idx) => (
                          <li key={idx} className="text-sm text-muted-foreground flex items-start gap-2">
                            <CheckCircle2 className="h-4 w-4 mt-0.5 text-green-600 flex-shrink-0" />
                            {comp}
                          </li>
                        ))}
                      </ul>
                    </div>
                    
                    <Accordion type="single" collapsible>
                      <AccordionItem value="details">
                        <AccordionTrigger className="text-sm">View Details</AccordionTrigger>
                        <AccordionContent>
                          <div className="space-y-3">
                            <div>
                              <h5 className="font-semibold text-sm mb-1 text-[#0A2240]">Required Documents:</h5>
                              <ul className="space-y-1">
                                {section.requiredDocuments.map((doc, idx) => (
                                  <li key={idx} className="text-sm text-muted-foreground">• {doc}</li>
                                ))}
                              </ul>
                            </div>
                            
                            <div>
                              <h5 className="font-semibold text-sm mb-1 text-green-700">Tips:</h5>
                              <ul className="space-y-1">
                                {section.tips.map((tip, idx) => (
                                  <li key={idx} className="text-sm text-muted-foreground">✓ {tip}</li>
                                ))}
                              </ul>
                            </div>
                            
                            <div>
                              <h5 className="font-semibold text-sm mb-1 text-red-700">Common Mistakes:</h5>
                              <ul className="space-y-1">
                                {section.commonMistakes.map((mistake, idx) => (
                                  <li key={idx} className="text-sm text-muted-foreground">✗ {mistake}</li>
                                ))}
                              </ul>
                            </div>
                          </div>
                        </AccordionContent>
                      </AccordionItem>
                    </Accordion>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Scope of Work */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5 text-[#FF6B1A]" />
              Scope of Work Overview
            </CardTitle>
            <CardDescription>Work divisions and deliverables</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {scopeOfWork.map((scope, idx) => (
                <div key={idx} className="border-l-4 border-[#4A90E2] pl-4">
                  <h4 className="font-bold text-[#0A2240] mb-1">{scope.division}</h4>
                  <p className="text-sm font-semibold text-muted-foreground mb-2">{scope.title}</p>
                  <ul className="space-y-1">
                    {scope.items.map((item, itemIdx) => (
                      <li key={itemIdx} className="text-sm text-muted-foreground">• {item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Requirements Checklist */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CheckSquare className="h-5 w-5 text-[#FF6B1A]" />
              Mandatory Requirements Checklist
            </CardTitle>
            <CardDescription>Track your progress on critical requirements</CardDescription>
          </CardHeader>
          <CardContent>
            <Accordion type="multiple" className="w-full">
              {['prequalification', 'licensing', 'financial', 'technical', 'management'].map((category) => {
                const categoryReqs = requirements.filter(r => r.category === category);
                const categoryCompleted = categoryReqs.filter(r => r.completed).length;
                
                return (
                  <AccordionItem key={category} value={category}>
                    <AccordionTrigger>
                      <div className="flex items-center justify-between w-full pr-4">
                        <span className="font-semibold capitalize">{category}</span>
                        <div className="flex items-center gap-2">
                          <span className="text-sm text-muted-foreground">
                            {categoryCompleted}/{categoryReqs.length}
                          </span>
                          <Progress 
                            value={(categoryCompleted / categoryReqs.length) * 100} 
                            className="w-24"
                            indicatorClassName="bg-[#4A90E2]"
                          />
                        </div>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent>
                      <div className="space-y-3">
                        {categoryReqs.map((req) => (
                          <div key={req.id} className="flex items-start gap-3 p-3 border rounded-lg">
                            <div className="mt-1">
                              {req.completed ? (
                                <CheckCircle2 className="h-5 w-5 text-green-600" />
                              ) : (
                                <div className="h-5 w-5 border-2 border-gray-300 rounded" />
                              )}
                            </div>
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-1">
                                <h4 className="font-semibold text-sm">{req.title}</h4>
                                <Badge className={getPriorityColor(req.priority)}>
                                  {req.priority}
                                </Badge>
                                {req.disqualifyingIfMissing && (
                                  <Badge variant="outline" className="border-red-600 text-red-600 text-xs">
                                    Disqualifying
                                  </Badge>
                                )}
                              </div>
                              <p className="text-sm text-muted-foreground mb-1">{req.description}</p>
                              <p className="text-xs text-muted-foreground">Deadline: {req.deadline}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                );
              })}
            </Accordion>
          </CardContent>
        </Card>

        {/* Bid Preparation Checklist */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="h-5 w-5 text-[#FF6B1A]" />
              Bid Preparation Checklist
            </CardTitle>
            <CardDescription>Phased approach to bid development</CardDescription>
          </CardHeader>
          <CardContent>
            <Accordion type="single" collapsible defaultValue="phase1">
              {preparationPhases.map((phase) => {
                const phaseCompleted = phase.tasks.filter(t => t.completed).length;
                const phaseTotal = phase.tasks.length;
                
                return (
                  <AccordionItem key={phase.id} value={phase.id}>
                    <AccordionTrigger>
                      <div className="flex items-center justify-between w-full pr-4">
                        <div className="text-left">
                          <span className="font-semibold">{phase.phase}</span>
                          <p className="text-sm text-muted-foreground">Deadline: {phase.deadline}</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-sm text-muted-foreground">
                            {phaseCompleted}/{phaseTotal}
                          </span>
                          <Progress 
                            value={(phaseCompleted / phaseTotal) * 100} 
                            className="w-24"
                            indicatorClassName="bg-[#FF6B1A]"
                          />
                        </div>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent>
                      <div className="space-y-2">
                        {phase.tasks.map((task) => (
                          <div 
                            key={task.id} 
                            className={`flex items-start gap-3 p-3 rounded ${
                              task.critical ? 'bg-red-50 border border-red-200' : 'bg-muted/30'
                            }`}
                          >
                            <div className="mt-0.5">
                              {task.completed ? (
                                <CheckCircle2 className="h-5 w-5 text-green-600" />
                              ) : (
                                <div className="h-5 w-5 border-2 border-gray-300 rounded" />
                              )}
                            </div>
                            <div className="flex-1">
                              <p className="text-sm">{task.task}</p>
                              {task.critical && (
                                <Badge variant="outline" className="border-red-600 text-red-600 text-xs mt-1">
                                  Critical
                                </Badge>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                );
              })}
            </Accordion>
          </CardContent>
        </Card>

        {/* Contact Directory */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="h-5 w-5 text-[#FF6B1A]" />
              Contact Directory
            </CardTitle>
            <CardDescription>Key contacts for this project</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {contacts.map((contact, idx) => (
                <div key={idx} className="border rounded-lg p-4">
                  <h4 className="font-semibold text-[#0A2240] mb-2">{contact.role}</h4>
                  {contact.name && (
                    <p className="text-sm font-medium mb-1">{contact.name}</p>
                  )}
                  <p className="text-sm text-muted-foreground mb-2">{contact.organization}</p>
                  <div className="space-y-1">
                    {contact.phone && (
                      <div className="flex items-center gap-2 text-sm">
                        <Phone className="h-4 w-4 text-[#4A90E2]" />
                        <a href={`tel:${contact.phone}`} className="hover:underline">
                          {contact.phone}
                        </a>
                      </div>
                    )}
                    {contact.email && (
                      <div className="flex items-center gap-2 text-sm">
                        <Mail className="h-4 w-4 text-[#4A90E2]" />
                        <a href={`mailto:${contact.email}`} className="hover:underline">
                          {contact.email}
                        </a>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Risk Assessment */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-[#FF6B1A]" />
              Risk Assessment & Compliance
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                <h4 className="font-semibold text-red-900 mb-2 flex items-center gap-2">
                  <Shield className="h-5 w-5" />
                  Automatic Disqualification Triggers
                </h4>
                <ul className="space-y-1 text-sm text-red-800">
                  <li>• No bid bond submitted with bid</li>
                  <li>• No DMS prequalification by November 21, 2025</li>
                  <li>• Non-attendance at mandatory pre-bid conference</li>
                  <li>• Missing or invalid contractor license</li>
                  <li>• Unlicensed subcontractors on list</li>
                </ul>
              </div>
              
              <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
                <h4 className="font-semibold text-amber-900 mb-2 flex items-center gap-2">
                  <Clock className="h-5 w-5" />
                  Post-Award Deadlines
                </h4>
                <ul className="space-y-1 text-sm text-amber-800">
                  <li>• Letter of intent from surety: 2 days after low bid notice</li>
                  <li>• Financial/project data: 7 days after low bid notice</li>
                  <li>• Performance/Payment bonds: 20 days after receiving agreement</li>
                  <li>• Contract execution: 10 days after receiving executable copies</li>
                </ul>
              </div>
              
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <h4 className="font-semibold text-blue-900 mb-2 flex items-center gap-2">
                  <Building2 className="h-5 w-5" />
                  Required Organizational Capabilities
                </h4>
                <ul className="space-y-1 text-sm text-blue-800">
                  <li>• Valid FL General or Roofing Contractor license</li>
                  <li>• Bonding capacity: $1.64M ($40K bid + $800K perf + $800K payment)</li>
                  <li>• Working capital for $800K project</li>
                  <li>• Recent metal roof replacement experience</li>
                  <li>• Florida-licensed subcontractor network</li>
                  <li>• CPM scheduling capability</li>
                  <li>• Daily documentation infrastructure</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default Bid;
