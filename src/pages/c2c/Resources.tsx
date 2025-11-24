import { DashboardLayout } from "@/components/c2c/DashboardLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { FileDown, CheckCircle, AlertTriangle, Shield, Users, Award, TrendingUp, MapPin, FileText, DollarSign, Briefcase, Target, Code2, Workflow, MessageSquare, Package, Clock, Gauge, Star, ThumbsUp, Calendar, FileSpreadsheet } from "lucide-react";
import { consultants } from "@/lib/c2c/consultants";
import { deliverables } from "@/lib/c2c/deliverables";
import { DeliverableCard } from "@/components/c2c/DeliverableCard";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useNavigate, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import harryPhoto from '@/assets/consultants/harry-edelman.webp';
import davidPhoto from '@/assets/consultants/david-altfeder.webp';
import bertramPhoto from '@/assets/consultants/bertram-imo.jpeg';

const Resources = () => {
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      // Small delay to ensure the DOM is ready
      setTimeout(() => {
        const element = document.querySelector(location.hash);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
          
          // Add highlight animation class
          element.classList.add('anchor-highlight');
          
          // Remove the highlight class after 3 seconds
          setTimeout(() => {
            element.classList.remove('anchor-highlight');
          }, 3000);
        }
      }, 100);
    }
  }, [location.hash]);

  const handleMeetingNavigation = (meetingId: number) => {
    navigate(`/c2c/meetings#meeting-${meetingId}`);
  };
  return (
    <DashboardLayout activePage="resources">
      <div className="space-y-6">
        {/* Hero Section */}
        <div className="bg-gradient-to-br from-[#0A2240] to-[#1e3a8a] text-white py-8 px-6 rounded-lg shadow-xl">
          <h1 className="text-3xl font-bold mb-2">Resources</h1>
          <p className="text-lg text-blue-100 mb-4">
            Government resources and expert advisors to guide our contracting success
          </p>
          <div className="flex gap-3">
            <Badge className="bg-white/20 text-white border-white/30">
              Expert Resources Available
            </Badge>
            <Badge className="bg-[#FF6B1A] text-white">
              SBA Veteran Support
            </Badge>
          </div>
        </div>

        {/* Consultant Deliverables Section */}
        <Card className="border-[#FF6B1A]/20 shadow-lg mb-8">
          <CardHeader className="bg-gradient-to-r from-[#0A2240] to-[#0A2240]/90 text-white">
            <CardTitle className="text-2xl flex items-center gap-3">
              <FileText className="h-6 w-6" />
              Consultant Deliverables
            </CardTitle>
            <CardDescription className="text-[#4A90E2]">
              Strategic reports and analysis from our advisory team
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {deliverables.map((deliverable) => (
                <DeliverableCard
                  key={deliverable.id}
                  deliverable={deliverable}
                  onClick={() => navigate(`/c2c/resources/${deliverable.id}`)}
                  supportingDocs={
                    deliverable.id === 'harry-edelman-strategic-report' 
                      ? [
                          {
                            label: 'Detailed Review Document',
                            url: '/c2c/consultants/harry-edelman-detailed-review.docx',
                            icon: FileText
                          },
                          {
                            label: 'Live Opportunities Tracker (Excel)',
                            url: '/c2c/consultants/c2c-opportunities-tracker.xlsm',
                            icon: FileSpreadsheet
                          }
                        ]
                      : deliverable.id === 'david-altfeder-bidding-playbook'
                      ? [
                          {
                            label: 'Complete Playbook PDF',
                            url: '/c2c/consultants/david-altfeder-playbook.pdf',
                            icon: FileText
                          }
                        ]
                      : undefined
                  }
                />
              ))}
            </div>
          </CardContent>
        </Card>

        {/* SECTION 1: GOVERNMENT CONTRACTING CONSULTANTS */}
        <Card id="consultants" className="border-[#FF6B1A]/20 shadow-lg scroll-mt-20">
          <CardHeader className="bg-gradient-to-r from-[#0A2240] to-[#0A2240]/90 text-white">
            <CardTitle className="text-2xl">Government Contracting Consultants</CardTitle>
            <CardDescription className="text-[#4A90E2]">
              Expert comparison for SAM.gov setup and bid management
            </CardDescription>
            <p className="text-sm text-gray-300 mt-2">
              Prepared for: Phil Wright & Blake Harkcom | Date: October 27, 2025
            </p>
          </CardHeader>
          <CardContent className="pt-6">
            <div className="space-y-4">
              {consultants.map((consultant) => (
                <Accordion type="single" collapsible key={consultant.id}>
                  <AccordionItem value={consultant.id} className="border-2 rounded-lg hover:border-[#FF6B1A] transition-colors">
                    <div className="relative">
                      {/* Collapsed Summary View - Horizontal Layout */}
                      <div className="flex items-center justify-between p-4 gap-6">
                        
                        {/* LEFT: Avatar + Name + Rate */}
                        <div className="flex items-center gap-4 min-w-[280px]">
                          <Avatar className="h-16 w-16 border-2 border-[#FF6B1A] flex-shrink-0">
                            <AvatarImage src={consultant.photo} alt={consultant.name} />
                            <AvatarFallback className="bg-[#0A2240] text-white">
                              {consultant.name.split(' ').map(n => n[0]).join('')}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <h3 className="font-bold text-lg text-[#0A2240] leading-tight">
                              {consultant.name}
                            </h3>
                            <p className="text-sm text-gray-600 italic">
                              "{consultant.nickname}"
                            </p>
                          </div>
                        </div>

                        {/* MIDDLE: Specialty + Badges */}
                        <div className="flex-1 min-w-0">
                          <p className="text-sm text-gray-700 font-medium mb-2">
                            {consultant.specialty}
                          </p>
                          <div className="flex flex-wrap items-center gap-2">
                            <Badge className="bg-green-600 hover:bg-green-700">
                              {consultant.jobSuccess} Success
                            </Badge>
                            <Badge variant="outline" className="border-[#4A90E2] text-[#4A90E2]">
                              {consultant.status}
                            </Badge>
                            <Badge variant="outline">📍 {consultant.location}</Badge>
                            {consultant.notRecommended && (
                              <Badge className="bg-red-600 text-white hover:bg-red-700">
                                <AlertTriangle className="h-3 w-3 mr-1" />
                                NOT RECOMMENDED
                              </Badge>
                            )}
                          </div>
                        </div>

                        {/* RIGHT: PDF Download + Accordion Trigger */}
                        <div className="flex items-center gap-3 shrink-0">
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              window.open(consultant.pdfUrl, '_blank');
                            }}
                            className="p-2 rounded-full bg-white shadow-md hover:bg-[#FF6B1A] hover:text-white transition-colors border border-gray-200"
                            title="Download full profile PDF"
                          >
                            <FileDown className="h-5 w-5" />
                          </button>
                          <AccordionTrigger className="hover:no-underline text-[#4A90E2] hover:text-[#FF6B1A] [&[data-state=open]>svg]:rotate-180">
                            <span className="text-sm font-medium">Details</span>
                          </AccordionTrigger>
                        </div>
                      </div>

                      {/* EXPANDED CONTENT */}
                      <AccordionContent>
                        <div className="px-4 pb-4 pt-2 border-t border-gray-200">
                          <div className="grid md:grid-cols-2 gap-6">
                            {/* LEFT COLUMN */}
                            <div className="space-y-4">
                              <div>
                                <h4 className="font-semibold text-sm text-[#0A2240] mb-2">
                                  Core Strengths:
                                </h4>
                                <ul className="space-y-2">
                                  {consultant.coreStrengths.map((strength, idx) => (
                                    <li key={idx} className="flex items-start gap-2 text-sm text-gray-700">
                                      <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                                      <span>{strength}</span>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                              
                              <div>
                                <h4 className="font-semibold text-sm text-[#0A2240] mb-2">
                                  Best For:
                                </h4>
                                <p className="text-sm text-gray-700">{consultant.bestFor}</p>
                              </div>
                            </div>

                            {/* RIGHT COLUMN */}
                            <div>
                              <h4 className="font-semibold text-sm text-[#0A2240] mb-2">
                                Full Description:
                              </h4>
                              <p className="text-sm text-gray-700 leading-relaxed">
                                {consultant.fullDescription}
                              </p>
                            </div>
                          </div>

                          {/* BOTTOM: Download Full Profile */}
                          <div className="mt-4 pt-4 border-t border-gray-200">
                            <Button
                              onClick={() => window.open(consultant.pdfUrl, '_blank')}
                              className="w-full bg-[#FF6B1A] hover:bg-[#FF6B1A]/90"
                            >
                              <FileDown className="h-4 w-4 mr-2" />
                              Download Full Profile (PDF)
                            </Button>
                          </div>
                        </div>
                      </AccordionContent>
                    </div>
                  </AccordionItem>
                </Accordion>
              ))}
            </div>

            {/* Consultant Comparison Table */}
            <div id="consultant-comparison" className="mt-8 pt-8 border-t-2 border-gray-200 -mx-6">
              <h3 className="text-xl font-bold text-[#0A2240] mb-6 px-6">
                Consultant Comparison Table
              </h3>
              
              {/* Responsive Table */}
              <div className="overflow-x-auto px-6">
                <div className="min-w-[900px]">
                  <Table className="border-collapse">
                    <TableHeader className="sticky top-0 z-20">
                      {/* Photo Row */}
                      <TableRow className="border-b-0">
                        <TableHead className="w-[220px] bg-gradient-to-br from-gray-50 to-gray-100"></TableHead>
                        <TableHead className="text-center bg-gradient-to-br from-[#4A90E2]/5 to-[#4A90E2]/10 border-l-4 border-[#4A90E2]">
                          <div className="flex flex-col items-center gap-2 py-4">
                            <Avatar className="h-24 w-24 border-4 border-[#4A90E2] shadow-lg">
                              <AvatarImage src={harryPhoto} alt="Harry Edelman" />
                              <AvatarFallback className="bg-[#4A90E2] text-white text-2xl">HE</AvatarFallback>
                            </Avatar>
                            <div className="text-center">
                              <div className="font-bold text-lg text-[#0A2240]">Harry Edelman</div>
                              <Badge className="mt-1 bg-[#4A90E2]/20 text-[#4A90E2] border-[#4A90E2]">
                                Strategic Advisor
                              </Badge>
                            </div>
                          </div>
                        </TableHead>
                        <TableHead className="text-center bg-gradient-to-br from-gray-100 to-gray-200 border-l-4 border-gray-400">
                          <div className="flex flex-col items-center gap-2 py-4">
                            <Avatar className="h-24 w-24 border-4 border-gray-400 shadow-lg">
                              <AvatarImage src={bertramPhoto} alt="Bertram Imo" />
                              <AvatarFallback className="bg-gray-400 text-white text-2xl">BI</AvatarFallback>
                            </Avatar>
                            <div className="text-center">
                              <div className="font-bold text-lg text-[#0A2240]">Bertram Imo</div>
                              <Badge className="mt-1 bg-gray-200 text-gray-700 border-gray-400">
                                Analyst
                              </Badge>
                            </div>
                          </div>
                        </TableHead>
                        <TableHead className="text-center bg-gradient-to-br from-[#FF6B1A]/5 to-[#FF6B1A]/10 border-l-4 border-[#FF6B1A]">
                          <div className="flex flex-col items-center gap-2 py-4">
                            <Avatar className="h-24 w-24 border-4 border-[#FF6B1A] shadow-lg">
                              <AvatarImage src={davidPhoto} alt="David Altfeder" />
                              <AvatarFallback className="bg-[#FF6B1A] text-white text-2xl">DA</AvatarFallback>
                            </Avatar>
                            <div className="text-center">
                              <div className="font-bold text-lg text-[#0A2240]">David Altfeder</div>
                              <Badge className="mt-1 bg-[#FF6B1A]/20 text-[#FF6B1A] border-[#FF6B1A]">
                                Operator
                              </Badge>
                            </div>
                          </div>
                        </TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      <TableRow className="hover:bg-gray-50/50 transition-colors group">
                        <TableCell className="font-semibold text-sm text-[#0A2240] bg-gradient-to-r from-gray-50 to-gray-100 sticky left-0 z-10">
                          <div className="flex items-center gap-2">
                            <Briefcase className="h-4 w-4 text-[#4A90E2] flex-shrink-0" />
                            <span>Professional Background</span>
                          </div>
                        </TableCell>
                        <TableCell className="bg-[#4A90E2]/[0.02] border-l-4 border-[#4A90E2]/20 group-hover:bg-[#4A90E2]/[0.05] transition-all p-5">
                          <div className="text-sm leading-relaxed"><span className="font-semibold">10+ yrs</span> in federal contracting; former U.S. Army officer; expert in SDVOSB, 8(a), WOSB certifications</div>
                        </TableCell>
                        <TableCell className="bg-gray-50/50 border-l-4 border-gray-300/50 group-hover:bg-gray-100/50 transition-all p-5">
                          <div className="text-sm leading-relaxed"><span className="font-semibold">3–5 yrs</span> assisting small firms with solicitation tracking; self-taught bid researcher</div>
                        </TableCell>
                        <TableCell className="bg-[#FF6B1A]/[0.02] border-l-4 border-[#FF6B1A]/20 group-hover:bg-[#FF6B1A]/[0.05] transition-all p-5">
                          <div className="text-sm leading-relaxed"><span className="font-semibold">25+ yrs</span> in government procurement and proposal management; extensive roofing/construction bid experience</div>
                        </TableCell>
                      </TableRow>
                      
                      <TableRow className="hover:bg-gray-50/50 transition-colors group">
                        <TableCell className="font-semibold text-sm text-[#0A2240] bg-gradient-to-r from-gray-50 to-gray-100 sticky left-0 z-10">
                          <div className="flex items-center gap-2">
                            <Target className="h-4 w-4 text-green-600 flex-shrink-0" />
                            <span>Core Strengths</span>
                          </div>
                        </TableCell>
                        <TableCell className="bg-[#4A90E2]/[0.02] border-l-4 border-[#4A90E2]/20 group-hover:bg-[#4A90E2]/[0.05] transition-all p-5">
                          <div className="text-sm leading-relaxed"><span className="font-semibold">Strategy</span>, capture management, and full procurement lifecycle (relationship + proposal)</div>
                        </TableCell>
                        <TableCell className="bg-gray-50/50 border-l-4 border-gray-300/50 group-hover:bg-gray-100/50 transition-all p-5">
                          <div className="text-sm leading-relaxed"><span className="font-semibold">Process discipline</span>, data gathering, and filtering of SAM.gov solicitations</div>
                        </TableCell>
                        <TableCell className="bg-[#FF6B1A]/[0.02] border-l-4 border-[#FF6B1A]/20 group-hover:bg-[#FF6B1A]/[0.05] transition-all p-5">
                          <div className="text-sm leading-relaxed"><span className="font-semibold">Deep subject-matter expertise</span> in roofing & construction contracts; high-quality proposal writing</div>
                        </TableCell>
                      </TableRow>

                      <TableRow className="hover:bg-gray-50/50 transition-colors group">
                        <TableCell className="font-semibold text-sm text-[#0A2240] bg-gradient-to-r from-gray-50 to-gray-100 sticky left-0 z-10">
                          <div className="flex items-center gap-2">
                            <Code2 className="h-4 w-4 text-purple-600 flex-shrink-0" />
                            <span>Technical Tools</span>
                          </div>
                        </TableCell>
                        <TableCell className="bg-[#4A90E2]/[0.02] border-l-4 border-[#4A90E2]/20 group-hover:bg-[#4A90E2]/[0.05] transition-all p-5">
                          <div className="text-sm leading-relaxed">SAM.gov, <span className="font-semibold">GovWin</span>, internal CO tracking systems</div>
                        </TableCell>
                        <TableCell className="bg-gray-50/50 border-l-4 border-gray-300/50 group-hover:bg-gray-100/50 transition-all p-5">
                          <div className="text-sm leading-relaxed"><span className="font-semibold">SAM.gov</span> (primary), DIBBS (secondary); Excel/Sheets trackers</div>
                        </TableCell>
                        <TableCell className="bg-[#FF6B1A]/[0.02] border-l-4 border-[#FF6B1A]/20 group-hover:bg-[#FF6B1A]/[0.05] transition-all p-5">
                          <div className="text-sm leading-relaxed"><span className="font-semibold">BidNet Direct</span>, SAM.gov, state portals; works in Word/Docs per RFP</div>
                        </TableCell>
                      </TableRow>

                      <TableRow className="hover:bg-gray-50/50 transition-colors group">
                        <TableCell className="font-semibold text-sm text-[#0A2240] bg-gradient-to-r from-gray-50 to-gray-100 sticky left-0 z-10">
                          <div className="flex items-center gap-2">
                            <Workflow className="h-4 w-4 text-blue-600 flex-shrink-0" />
                            <span>Process Focus</span>
                          </div>
                        </TableCell>
                        <TableCell className="bg-[#4A90E2]/[0.02] border-l-4 border-[#4A90E2]/20 group-hover:bg-[#4A90E2]/[0.05] transition-all p-5">
                          <div className="text-sm leading-relaxed"><span className="font-semibold">End-to-end</span> contract readiness → relationship → bid submission</div>
                        </TableCell>
                        <TableCell className="bg-gray-50/50 border-l-4 border-gray-300/50 group-hover:bg-gray-100/50 transition-all p-5">
                          <div className="text-sm leading-relaxed">Solicitation filtering → basic bid tracking</div>
                        </TableCell>
                        <TableCell className="bg-[#FF6B1A]/[0.02] border-l-4 border-[#FF6B1A]/20 group-hover:bg-[#FF6B1A]/[0.05] transition-all p-5">
                          <div className="text-sm leading-relaxed"><span className="font-semibold">Discovery</span> → Bid Prioritization → Proposal Writing → Optimization</div>
                        </TableCell>
                      </TableRow>

                      <TableRow className="hover:bg-gray-50/50 transition-colors group">
                        <TableCell className="font-semibold text-sm text-[#0A2240] bg-gradient-to-r from-gray-50 to-gray-100 sticky left-0 z-10">
                          <div className="flex items-center gap-2">
                            <MessageSquare className="h-4 w-4 text-indigo-600 flex-shrink-0" />
                            <span>Communication Style</span>
                          </div>
                        </TableCell>
                        <TableCell className="bg-[#4A90E2]/[0.02] border-l-4 border-[#4A90E2]/20 group-hover:bg-[#4A90E2]/[0.05] transition-all p-5">
                          <div className="text-sm leading-relaxed">Clear, structured, <span className="font-semibold">consultative</span> (educator mindset)</div>
                        </TableCell>
                        <TableCell className="bg-gray-50/50 border-l-4 border-gray-300/50 group-hover:bg-gray-100/50 transition-all p-5">
                          <div className="text-sm leading-relaxed"><span className="font-semibold">Technical</span>, instructional, prefers Loom walkthroughs</div>
                        </TableCell>
                        <TableCell className="bg-[#FF6B1A]/[0.02] border-l-4 border-[#FF6B1A]/20 group-hover:bg-[#FF6B1A]/[0.05] transition-all p-5">
                          <div className="text-sm leading-relaxed">Conversational, <span className="font-semibold">senior-advisor</span> tone, experienced communicator</div>
                        </TableCell>
                      </TableRow>

                      <TableRow className="hover:bg-gray-50/50 transition-colors group">
                        <TableCell className="font-semibold text-sm text-[#0A2240] bg-gradient-to-r from-gray-50 to-gray-100 sticky left-0 z-10">
                          <div className="flex items-center gap-2">
                            <Package className="h-4 w-4 text-amber-600 flex-shrink-0" />
                            <span>Deliverables</span>
                          </div>
                        </TableCell>
                        <TableCell className="bg-[#4A90E2]/[0.02] border-l-4 border-[#4A90E2]/20 group-hover:bg-[#4A90E2]/[0.05] transition-all p-5">
                          <div className="text-sm leading-relaxed">Qualified opportunity list, CO tracker, <span className="font-semibold">P-Win rating system</span>, bid plan</div>
                        </TableCell>
                        <TableCell className="bg-gray-50/50 border-l-4 border-gray-300/50 group-hover:bg-gray-100/50 transition-all p-5">
                          <div className="text-sm leading-relaxed"><span className="font-semibold">Demonstration video</span>, filtered solicitation list, proposal templates</div>
                        </TableCell>
                        <TableCell className="bg-[#FF6B1A]/[0.02] border-l-4 border-[#FF6B1A]/20 group-hover:bg-[#FF6B1A]/[0.05] transition-all p-5">
                          <div className="text-sm leading-relaxed"><span className="font-semibold">30+ opportunities</span> list, 2–3 full proposals in 30 days, improved Capability Statement</div>
                        </TableCell>
                      </TableRow>

                      <TableRow className="hover:bg-gray-50/50 transition-colors group">
                        <TableCell className="font-semibold text-sm text-[#0A2240] bg-gradient-to-r from-gray-50 to-gray-100 sticky left-0 z-10">
                          <div className="flex items-center gap-2">
                            <Clock className="h-4 w-4 text-red-600 flex-shrink-0" />
                            <span>Timeline / Speed</span>
                          </div>
                        </TableCell>
                        <TableCell className="bg-[#4A90E2]/[0.02] border-l-4 border-[#4A90E2]/20 group-hover:bg-[#4A90E2]/[0.05] transition-all p-5">
                          <div className="text-sm leading-relaxed"><span className="font-semibold">2–3 weeks</span> for discovery and foundation setup</div>
                        </TableCell>
                        <TableCell className="bg-gray-50/50 border-l-4 border-gray-300/50 group-hover:bg-gray-100/50 transition-all p-5">
                          <div className="text-sm leading-relaxed"><span className="font-semibold">Few days</span> to deliver demo and sample list</div>
                        </TableCell>
                        <TableCell className="bg-[#FF6B1A]/[0.02] border-l-4 border-[#FF6B1A]/20 group-hover:bg-[#FF6B1A]/[0.05] transition-all p-5">
                          <div className="text-sm leading-relaxed"><span className="font-semibold">1–2 weeks</span> for discovery; <span className="font-semibold">30 days</span> to bidding execution</div>
                        </TableCell>
                      </TableRow>

                      <TableRow className="hover:bg-gray-50/50 transition-colors group">
                        <TableCell className="font-semibold text-sm text-[#0A2240] bg-gradient-to-r from-gray-50 to-gray-100 sticky left-0 z-10">
                          <div className="flex items-center gap-2">
                            <Gauge className="h-4 w-4 text-teal-600 flex-shrink-0" />
                            <span>Level of Autonomy</span>
                          </div>
                        </TableCell>
                        <TableCell className="bg-[#4A90E2]/[0.02] border-l-4 border-[#4A90E2]/20 group-hover:bg-[#4A90E2]/[0.05] transition-all p-5">
                          <div className="text-sm leading-relaxed"><span className="font-semibold text-green-700">High</span> — can manage project with minimal oversight</div>
                        </TableCell>
                        <TableCell className="bg-gray-50/50 border-l-4 border-gray-300/50 group-hover:bg-gray-100/50 transition-all p-5">
                          <div className="text-sm leading-relaxed"><span className="font-semibold text-amber-700">Moderate</span> — requires direction and review</div>
                        </TableCell>
                        <TableCell className="bg-[#FF6B1A]/[0.02] border-l-4 border-[#FF6B1A]/20 group-hover:bg-[#FF6B1A]/[0.05] transition-all p-5">
                          <div className="text-sm leading-relaxed"><span className="font-semibold text-green-700">High</span> — experienced managing full proposal cycles</div>
                        </TableCell>
                      </TableRow>

                      <TableRow className="hover:bg-gray-50/50 transition-colors group">
                        <TableCell className="font-semibold text-sm text-[#0A2240] bg-gradient-to-r from-gray-50 to-gray-100 sticky left-0 z-10">
                          <div className="flex items-center gap-2">
                            <Star className="h-4 w-4 text-yellow-600 flex-shrink-0" />
                            <span>Best Fit For</span>
                          </div>
                        </TableCell>
                        <TableCell className="bg-[#4A90E2]/[0.02] border-l-4 border-[#4A90E2]/20 group-hover:bg-[#4A90E2]/[0.05] transition-all p-5">
                          <div className="text-sm leading-relaxed"><span className="font-semibold">Long-term advisor</span>; building C2C's federal strategy and pipeline</div>
                        </TableCell>
                        <TableCell className="bg-gray-50/50 border-l-4 border-gray-300/50 group-hover:bg-gray-100/50 transition-all p-5">
                          <div className="text-sm leading-relaxed"><span className="font-semibold">Support role</span> / junior analyst; data sourcing and tracking assistant</div>
                        </TableCell>
                        <TableCell className="bg-[#FF6B1A]/[0.02] border-l-4 border-[#FF6B1A]/20 group-hover:bg-[#FF6B1A]/[0.05] transition-all p-5">
                          <div className="text-sm leading-relaxed"><span className="font-semibold">Immediate impact</span> consultant; near-term bid submissions and template creation</div>
                        </TableCell>
                      </TableRow>

                      <TableRow className="hover:bg-gray-50/50 transition-colors group">
                        <TableCell className="font-semibold text-sm text-[#0A2240] bg-gradient-to-r from-gray-50 to-gray-100 sticky left-0 z-10">
                          <div className="flex items-center gap-2">
                            <TrendingUp className="h-4 w-4 text-green-600 flex-shrink-0" />
                            <span>Opportunities Created</span>
                          </div>
                        </TableCell>
                        <TableCell className="bg-[#4A90E2]/[0.02] border-l-4 border-[#4A90E2]/20 group-hover:bg-[#4A90E2]/[0.05] transition-all p-5">
                          <div className="text-sm leading-relaxed"><span className="font-semibold">Strategic pipeline</span>, CO network, compliance systems</div>
                        </TableCell>
                        <TableCell className="bg-gray-50/50 border-l-4 border-gray-300/50 group-hover:bg-gray-100/50 transition-all p-5">
                          <div className="text-sm leading-relaxed"><span className="font-semibold">Structured internal process</span>, SOP for search and filtering</div>
                        </TableCell>
                        <TableCell className="bg-[#FF6B1A]/[0.02] border-l-4 border-[#FF6B1A]/20 group-hover:bg-[#FF6B1A]/[0.05] transition-all p-5">
                          <div className="text-sm leading-relaxed"><span className="font-semibold">Tangible wins</span> — actual bid submissions and wins within first month</div>
                        </TableCell>
                      </TableRow>

                      <TableRow className="hover:bg-gray-50/50 transition-colors group">
                        <TableCell className="font-semibold text-sm text-[#0A2240] bg-gradient-to-r from-gray-50 to-gray-100 sticky left-0 z-10">
                          <div className="flex items-center gap-2">
                            <AlertTriangle className="h-4 w-4 text-red-600 flex-shrink-0" />
                            <span>Potential Risks</span>
                          </div>
                        </TableCell>
                        <TableCell className="bg-[#4A90E2]/[0.02] border-l-4 border-[#4A90E2]/20 group-hover:bg-[#4A90E2]/[0.05] transition-all p-5">
                          <div className="text-sm leading-relaxed">May be <span className="font-semibold">higher-level</span> (less hands-on for execution)</div>
                        </TableCell>
                        <TableCell className="bg-gray-50/50 border-l-4 border-gray-300/50 group-hover:bg-gray-100/50 transition-all p-5">
                          <div className="text-sm leading-relaxed"><span className="font-semibold">Limited track record</span> / newer Upwork profile; may need oversight</div>
                        </TableCell>
                        <TableCell className="bg-[#FF6B1A]/[0.02] border-l-4 border-[#FF6B1A]/20 group-hover:bg-[#FF6B1A]/[0.05] transition-all p-5">
                          <div className="text-sm leading-relaxed">May command more <span className="font-semibold">control of process</span>; ensure alignment with team pace</div>
                        </TableCell>
                      </TableRow>

                      {/* Strength Summary - Special Styling */}
                      <TableRow className="bg-green-50/50 hover:bg-green-100/50 transition-colors group border-t-2 border-green-200">
                        <TableCell className="font-bold text-sm text-green-800 bg-gradient-to-r from-green-100 to-green-50 sticky left-0 z-10">
                          <div className="flex items-center gap-2">
                            <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0" />
                            <span>Strength Summary</span>
                          </div>
                        </TableCell>
                        <TableCell className="bg-[#4A90E2]/[0.03] border-l-4 border-[#4A90E2] group-hover:bg-[#4A90E2]/[0.08] transition-all p-5">
                          <div className="text-sm leading-relaxed font-semibold text-green-800">Strategic thinker / systems builder</div>
                        </TableCell>
                        <TableCell className="bg-gray-100/70 border-l-4 border-gray-400 group-hover:bg-gray-200/70 transition-all p-5">
                          <div className="text-sm leading-relaxed font-semibold text-green-800">Process-driven / data organizer</div>
                        </TableCell>
                        <TableCell className="bg-[#FF6B1A]/[0.03] border-l-4 border-[#FF6B1A] group-hover:bg-[#FF6B1A]/[0.08] transition-all p-5">
                          <div className="text-sm leading-relaxed font-semibold text-green-800">Veteran practitioner / immediate results</div>
                        </TableCell>
                      </TableRow>

                      {/* Weakness Summary - Special Styling */}
                      <TableRow className="bg-amber-50/50 hover:bg-amber-100/50 transition-colors group">
                        <TableCell className="font-bold text-sm text-amber-800 bg-gradient-to-r from-amber-100 to-amber-50 sticky left-0 z-10">
                          <div className="flex items-center gap-2">
                            <AlertTriangle className="h-5 w-5 text-amber-600 flex-shrink-0" />
                            <span>Weakness Summary</span>
                          </div>
                        </TableCell>
                        <TableCell className="bg-[#4A90E2]/[0.03] border-l-4 border-[#4A90E2] group-hover:bg-[#4A90E2]/[0.08] transition-all p-5">
                          <div className="text-sm leading-relaxed italic text-amber-900">Longer setup before visible results</div>
                        </TableCell>
                        <TableCell className="bg-gray-100/70 border-l-4 border-gray-400 group-hover:bg-gray-200/70 transition-all p-5">
                          <div className="text-sm leading-relaxed italic text-amber-900">Limited proposal depth</div>
                        </TableCell>
                        <TableCell className="bg-[#FF6B1A]/[0.03] border-l-4 border-[#FF6B1A] group-hover:bg-[#FF6B1A]/[0.08] transition-all p-5">
                          <div className="text-sm leading-relaxed italic text-amber-900">May over-optimize toward short-term state bids vs federal growth</div>
                        </TableCell>
                      </TableRow>

                      <TableRow className="hover:bg-gray-50/50 transition-colors group border-t-2 border-gray-200">
                        <TableCell className="font-semibold text-sm text-[#0A2240] bg-gradient-to-r from-gray-50 to-gray-100 sticky left-0 z-10">
                          <div className="flex items-center gap-2">
                            <Users className="h-4 w-4 text-purple-600 flex-shrink-0" />
                            <span>Persona Type</span>
                          </div>
                        </TableCell>
                        <TableCell className="bg-[#4A90E2]/[0.02] border-l-4 border-[#4A90E2]/20 group-hover:bg-[#4A90E2]/[0.05] transition-all p-5">
                          <div className="text-sm leading-relaxed"><span className="font-bold text-[#4A90E2]">"The Strategist"</span> — bridge between leadership and systems execution</div>
                        </TableCell>
                        <TableCell className="bg-gray-50/50 border-l-4 border-gray-300/50 group-hover:bg-gray-100/50 transition-all p-5">
                          <div className="text-sm leading-relaxed"><span className="font-bold text-gray-700">"The Analyst"</span> — detail-oriented and methodical</div>
                        </TableCell>
                        <TableCell className="bg-[#FF6B1A]/[0.02] border-l-4 border-[#FF6B1A]/20 group-hover:bg-[#FF6B1A]/[0.05] transition-all p-5">
                          <div className="text-sm leading-relaxed"><span className="font-bold text-[#FF6B1A]">"The Operator"</span> — results-oriented veteran implementer</div>
                        </TableCell>
                      </TableRow>

                      {/* Client Compatibility - Highlighted */}
                      <TableRow className="bg-blue-50/50 hover:bg-blue-100/50 transition-colors group border-t-2 border-blue-200">
                        <TableCell className="font-bold text-sm text-blue-900 bg-gradient-to-r from-blue-100 to-blue-50 sticky left-0 z-10">
                          <div className="flex items-center gap-2">
                            <ThumbsUp className="h-5 w-5 text-blue-600 flex-shrink-0" />
                            <span>Client Compatibility</span>
                          </div>
                        </TableCell>
                        <TableCell className="bg-[#4A90E2]/[0.05] border-l-4 border-[#4A90E2] group-hover:bg-[#4A90E2]/[0.10] transition-all p-5">
                          <div className="text-sm leading-relaxed font-semibold text-blue-900">Excellent fit for Phil once company is ready to scale federal contracts</div>
                        </TableCell>
                        <TableCell className="bg-gray-100/70 border-l-4 border-gray-400 group-hover:bg-gray-200/70 transition-all p-5">
                          <div className="text-sm leading-relaxed font-medium text-blue-900">Useful as support for Phil & VA once process is set up</div>
                        </TableCell>
                        <TableCell className="bg-[#FF6B1A]/[0.05] border-l-4 border-[#FF6B1A] group-hover:bg-[#FF6B1A]/[0.10] transition-all p-5">
                          <div className="text-sm leading-relaxed font-semibold text-blue-900">Excellent fit immediately for hands-on execution and early wins</div>
                        </TableCell>
                      </TableRow>

                      {/* Meeting Details */}
                      <TableRow className="bg-gradient-to-r from-[#0A2240]/5 to-[#0A2240]/10 border-t-2 border-[#0A2240]/20">
                        <TableCell className="font-bold text-sm text-[#0A2240] bg-gradient-to-r from-gray-100 to-gray-50 sticky left-0 z-10">
                          <div className="flex items-center gap-2">
                            <Calendar className="h-5 w-5 text-[#FF6B1A] flex-shrink-0" />
                            <span>Meeting Details</span>
                          </div>
                        </TableCell>
                        <TableCell className="text-center bg-[#4A90E2]/[0.03] border-l-4 border-[#4A90E2] p-5">
                          <Button
                            onClick={() => handleMeetingNavigation(7)}
                            className="bg-[#4A90E2] hover:bg-[#4A90E2]/90 w-full shadow-md"
                          >
                            <Calendar className="h-4 w-4 mr-2" />
                            Harry Edelman - Meeting #7
                          </Button>
                        </TableCell>
                        <TableCell className="text-center bg-gray-100/70 border-l-4 border-gray-400 p-5">
                          <Button
                            onClick={() => handleMeetingNavigation(9)}
                            className="bg-gray-600 hover:bg-gray-700 w-full shadow-md"
                          >
                            <Calendar className="h-4 w-4 mr-2" />
                            Bertram Imo - Meeting #9
                          </Button>
                        </TableCell>
                        <TableCell className="text-center bg-[#FF6B1A]/[0.03] border-l-4 border-[#FF6B1A] p-5">
                          <Button
                            onClick={() => handleMeetingNavigation(8)}
                            className="bg-[#FF6B1A] hover:bg-[#FF6B1A]/90 w-full shadow-md"
                          >
                            <Calendar className="h-4 w-4 mr-2" />
                            David Altfeder - Meeting #8
                          </Button>
                        </TableCell>
                      </TableRow>
                    </TableBody>
                  </Table>
                </div>
              </div>

              {/* High-Level Takeaways */}
              <div className="mt-8">
                <h3 className="text-xl font-bold text-[#0A2240] mb-4 flex items-center gap-2">
                  <span>🎯</span> High-Level Takeaways
                </h3>
                
                {/* Subsection 1: Objective Assessment */}
                <Card className="mb-4">
                  <CardHeader>
                    <CardTitle className="text-lg">1. Objective Assessment</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead className="font-bold">Aspect</TableHead>
                          <TableHead className="font-bold">Best Performer</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        <TableRow>
                          <TableCell className="font-medium">Experience & Depth</TableCell>
                          <TableCell>David Altfeder</TableCell>
                        </TableRow>
                        <TableRow>
                          <TableCell className="font-medium">Process Organization</TableCell>
                          <TableCell>Bertram</TableCell>
                        </TableRow>
                        <TableRow>
                          <TableCell className="font-medium">Strategic Vision & Scalability</TableCell>
                          <TableCell>Harry Edelman</TableCell>
                        </TableRow>
                        <TableRow>
                          <TableCell className="font-medium">Immediate Impact (Short Term)</TableCell>
                          <TableCell>David Altfeder</TableCell>
                        </TableRow>
                        <TableRow>
                          <TableCell className="font-medium">Training / System Documentation</TableCell>
                          <TableCell>Bertram</TableCell>
                        </TableRow>
                        <TableRow>
                          <TableCell className="font-medium">Relationship Building / Networking</TableCell>
                          <TableCell>Harry Edelman</TableCell>
                        </TableRow>
                        <TableRow>
                          <TableCell className="font-medium">Overall Long-Term Value to C2C</TableCell>
                          <TableCell>Combine David (for execution) + Harry (for strategy) → Bertram as support</TableCell>
                        </TableRow>
                      </TableBody>
                    </Table>
                  </CardContent>
                </Card>
                
                {/* Subsection 2: Persona Alignment */}
                <Card className="mb-4">
                  <CardHeader>
                    <CardTitle className="text-lg">2. Persona Alignment</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead className="font-bold">Consultant</TableHead>
                          <TableHead className="font-bold">Work Style Persona</TableHead>
                          <TableHead className="font-bold">Ideal Role in C2C Plan</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        <TableRow>
                          <TableCell className="font-medium">Harry Edelman</TableCell>
                          <TableCell>Strategic Advisor / Capture Manager</TableCell>
                          <TableCell>Mentor for federal growth phase — guides structure and KPIs</TableCell>
                        </TableRow>
                        <TableRow>
                          <TableCell className="font-medium">Bertram</TableCell>
                          <TableCell>Analyst / Process Architect</TableCell>
                          <TableCell>Back-office assistant / data collector / VA trainer</TableCell>
                        </TableRow>
                        <TableRow>
                          <TableCell className="font-medium">David Altfeder</TableCell>
                          <TableCell>Tactical Operator / Executor</TableCell>
                          <TableCell>Hands-on consultant to deliver early bids and success stories</TableCell>
                        </TableRow>
                      </TableBody>
                    </Table>
                  </CardContent>
                </Card>
                
                {/* Subsection 3: Opportunities & Risks */}
                <Card className="mb-4">
                  <CardHeader>
                    <CardTitle className="text-lg">3. Opportunities & Risks</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <h4 className="font-semibold mb-3 text-green-700 flex items-center gap-2">
                          <CheckCircle className="h-5 w-5" />
                          Opportunities
                        </h4>
                        <ul className="space-y-2">
                          <li className="flex items-start gap-2 text-sm text-gray-700">
                            <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                            <span>Combine Harry's strategic roadmap with David's execution to achieve measurable wins fast.</span>
                          </li>
                          <li className="flex items-start gap-2 text-sm text-gray-700">
                            <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                            <span>Use Bertram to document and systemize the process for internal continuity.</span>
                          </li>
                          <li className="flex items-start gap-2 text-sm text-gray-700">
                            <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                            <span>Build a reusable bidding workflow that can be replicated across new projects.</span>
                          </li>
                        </ul>
                      </div>
                      <div>
                        <h4 className="font-semibold mb-3 text-orange-700 flex items-center gap-2">
                          <AlertTriangle className="h-5 w-5" />
                          Risks / Watch-Outs
                        </h4>
                        <ul className="space-y-2">
                          <li className="flex items-start gap-2 text-sm text-gray-700">
                            <AlertTriangle className="h-4 w-4 text-orange-600 mt-0.5 flex-shrink-0" />
                            <span>Overlap in roles if scope not defined clearly.</span>
                          </li>
                          <li className="flex items-start gap-2 text-sm text-gray-700">
                            <AlertTriangle className="h-4 w-4 text-orange-600 mt-0.5 flex-shrink-0" />
                            <span>Need to balance David's fast-track style with Harry's structured approach.</span>
                          </li>
                          <li className="flex items-start gap-2 text-sm text-gray-700">
                            <AlertTriangle className="h-4 w-4 text-orange-600 mt-0.5 flex-shrink-0" />
                            <span>Bertram may require supervision to maintain accuracy and quality.</span>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                
                {/* Subsection 4: Recommended Engagement Strategy */}
                <Card className="mb-4">
                  <CardHeader>
                    <CardTitle className="text-lg">4. Recommended Engagement Strategy</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead className="font-bold">Phase</TableHead>
                          <TableHead className="font-bold">Consultant Lead</TableHead>
                          <TableHead className="font-bold">Objective</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        <TableRow>
                          <TableCell className="font-medium">Phase 1: Discovery (Weeks 1–2)</TableCell>
                          <TableCell>David Altfeder</TableCell>
                          <TableCell>Identify 30+ state & local roofing opportunities in Florida; update Capability Statement.</TableCell>
                        </TableRow>
                        <TableRow>
                          <TableCell className="font-medium">Phase 2: Bid Preparation (Weeks 3–4)</TableCell>
                          <TableCell>David + Bertram</TableCell>
                          <TableCell>Draft 2–3 compliant bids; Bertram supports data collection and document organization.</TableCell>
                        </TableRow>
                        <TableRow>
                          <TableCell className="font-medium">Phase 3: Federal Pipeline (After Month 1)</TableCell>
                          <TableCell>Harry Edelman</TableCell>
                          <TableCell>Transition to federal strategy and relationship building with Contracting Officers.</TableCell>
                        </TableRow>
                      </TableBody>
                    </Table>
                  </CardContent>
                </Card>
                
                {/* Subsection 5: Overall Summary */}
                <Card className="bg-gradient-to-r from-[#0A2240]/5 to-[#FF6B1A]/5">
                  <CardHeader>
                    <CardTitle className="text-lg">5. Overall Summary</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <p className="text-gray-700">
                        <span className="font-bold text-[#0A2240]">David Altfeder</span> → Immediate execution and early wins.
                      </p>
                      <p className="text-gray-700">
                        <span className="font-bold text-[#0A2240]">Harry Edelman</span> → Strategic roadmap and long-term federal positioning.
                      </p>
                      <p className="text-gray-700">
                        <span className="font-bold text-[#0A2240]">Bertram</span> → Operational support for tracking and process continuity.
                      </p>
                      <div className="mt-4 p-4 bg-white rounded-lg border-l-4 border-[#FF6B1A]">
                        <p className="font-semibold text-[#0A2240]">
                          Together, they form a three-layered contracting model for C2C:
                        </p>
                        <p className="text-gray-700 mt-2">
                          Operator (David) + Analyst (Bertram) + Strategist (Harry)
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>

          </CardContent>
        </Card>

        {/* SECTION 2: SBA VETERAN RESOURCES */}
        <Card className="border-blue-500/20 shadow-lg">
          <CardHeader className="bg-gradient-to-r from-blue-700 to-red-700 text-white">
            <div className="flex items-center justify-between flex-wrap gap-4">
              <div>
                <CardTitle className="text-2xl">SBA Veteran Resources</CardTitle>
                <CardDescription className="text-blue-100">
                  Government support programs for SDVOSB-certified contractors
                </CardDescription>
              </div>
              <Badge className="bg-white/20 text-white border-white/30">
                🇺🇸 Free Resources
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="pt-6">
            
            <div className="space-y-6">
              
              {/* Organization Header */}
              <div className="flex items-start gap-4 p-4 bg-gradient-to-r from-blue-50 to-red-50 rounded-lg border-l-4 border-blue-600">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-red-600 rounded-full flex items-center justify-center flex-shrink-0">
                  <Shield className="h-8 w-8 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-[#0A2240] mb-1">
                    SBA Veterans Business Outreach Center (VBOC)
                  </h3>
                  <p className="text-sm text-gray-600">
                    Your dedicated resource for veteran-owned small business support
                  </p>
                  <Badge className="mt-2 bg-green-600 text-white">
                    Government-Funded Program
                  </Badge>
                </div>
              </div>

              {/* Description */}
              <div>
                <h4 className="font-semibold text-[#0A2240] mb-2">About the Program:</h4>
                <p className="text-gray-700 leading-relaxed">
                  The SBA Veterans Business Outreach Center provides entrepreneurial development services 
                  such as business training, counseling, and mentoring to eligible veterans, service members, 
                  and their spouses. The VBOC assists service-disabled veterans and veteran entrepreneurs 
                  in all stages of starting and growing a small business.
                </p>
              </div>

              {/* Services Grid */}
              <div>
                <h4 className="font-semibold text-[#0A2240] mb-3">Services Available:</h4>
                <div className="grid md:grid-cols-2 gap-4">
                  
                  <div className="flex items-start gap-3 p-4 bg-white rounded-lg border border-gray-200 hover:border-blue-400 transition-colors">
                    <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <FileText className="h-5 w-5 text-blue-600" />
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">Business Plan Development</p>
                      <p className="text-sm text-gray-600">Comprehensive support for creating winning business plans</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-4 bg-white rounded-lg border border-gray-200 hover:border-blue-400 transition-colors">
                    <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <DollarSign className="h-5 w-5 text-green-600" />
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">Access to Capital</p>
                      <p className="text-sm text-gray-600">Guidance on SBA loans and financing programs</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-4 bg-white rounded-lg border border-gray-200 hover:border-blue-400 transition-colors">
                    <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <Users className="h-5 w-5 text-purple-600" />
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">One-on-One Counseling</p>
                      <p className="text-sm text-gray-600">Personalized mentoring from business advisors</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-4 bg-white rounded-lg border border-gray-200 hover:border-blue-400 transition-colors">
                    <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <Award className="h-5 w-5 text-orange-600" />
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">Government Contracting Training</p>
                      <p className="text-sm text-gray-600">Workshops on federal procurement opportunities</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-4 bg-white rounded-lg border border-gray-200 hover:border-blue-400 transition-colors">
                    <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <Shield className="h-5 w-5 text-red-600" />
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">SDVOSB Certification Support</p>
                      <p className="text-sm text-gray-600">Help with certification and recertification process</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-4 bg-white rounded-lg border border-gray-200 hover:border-blue-400 transition-colors">
                    <div className="w-10 h-10 bg-teal-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <TrendingUp className="h-5 w-5 text-teal-600" />
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">Marketing & Sales Support</p>
                      <p className="text-sm text-gray-600">Strategies for growing your veteran business</p>
                    </div>
                  </div>

                </div>
              </div>

              {/* Contact Information */}
              <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
                <h4 className="font-semibold text-[#0A2240] mb-4">Contact Information:</h4>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">National Office</p>
                    <p className="font-medium text-gray-900">1-800-U-ASK-SBA (827-5722)</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Website</p>
                    <a 
                      href="https://www.sba.gov/local-assistance/resource-partners/veterans-business-outreach-center-vboc-program"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-blue-600 hover:text-blue-800 hover:underline"
                    >
                      SBA.gov/VBOC →
                    </a>
                  </div>
                </div>
                <div className="mt-4 pt-4 border-t border-gray-200">
                  <p className="text-sm text-gray-600 mb-2">Find Your Local VBOC:</p>
                  <Button 
                    variant="default"
                    className="bg-blue-600 hover:bg-blue-700"
                    onClick={() => window.open('https://www.sba.gov/local-assistance/find/?type=Veterans%20Business%20Outreach%20Center&pageNumber=1', '_blank')}
                  >
                    <MapPin className="h-4 w-4 mr-2" />
                    Locate Nearest Center
                  </Button>
                </div>
              </div>

              {/* Additional Resources */}
              <div>
                <h4 className="font-semibold text-[#0A2240] mb-3">Additional SBA Programs:</h4>
                <div className="space-y-3">
                  
                  <div className="flex items-start gap-3 p-4 bg-white rounded-lg border border-gray-200">
                    <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                    <div className="flex-1">
                      <p className="font-medium text-gray-900">SBA Surety Bond Guarantee Program</p>
                      <p className="text-sm text-gray-600 mb-2">
                        Helps SDVOSBs obtain bid, performance, and payment bonds for contracts up to $10 million
                      </p>
                      <a 
                        href="https://www.sba.gov/federal-contracting/contracting-assistance-programs/surety-bond-guarantee-program"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-blue-600 hover:underline"
                      >
                        Learn More →
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-4 bg-white rounded-lg border border-gray-200">
                    <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                    <div className="flex-1">
                      <p className="font-medium text-gray-900">Boots to Business Program</p>
                      <p className="text-sm text-gray-600 mb-2">
                        Free entrepreneurship training for transitioning service members, veterans, and military spouses
                      </p>
                      <a 
                        href="https://sbavets.force.com/s/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-blue-600 hover:underline"
                      >
                        Learn More →
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-4 bg-white rounded-lg border border-gray-200">
                    <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                    <div className="flex-1">
                      <p className="font-medium text-gray-900">SBA Learning Center</p>
                      <p className="text-sm text-gray-600 mb-2">
                        Free online courses covering business planning, marketing, financing, and government contracting
                      </p>
                      <a 
                        href="https://www.sba.gov/learning-center-plan"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-blue-600 hover:underline"
                      >
                        Access Courses →
                      </a>
                    </div>
                  </div>

                </div>
              </div>

            </div>

          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default Resources;
