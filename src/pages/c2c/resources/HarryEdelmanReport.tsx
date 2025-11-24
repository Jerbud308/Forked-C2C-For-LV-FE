import { DashboardLayout } from "@/components/c2c/DashboardLayout";
import { ProjectSection } from "@/components/c2c/ProjectSection";
import { KPICard } from "@/components/c2c/KPICard";
import { AlertBox } from "@/components/c2c/AlertBox";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { 
  FileText, TrendingUp, AlertTriangle, Target, Calendar, 
  CheckCircle2, DollarSign, MapPin, Award, ArrowLeft,
  Clock, Users, Shield, Briefcase, FileCheck, ChevronRight,
  FileDown, FileSpreadsheet
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const HarryEdelmanReport = () => {
  const navigate = useNavigate();

  return (
    <DashboardLayout activePage="resources">
      {/* Back Button */}
      <div className="mb-6">
        <Button 
          variant="outline" 
          onClick={() => navigate('/c2c/resources')}
          className="border-[#0A2240] text-[#0A2240] hover:bg-[#0A2240] hover:text-white"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Resources
        </Button>
      </div>

      {/* Hero Section */}
      <Card className="mb-8 border-2 border-[#FF6B1A] bg-gradient-to-r from-[#0A2240] to-[#0A2240]/90">
        <CardContent className="pt-8 pb-8">
          <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
            <Avatar className="h-24 w-24 border-4 border-[#FF6B1A]">
              <AvatarImage src="/src/assets/consultants/harry-edelman.webp" alt="Harry Edelman" />
              <AvatarFallback className="bg-[#FF6B1A] text-white text-2xl font-bold">HE</AvatarFallback>
            </Avatar>
            
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <h1 className="text-3xl font-bold text-white">Harry Edelman</h1>
                <Badge className="bg-[#16a34a] text-white hover:bg-[#16a34a]/90">
                  <CheckCircle2 className="h-3 w-3 mr-1" />
                  Completed
                </Badge>
              </div>
              <p className="text-[#4A90E2] text-lg mb-3">SDVOSB Strategic Advisor</p>
              <h2 className="text-xl font-semibold text-white mb-2">
                Federal Contracting Intelligence Brief & Strategic Roadmap
              </h2>
              <p className="text-white/90 text-sm mt-1">
                Based on Harry Edelman's Analysis - November 2025
              </p>
              <div className="flex flex-wrap gap-4 text-white/80 text-sm">
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4" />
                  <span>Delivered: November 2025</span>
                </div>
                <div className="flex items-center gap-2">
                  <FileText className="h-4 w-4" />
                  <span>8 Key Deliverables</span>
                </div>
              </div>
            </div>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mt-6">
            {['Market Analysis', 'SDVOSB Strategy', 'Opportunity Intelligence', 'Roadmap'].map((tag) => (
              <span 
                key={tag}
                className="px-3 py-1 bg-white/10 text-white rounded-full text-sm font-medium"
              >
                {tag}
              </span>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Supporting Documents Section */}
      <Card className="mb-8 border-2 border-[#FF6B1A] bg-gradient-to-br from-[#FF6B1A]/10 to-white">
        <CardHeader>
          <CardTitle className="text-[#0A2240] flex items-center gap-2">
            <FileText className="h-5 w-5 text-[#FF6B1A]" />
            Harry's Supporting Documents
          </CardTitle>
          <CardDescription>
            Download the comprehensive working documents that support this strategic analysis
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Detailed Review Document */}
            <Card className="border-[#0A2240]/20 hover:border-[#FF6B1A] hover:shadow-lg transition-all group cursor-pointer"
              onClick={() => window.open('/c2c/consultants/harry-edelman-detailed-review.docx', '_blank')}
            >
              <CardContent className="pt-6">
                <div className="flex items-start gap-3 mb-3">
                  <div className="p-2 rounded-lg bg-[#0A2240]/10 group-hover:bg-[#FF6B1A] transition-colors">
                    <FileText className="h-6 w-6 text-[#0A2240] group-hover:text-white transition-colors" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-bold text-[#0A2240] mb-1">Detailed Review Document</h4>
                    <p className="text-sm text-[#6b7280] mb-2">8-page comprehensive analysis</p>
                  </div>
                </div>
                <ul className="space-y-1 text-xs text-[#6b7280] mb-3">
                  <li>• Understanding Government Solicitations</li>
                  <li>• Platform warnings & best practices</li>
                  <li>• Sources Sought strategy guidance</li>
                  <li>• Detailed bid recommendations</li>
                </ul>
                <Button 
                  size="sm"
                  className="w-full bg-[#FF6B1A] hover:bg-[#FF6B1A]/90 text-white"
                  onClick={(e) => {
                    e.stopPropagation();
                    window.open('/c2c/consultants/harry-edelman-detailed-review.docx', '_blank');
                  }}
                >
                  <FileDown className="h-3 w-3 mr-2" />
                  Download DOCX
                </Button>
              </CardContent>
            </Card>

            {/* Live Opportunities Tracker */}
            <Card className="border-[#0A2240]/20 hover:border-[#FF6B1A] hover:shadow-lg transition-all group cursor-pointer"
              onClick={() => window.open('/c2c/consultants/c2c-opportunities-tracker.xlsm', '_blank')}
            >
              <CardContent className="pt-6">
                <div className="flex items-start gap-3 mb-3">
                  <div className="p-2 rounded-lg bg-[#0A2240]/10 group-hover:bg-[#16a34a] transition-colors">
                    <FileSpreadsheet className="h-6 w-6 text-[#16a34a] group-hover:text-white transition-colors" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-bold text-[#0A2240] mb-1">Live Opportunities Tracker</h4>
                    <p className="text-sm text-[#6b7280] mb-2">Excel workbook with 100+ opportunities</p>
                  </div>
                </div>
                <ul className="space-y-1 text-xs text-[#6b7280] mb-3">
                  <li>• 100+ filtered federal opportunities</li>
                  <li>• Response dates & contract values</li>
                  <li>• Sortable by NAICS, location, value</li>
                  <li>• Live tracking capabilities</li>
                </ul>
                <Button 
                  size="sm"
                  className="w-full bg-[#16a34a] hover:bg-[#16a34a]/90 text-white"
                  onClick={(e) => {
                    e.stopPropagation();
                    window.open('/c2c/consultants/c2c-opportunities-tracker.xlsm', '_blank');
                  }}
                >
                  <FileDown className="h-3 w-3 mr-2" />
                  Download XLSM
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Important Note */}
          <div className="mt-4 p-3 bg-[#f59e0b]/10 rounded-lg border-l-4 border-[#f59e0b]">
            <p className="text-sm text-[#1f2937]">
              <strong className="text-[#f59e0b]">📊 Excel Note:</strong> The opportunities tracker (.xlsm) contains macros for advanced filtering. 
              Enable macros in Excel to access full functionality. All data is safe and sourced from SAM.gov.
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Executive Snapshot */}
      <ProjectSection title="Executive Snapshot" icon={TrendingUp}>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
          <KPICard
            title="Active Opportunities"
            value="168"
            subtitle="SDVOSB Set-Asides (786 total across all set-aside types)"
            subtitle2="Filtered for realistic timelines"
            icon={<Target className="h-5 w-5" />}
          />
          <KPICard
            title="Combined Value"
            value="$125-150M"
            subtitle="Across all NAICS codes"
            icon={<DollarSign className="h-5 w-5" />}
            trendText="Substantial market"
            trendDirection="up"
          />
          <KPICard
            title="SDVOSB Set-Asides"
            value="168"
            subtitle="Opportunities filtered for realistic timelines"
            icon={<Award className="h-5 w-5" />}
            trendText="Substantial volume"
            trendDirection="up"
          />
          <KPICard
            title="Urgent Actions"
            value="15+"
            subtitle="Close in next 30 days"
            icon={<Clock className="h-5 w-5" />}
            trendText="Immediate focus"
            trendDirection="neutral"
          />
        </div>

        <Card className="mb-4 border-[#4A90E2] border-2">
          <CardHeader className="bg-[#4A90E2]/10">
            <CardTitle className="text-[#0A2240] text-lg flex items-center gap-2">
              <FileText className="h-5 w-5" />
              Data Source & Methodology
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-4">
            <p className="text-[#1f2937]">
              Opportunities sourced from <strong>SAM.gov</strong> across all 7 registered NAICS codes. 
              Manually filtered to exclude expired opportunities and those with submission deadlines &lt;30 days. 
              Pre-solicitations and Sources Sought notices included for early positioning.
            </p>
          </CardContent>
        </Card>

        <AlertBox
          severity="success"
          icon="✅"
          title="Your Competitive Position"
          items={[
            "SDVOSB Certification provides 30-40% competitive advantage",
            "Win Probability on SDVOSB Set-Asides: 80-85%",
            "Statutory preference on VA contracts"
          ]}
        />

        <div className="mt-4 p-4 bg-[#0A2240]/5 rounded-lg border-l-4 border-[#FF6B1A]">
          <h3 className="font-bold text-[#0A2240] mb-2">Recommended Focus</h3>
          <p className="text-[#1f2937]">
            VA Medical Centers (statutory preference for veterans) - Win Probability: <strong>80-85%</strong> on SDVOSB Set-Asides
          </p>
        </div>
      </ProjectSection>

      {/* Top 3 Recommended First Bids */}
      <ProjectSection title="Harry's Top 3 Recommended First Bids" icon={Target}>
        <p className="text-[#1f2937] mb-6 font-semibold">Ranked by Ideal Starter Potential</p>
        
        <Accordion type="single" collapsible className="space-y-4">
          {/* Opportunity #1 */}
          <AccordionItem value="item-1" className="border-2 border-[#16a34a] rounded-lg px-4">
            <AccordionTrigger className="hover:no-underline">
              <div className="flex items-center gap-3">
                <Badge className="bg-[#16a34a] text-white text-lg px-3 py-1">1</Badge>
                <div className="text-left">
                  <h4 className="font-bold text-[#0A2240]">36C25026B0015 - Expand B330 Staff Parking Lot</h4>
                  <div className="flex flex-wrap gap-3 text-sm text-[#6b7280] mt-1">
                    <span>💰 $250K-$500K</span>
                    <span>🎯 100% SDVOSB Set-Aside</span>
                    <span>📍 Dayton VA Medical Center (OH)</span>
                    <span>📅 90-day Period of Performance</span>
                  </div>
                </div>
              </div>
            </AccordionTrigger>
            <AccordionContent className="pt-4">
              <div className="space-y-4">
                <AlertBox
                  severity="success"
                  icon="⭐"
                  title="WHY IT'S IDEAL"
                  items={[
                    "Straightforward scope (grading, gravel, parking blocks)",
                    "Low technical risk - perfect first bid",
                    "Validates bonding/SAM workflows",
                    "Tests pricing templates on real opportunity",
                    "Best first bid to build federal credentials"
                  ]}
                />
              </div>
            </AccordionContent>
          </AccordionItem>

          {/* Opportunity #2 */}
          <AccordionItem value="item-2" className="border-2 border-[#4A90E2] rounded-lg px-4">
            <AccordionTrigger className="hover:no-underline">
              <div className="flex items-center gap-3">
                <Badge className="bg-[#4A90E2] text-white text-lg px-3 py-1">2</Badge>
                <div className="text-left">
                  <h4 className="font-bold text-[#0A2240]">36C25026B0016 - Relocate Infusion Clinic and Hemo Offices</h4>
                  <div className="flex flex-wrap gap-3 text-sm text-[#6b7280] mt-1">
                    <span>💰 $1M-$5M</span>
                    <span>🎯 100% SDVOSB Set-Aside</span>
                    <span>📍 Cincinnati VA Medical Center (OH)</span>
                  </div>
                </div>
              </div>
            </AccordionTrigger>
            <AccordionContent className="pt-4">
              <div className="space-y-4">
                <AlertBox
                  severity="info"
                  icon="⭐"
                  title="WHY IT'S NEXT"
                  items={[
                    "Full-range general renovation (MEP, abatement)",
                    "Demonstrates full-service capability",
                    "Same NCO-10 contracting region as #1",
                    "Build relationship with same contracting office",
                    "Higher value builds bonding capacity"
                  ]}
                />
              </div>
            </AccordionContent>
          </AccordionItem>

          {/* Opportunity #3 */}
          <AccordionItem value="item-3" className="border-2 border-[#f59e0b] rounded-lg px-4">
            <AccordionTrigger className="hover:no-underline">
              <div className="flex items-center gap-3">
                <Badge className="bg-[#f59e0b] text-white text-lg px-3 py-1">3</Badge>
                <div className="text-left">
                  <h4 className="font-bold text-[#0A2240]">36C25026B0003 - Repair and Replace Doors</h4>
                  <div className="flex flex-wrap gap-3 text-sm text-[#6b7280] mt-1">
                    <span>💰 $500K-$1M</span>
                    <span>🎯 100% SDVOSB Set-Aside</span>
                    <span>📍 Cincinnati VA Medical Center (OH) / Fort Thomas KY campus</span>
                  </div>
                </div>
              </div>
            </AccordionTrigger>
            <AccordionContent className="pt-4">
              <div className="space-y-4">
                <AlertBox
                  severity="info"
                  icon="⭐"
                  title="WHY IT FITS"
                  items={[
                    "Moderate size, manageable complexity",
                    "Repetitive work packages well-suited to subcontractor coordination",
                    "Builds past-performance depth with same contracting office",
                    "Demonstrates consistent delivery capability"
                  ]}
                />
              </div>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </ProjectSection>

      {/* Additional State-Level Opportunities */}
      <ProjectSection title="Additional State-Level Opportunities" icon={MapPin}>
        <Card className="border-2 border-[#f59e0b]">
          <CardHeader className="bg-[#f59e0b]/10">
            <CardTitle className="text-[#0A2240] flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-[#f59e0b]" />
              Pennsylvania School Districts
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-4">
            <AlertBox
              severity="info"
              icon="📋"
              title="IMPORTANT: Subcontractor Lists Required"
              items={["These solicitations require subcontractor lists WITH proposal submission per B-14"]}
            />
            
            <div className="mt-4 space-y-4">
              <Card className="border-[#e5e7eb]">
                <CardContent className="pt-4">
                  <h4 className="font-bold text-[#0A2240] mb-2">West Chester Area School District - East Bradford Elementary Roof</h4>
                  <div className="flex flex-wrap gap-4 text-sm text-[#1f2937] mb-2">
                    <span>💰 <strong>$925K</strong></span>
                    <span>📅 Close: <strong className="text-[#dc2626]">Nov 25</strong></span>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-[#e5e7eb]">
                <CardContent className="pt-4">
                  <h4 className="font-bold text-[#0A2240] mb-2">Shikellamy School District - Administration Building Roof Replacement</h4>
                  <div className="flex flex-wrap gap-4 text-sm text-[#1f2937] mb-2">
                    <span>💰 <strong>$800K</strong></span>
                    <span>📅 Close: <strong className="text-[#dc2626]">Dec 9</strong></span>
                  </div>
                </CardContent>
              </Card>
            </div>
          </CardContent>
        </Card>
      </ProjectSection>

      {/* Opportunity Breakdown */}
      <ProjectSection title="Opportunity Breakdown by Value" icon={DollarSign}>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-[#0A2240] text-white">
                <th className="p-3 text-left">Contract Range</th>
                <th className="p-3 text-left"># of Opportunities</th>
                <th className="p-3 text-left">Strategic Fit</th>
                <th className="p-3 text-left">Assessment</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-[#e5e7eb]">
                <td className="p-3 font-semibold">$25K-$100K</td>
                <td className="p-3">12</td>
                <td className="p-3">⭐</td>
                <td className="p-3 text-[#1f2937]">Credential Builders</td>
              </tr>
              <tr className="border-b border-[#e5e7eb] bg-[#16a34a]/10">
                <td className="p-3 font-semibold">$100K-$300K</td>
                <td className="p-3 font-bold">TBD</td>
                <td className="p-3">⭐⭐⭐</td>
                <td className="p-3 font-bold text-[#16a34a]">PHASE 1 TARGET - Ideal for current capacity</td>
              </tr>
              <tr className="border-b border-[#e5e7eb]">
                <td className="p-3 font-semibold">$300K-$750K</td>
                <td className="p-3 font-bold">TBD</td>
                <td className="p-3">⭐⭐</td>
                <td className="p-3 text-[#1f2937]">PHASE 2 SCALE - After first wins</td>
              </tr>
              <tr className="border-b border-[#e5e7eb]">
                <td className="p-3 font-semibold">$750K-$2M</td>
                <td className="p-3">6</td>
                <td className="p-3">⭐</td>
                <td className="p-3 text-[#1f2937]">PHASE 3 STRETCH - Need bonding increase</td>
              </tr>
              <tr>
                <td className="p-3 font-semibold">$2M+ IDIQs</td>
                <td className="p-3">2</td>
                <td className="p-3">⭐</td>
                <td className="p-3 text-[#1f2937]">Future State - Year 2+ target</td>
              </tr>
            </tbody>
          </table>
        </div>
      </ProjectSection>

      {/* Geographic Intelligence */}
      <ProjectSection title="Geographic Intelligence" icon={MapPin}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card className="border-[#e5e7eb]">
            <CardHeader className="bg-[#0A2240]/5">
              <CardTitle className="text-[#0A2240]">Highest Opportunity Density</CardTitle>
            </CardHeader>
            <CardContent className="pt-4">
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-[#1f2937]">California</span>
                  <Badge className="bg-[#6b7280] text-white">19 opportunities (27%)</Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-[#1f2937] font-bold">Florida ⭐</span>
                  <Badge className="bg-[#FF6B1A] text-white">8 opportunities - HOME STATE</Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-[#1f2937]">Texas</span>
                  <Badge className="bg-[#6b7280] text-white">4 opportunities</Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-[#1f2937] font-bold">SE Corridor (FL/GA/NC)</span>
                  <Badge className="bg-[#16a34a] text-white">13 opportunities</Badge>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-[#FF6B1A] border-2">
            <CardHeader className="bg-[#FF6B1A]/10">
              <CardTitle className="text-[#0A2240]">Strategic Recommendation</CardTitle>
            </CardHeader>
            <CardContent className="pt-4">
              <h4 className="font-bold text-[#0A2240] mb-3">Focus on Southeast Region</h4>
              <p className="text-[#1f2937] mb-3">3-hour drive radius strategy:</p>
              <ul className="space-y-2 text-[#1f2937]">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-5 w-5 text-[#16a34a] flex-shrink-0 mt-0.5" />
                  <span>Minimize travel costs = better margins</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-5 w-5 text-[#16a34a] flex-shrink-0 mt-0.5" />
                  <span>Easier site visit attendance = higher win rates</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-5 w-5 text-[#16a34a] flex-shrink-0 mt-0.5" />
                  <span>Better project oversight = stronger performance</span>
                </li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </ProjectSection>

      {/* Subcontracting Alert */}
      <Card className="mb-8 border-2 border-[#dc2626] bg-[#dc2626]/5">
        <CardHeader className="bg-[#dc2626]/10">
          <CardTitle className="text-[#dc2626] text-xl flex items-center gap-2">
            <AlertTriangle className="h-6 w-6" />
            ⚠️ SUBCONTRACTING ALERT
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-4">
          <p className="text-[#1f2937] text-base leading-relaxed">
            If pursuing <strong>"bid anywhere, subcontract locally"</strong> strategy: Establish teaming agreements 
            with trusted subcontractors <strong>BEFORE submitting bids</strong>. Many solicitations (like Florida 
            state contracts) <strong>require subcontractor lists WITH proposal submission</strong>. Negotiations 
            take time - don't delay until after bid selection.
          </p>
        </CardContent>
      </Card>

      {/* Critical Readiness Gaps */}
      <ProjectSection title="Critical Readiness Gaps - Must Resolve Immediately" icon={AlertTriangle}>
        <AlertBox
          severity="urgent"
          icon="⚠️"
          title="URGENT ACTION REQUIRED"
          items={["These gaps must be resolved before bidding on federal opportunities"]}
        />

        <div className="space-y-6 mt-6">
          <Card className="border-2 border-[#dc2626]">
            <CardHeader className="bg-[#dc2626]/10">
              <CardTitle className="text-[#dc2626] flex items-center gap-2">
                <AlertTriangle className="h-5 w-5" />
                Gap #1: NAICS Code Registration Problem
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-4">
              <div className="space-y-3">
                <div className="flex items-start gap-2">
                  <span className="text-[#dc2626] text-xl">❌</span>
                  <p className="text-[#1f2937]">Only 1 roofing opportunity appeared in search</p>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-[#dc2626] text-xl">❌</span>
                  <p className="text-[#1f2937]">Missing opportunities due to incomplete NAICS registration</p>
                </div>
                <div className="bg-[#16a34a]/10 p-4 rounded-lg mt-3">
                  <h5 className="font-bold text-[#16a34a] mb-2">✅ Action Required: Register These NAICS Codes TODAY</h5>
                  <ul className="space-y-1 text-[#1f2937]">
                    <li>• <strong>238160</strong> - Roofing Contractors (YOUR PRIMARY CODE)</li>
                    <li>• <strong>562910</strong> - Remediation Services (YOUR CORE TRADE)</li>
                    <li>• <strong>238310</strong> - Drywall/Insulation</li>
                    <li>• <strong>236220</strong> - Commercial Construction (You have this)</li>
                    <li>• <strong>238210</strong> - Electrical (If you do electrical work)</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-2 border-[#f59e0b]">
            <CardHeader className="bg-[#f59e0b]/10">
              <CardTitle className="text-[#f59e0b] flex items-center gap-2">
                <Shield className="h-5 w-5" />
                Gap #2: Bonding Capacity Verification
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-4">
              <div className="space-y-3">
                <p className="text-[#1f2937]">
                  <strong>Unknown:</strong> Current bonding capacity for $500K-$5M projects
                </p>
                <p className="text-[#1f2937]">
                  <strong>Impact:</strong> Without bonding proof, you cannot bid contracts &gt;$100K
                </p>
                <div className="bg-[#16a34a]/10 p-4 rounded-lg">
                  <h5 className="font-bold text-[#16a34a] mb-2">✅ Action Required</h5>
                  <p className="text-[#1f2937]">Contact surety company TODAY for Letter of Intent</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-2 border-[#f59e0b]">
            <CardHeader className="bg-[#f59e0b]/10">
              <CardTitle className="text-[#f59e0b] flex items-center gap-2">
                <FileCheck className="h-5 w-5" />
                Gap #3: SAM.gov/VetCert Expiration Risk
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-4">
              <div className="space-y-3">
                <p className="text-[#1f2937]">
                  <strong>Unknown:</strong> When does your SAM.gov registration expire?
                </p>
                <AlertBox
                  severity="urgent"
                  icon="🚨"
                  title="Critical"
                  items={["If expired during evaluation = automatic disqualification"]}
                />
                <div className="bg-[#16a34a]/10 p-4 rounded-lg">
                  <h5 className="font-bold text-[#16a34a] mb-2">✅ Action Required</h5>
                  <p className="text-[#1f2937]">Verify expiration is &gt;90 days from now</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </ProjectSection>

      {/* 30-60-90 Day Roadmap */}
      <ProjectSection title="30-60-90 Day Implementation Roadmap" icon={Calendar}>
        <div className="space-y-6">
          {/* Next 7 Days */}
          <Card className="border-2 border-[#dc2626]">
            <CardHeader className="bg-[#dc2626]/10">
              <CardTitle className="text-[#dc2626]">NEXT 7 DAYS - Foundation</CardTitle>
            </CardHeader>
            <CardContent className="pt-4">
              <div className="space-y-4">
                <div>
                  <h5 className="font-bold text-[#0A2240] mb-2">Day 1-3:</h5>
                  <ul className="space-y-2">
                    <li className="flex items-start gap-2">
                      <input type="checkbox" className="mt-1" />
                      <span className="text-[#1f2937]">Day 1: Focus on Ohio/Cincinnati VA facilities (NCO-10 region) for relationship building</span>
                    </li>
                    {['Verify SAM.gov active (check expiration date)', 'Confirm SBA VetCert shows "Verified and Visible"', 'Add missing NAICS codes to SAM.gov registration'].map((item, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <input type="checkbox" className="mt-1" />
                        <span className="text-[#1f2937]">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h5 className="font-bold text-[#0A2240] mb-2">Day 4-7:</h5>
                  <ul className="space-y-2">
                    {[
                      'Contact surety company - request bonding capacity letter', 
                      'Select 2-3 target opportunities from top 3 list', 
                      'Download solicitation packages for review', 
                      'Register for mandatory site visits',
                      'Respond to pre-solicitations and Sources Sought notices to build CO name recognition'
                    ].map((item, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <input type="checkbox" className="mt-1" />
                        <span className="text-[#1f2937]">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Weeks 2-4 */}
          <Card className="border-2 border-[#f59e0b]">
            <CardHeader className="bg-[#f59e0b]/10">
              <CardTitle className="text-[#f59e0b]">WEEKS 2-4 - Preparation</CardTitle>
            </CardHeader>
            <CardContent className="pt-4">
              <ul className="space-y-2">
                {['Attend all mandatory site visits', 'Document FWC Florida Fish & Wildlife project for past performance', 'Request client reference letter from FWC project manager', 'Create Past Performance Questionnaire (PPQ) templates', 'Develop capability statement (federal format)'].map((item, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <input type="checkbox" className="mt-1" />
                    <span className="text-[#1f2937]">{item}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          {/* Weeks 5-8 */}
          <Card className="border-2 border-[#4A90E2]">
            <CardHeader className="bg-[#4A90E2]/10">
              <CardTitle className="text-[#4A90E2]">WEEKS 5-8 - Execution</CardTitle>
            </CardHeader>
            <CardContent className="pt-4">
              <ul className="space-y-2">
                {['Submit bids on 2-3 selected opportunities', 'Build federal proposal template library', 'Network with VA Office of Small Business Programs', 'Identify teaming partners for larger opportunities'].map((item, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <input type="checkbox" className="mt-1" />
                    <span className="text-[#1f2937]">{item}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          {/* Weeks 9-12 */}
          <Card className="border-2 border-[#16a34a]">
            <CardHeader className="bg-[#16a34a]/10">
              <CardTitle className="text-[#16a34a]">WEEKS 9-12 - Optimization</CardTitle>
            </CardHeader>
            <CardContent className="pt-4">
              <ul className="space-y-2">
                {['Request debriefings on any losses', 'Execute first contract win (if awarded)', 'Apply lessons learned to next bid cycle', 'Pursue IDIQ opportunities'].map((item, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <input type="checkbox" className="mt-1" />
                    <span className="text-[#1f2937]">{item}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>
      </ProjectSection>

      {/* Understanding Opportunity Types */}
      <ProjectSection title="Understanding Opportunity Types" icon={FileText}>
        <Accordion type="single" collapsible className="space-y-3">
          <AccordionItem value="pre-solicitation" className="border-2 border-[#e5e7eb] rounded-lg px-4">
            <AccordionTrigger className="hover:no-underline">
              <div className="flex items-center gap-3">
                <Badge className="bg-[#4A90E2] text-white">Pre-Solicitation</Badge>
                <span className="font-semibold text-[#0A2240]">Respond BEFORE formal RFP</span>
              </div>
            </AccordionTrigger>
            <AccordionContent className="pt-4">
              <p className="text-[#1f2937]">
                Shape requirements and build Contracting Officer (CO) relationships before the formal solicitation is released. 
                This is your opportunity to influence the final RFP and establish name recognition.
              </p>
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="sources-sought" className="border-2 border-[#e5e7eb] rounded-lg px-4">
            <AccordionTrigger className="hover:no-underline">
              <div className="flex items-center gap-3">
                <Badge className="bg-[#16a34a] text-white">Sources Sought Notice</Badge>
                <span className="font-semibold text-[#0A2240]">Early positioning opportunity</span>
              </div>
            </AccordionTrigger>
            <AccordionContent className="pt-4">
              <p className="text-[#1f2937]">
                Signals upcoming opportunities before formal solicitation. Responding demonstrates capability and 
                interest, positioning you favorably when the actual RFP is released.
              </p>
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="rfp" className="border-2 border-[#e5e7eb] rounded-lg px-4">
            <AccordionTrigger className="hover:no-underline">
              <div className="flex items-center gap-3">
                <Badge className="bg-[#f59e0b] text-white">RFP (Request for Proposal)</Badge>
                <span className="font-semibold text-[#0A2240]">Formal detailed technical and pricing proposals</span>
              </div>
            </AccordionTrigger>
            <AccordionContent className="pt-4">
              <p className="text-[#1f2937]">
                The formal solicitation requiring comprehensive technical approach, management plan, past performance, 
                and detailed pricing. Most time-intensive response type.
              </p>
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="rfq" className="border-2 border-[#e5e7eb] rounded-lg px-4">
            <AccordionTrigger className="hover:no-underline">
              <div className="flex items-center gap-3">
                <Badge className="bg-[#6b7280] text-white">RFQ (Request for Quotation)</Badge>
                <span className="font-semibold text-[#0A2240]">Simplified pricing for readily available services</span>
              </div>
            </AccordionTrigger>
            <AccordionContent className="pt-4">
              <p className="text-[#1f2937]">
                Streamlined process for well-defined, commodity-type services. Less complex than RFPs, focused 
                primarily on pricing and delivery timeline.
              </p>
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="combined" className="border-2 border-[#e5e7eb] rounded-lg px-4">
            <AccordionTrigger className="hover:no-underline">
              <div className="flex items-center gap-3">
                <Badge className="bg-[#9333ea] text-white">Combined Synopsis/Solicitation</Badge>
                <span className="font-semibold text-[#0A2240]">Streamlined announcement + solicitation</span>
              </div>
            </AccordionTrigger>
            <AccordionContent className="pt-4">
              <p className="text-[#1f2937]">
                Merges the public announcement with the formal solicitation for efficiency. All information 
                released at once - no separate pre-solicitation phase.
              </p>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </ProjectSection>

      {/* Expert Strategic Insights */}
      <ProjectSection title="Expert Strategic Insights" icon={Users}>
        <h3 className="text-xl font-bold text-[#0A2240] mb-4">Harry Edelman's Top Recommendations</h3>
        
        <div className="space-y-4">
          {[
            {
              title: "1. VA Healthcare System First",
              content: [
                "Statutory preference: 38 U.S.C. 8127 mandates VA award to SDVOSBs",
                "More forgiving of first-time federal contractors",
                "Accepts state/local past performance (your FWC project counts!)",
                "Long-term relationship potential (recurring maintenance)"
              ]
            },
            {
              title: "2. Start Small, Scale Smart",
              content: [
                "Phase 1 (Months 1-6): Win 2-3 contracts at $100K-$300K",
                "Phase 2 (Months 7-12): Scale to $300K-$750K range",
                "Phase 3 (Year 2): Pursue IDIQ contracts with $1M+ task orders",
                "Each success builds bonding capacity for next tier"
              ]
            },
            {
              title: "3. IDIQ Contracts = Your Golden Ticket",
              content: [
                "Compete ONCE, win work for 5-9 years",
                "Task orders issued without re-competing",
                "Predictable pipeline for workforce planning",
                "Bonding gets easier with each successful task order"
              ]
            },
            {
              title: "4. Geographic Concentration Strategy",
              content: [
                "Focus Southeast region (FL/GA/NC)",
                "Lower mobilization costs = better margins",
                "Easier site visit attendance = higher win rates",
                "Better project oversight = stronger past performance"
              ]
            },
            {
              title: "5. Build Your Federal Proposal Library NOW",
              content: [
                "First federal proposal: 120-160 hours",
                "With library: 40-60 hours for similar work",
                "ROI: After 3rd proposal, library pays for itself",
                "Update after each project completion"
              ]
            },
            {
              title: "6. Small Business Set-Asides = Volume Opportunity",
              content: [
                "While SDVOSB set-asides (168) are your competitive advantage, don't ignore Total Small Business Set-Asides (786 total opportunities)",
                "Examples: W912DW25R0008 and SPRBL126R0002 for remediation work where SDVOSB competition is limited",
                "Broader pool means more shots on goal",
                "Your SDVOSB status still provides preference even on general Small Business set-asides"
              ]
            }
          ].map((insight, idx) => (
            <Card key={idx} className="border-[#e5e7eb]">
              <CardContent className="pt-4">
                <h4 className="font-bold text-[#0A2240] mb-2">{insight.title}</h4>
                <ul className="space-y-1">
                  {insight.content.map((item, i) => (
                    <li key={i} className="flex items-start gap-2 text-[#1f2937]">
                      <ChevronRight className="h-4 w-4 text-[#FF6B1A] flex-shrink-0 mt-1" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </ProjectSection>

      {/* Realistic Financial Expectations */}
      <ProjectSection title="Realistic Financial Expectations" icon={DollarSign}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card className="border-[#e5e7eb]">
            <CardHeader>
              <CardTitle className="text-[#0A2240]">Win Rate Reality Check</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div>
                  <p className="text-[#1f2937]">First-time federal contractors: <strong>10-20% win rate</strong></p>
                </div>
                <div>
                  <p className="text-[#16a34a] font-bold">With SDVOSB on set-asides: 40-60% win rate</p>
                </div>
                <div className="bg-[#4A90E2]/10 p-3 rounded-lg">
                  <p className="text-[#1f2937]"><strong>What this means:</strong> Bid 10 opportunities, expect to win 2-4</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-[#e5e7eb]">
            <CardHeader>
              <CardTitle className="text-[#0A2240]">Phased Growth Strategy</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3 text-[#1f2937]">
                <div>
                  <h5 className="font-bold text-[#16a34a]">Phase 1 (Months 1-6):</h5>
                  <p>Win 2-3 contracts at $100K-$300K range</p>
                </div>
                <div>
                  <h5 className="font-bold text-[#4A90E2]">Phase 2 (Months 7-12):</h5>
                  <p>Scale to $300K-$750K range</p>
                </div>
                <div>
                  <h5 className="font-bold text-[#f59e0b]">Phase 3 (Year 2):</h5>
                  <p>Pursue IDIQ contracts with $1M+ task orders</p>
                </div>
                <div className="bg-[#FF6B1A]/10 p-3 rounded-lg mt-3">
                  <p className="font-bold text-[#0A2240]">Each success builds bonding capacity and past performance for next tier</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-[#e5e7eb]">
            <CardHeader>
              <CardTitle className="text-[#0A2240]">Cost Per Bid</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2 text-[#1f2937]">
                <p>Small opportunity (&lt;$250K): <strong>$5,000-$10,000</strong></p>
                <p>Medium opportunity ($250K-$1M): <strong>$10,000-$20,000</strong></p>
                <p>Large opportunity (&gt;$1M): <strong>$20,000-$40,000</strong></p>
                <p>IDIQ competition: <strong>$40,000-$80,000</strong></p>
                <div className="bg-[#FF6B1A]/10 p-3 rounded-lg mt-3">
                  <p className="font-bold">Budget for Year 1: $50K-$75K in proposal development costs</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-[#e5e7eb]">
            <CardHeader>
              <CardTitle className="text-[#0A2240]">Cash Flow Reality</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-[#1f2937]">
                <li>• Federal payment terms: Net 30 days (reality: 45-60 days)</li>
                <li>• Retainage: 10% held until final completion</li>
                <li>• Disputed amounts: 90+ days to resolve</li>
                <li className="font-bold text-[#dc2626]">• You must finance work for 60-90 days</li>
              </ul>
              <div className="bg-[#f59e0b]/10 p-3 rounded-lg mt-3">
                <p className="font-bold text-[#0A2240]">Recommendation: Keep federal work &lt;30% of total revenue in Year 1</p>
              </div>
            </CardContent>
          </Card>

          <Card className="border-[#e5e7eb]">
            <CardHeader>
              <CardTitle className="text-[#0A2240]">Timeline to First Win</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2 text-[#1f2937]">
                <p><strong className="text-[#16a34a]">Measured Approach (Recommended):</strong> 9-12 months</p>
                <p><strong>Aggressive Approach:</strong> 6-9 months</p>
                <p><strong>Exploratory Approach:</strong> 12-18 months</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </ProjectSection>

      {/* Bottom Line */}
      <Card className="border-2 border-[#0A2240] bg-gradient-to-r from-[#0A2240]/5 to-white">
        <CardHeader className="border-b-2 border-[#FF6B1A]">
          <CardTitle className="text-2xl text-[#0A2240] flex items-center gap-2">
            <Target className="h-6 w-6" />
            Bottom Line
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-bold text-[#16a34a] mb-3 flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5" />
                The Good News
              </h4>
              <ul className="space-y-2 text-[#1f2937]">
                <li>✅ You have $125-150M in active opportunities</li>
                <li>✅ Your SDVOSB status is worth 30-40% competitive advantage</li>
                <li>✅ The pipeline is real and substantial</li>
                <li>✅ VA contracts provide easiest entry point</li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-[#f59e0b] mb-3 flex items-center gap-2">
                <AlertTriangle className="h-5 w-5" />
                The Reality Check
              </h4>
              <ul className="space-y-2 text-[#1f2937]">
                <li>⚠️ 80% of first-time bidders get rejected for admin reasons</li>
                <li>⚠️ You need 3-6 months of prep before you're competitive</li>
                <li>⚠️ Federal contracting is a marathon, not a sprint</li>
                <li>⚠️ Win rates are 10-20% initially, 40-60% on SDVOSB set-asides</li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-[#4A90E2] mb-3 flex items-center gap-2">
                <DollarSign className="h-5 w-5" />
                The Investment
              </h4>
              <ul className="space-y-2 text-[#1f2937]">
                <li>⏱️ Time: 3-6 months of focused business development</li>
                <li>💰 Money: $50K-$75K in proposal development (Year 1)</li>
                <li>🕐 Patience: 12-18 months before significant revenue</li>
                <li>🎯 Payoff: Predictable pipeline, higher margins, growth</li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-[#FF6B1A] mb-3 flex items-center gap-2">
                <Award className="h-5 w-5" />
                Your Competitive Edge
              </h4>
              <ul className="space-y-2 text-[#1f2937]">
                <li>🏆 SDVOSB certification = legal preference on VA contracts</li>
                <li>📋 Florida Fish & Wildlife project = credible past performance</li>
                <li>📍 Southeast location = geographic advantage on VA facilities</li>
                <li>🎯 Company size = competitive pricing and agile execution</li>
              </ul>
            </div>
          </div>

          <div className="mt-6 p-4 bg-[#0A2240] text-white rounded-lg">
            <h4 className="font-bold text-xl mb-2">RECOMMENDATION</h4>
            <p className="mb-2">
              Pursue federal contracting using <strong>Path B (Measured Approach)</strong>, focusing exclusively on 
              VA SDVOSB set-asides in the $100K-$500K range within the Southeast region.
            </p>
            <p>
              Target your first win within 9-12 months, then leverage for IDIQ opportunities. This represents a 
              balanced risk/reward profile that builds federal capability without overextending resources.
            </p>
          </div>

          <div className="mt-4 p-4 bg-[#FF6B1A]/10 rounded-lg border-l-4 border-[#FF6B1A]">
            <p className="text-[#0A2240] font-bold text-lg italic">
              "The question isn't whether you CAN succeed. The question is whether you're willing to invest 
              the time, money, and patience to do it RIGHT."
            </p>
            <p className="text-[#6b7280] mt-2">— Harry Edelman, SDVOSB Strategic Advisor</p>
          </div>
        </CardContent>
      </Card>

      {/* Related Resources */}
      <Card className="mt-8 border-[#0A2240]">
        <CardHeader className="bg-[#0A2240]/5">
          <CardTitle className="text-[#0A2240]">Related Resources</CardTitle>
        </CardHeader>
        <CardContent className="pt-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Button 
              variant="outline" 
              className="justify-start border-[#0A2240] text-[#0A2240] hover:bg-[#0A2240] hover:text-white"
              onClick={() => navigate('/c2c/resources#consultants')}
            >
              <Users className="mr-2 h-4 w-4" />
              View All Consultants
            </Button>
            <Button 
              variant="outline" 
              className="justify-start border-[#0A2240] text-[#0A2240] hover:bg-[#0A2240] hover:text-white"
              onClick={() => navigate('/c2c/meetings')}
            >
              <Briefcase className="mr-2 h-4 w-4" />
              Project Meetings
            </Button>
            <Button 
              variant="outline" 
              className="justify-start border-[#0A2240] text-[#0A2240] hover:bg-[#0A2240] hover:text-white"
              onClick={() => navigate('/c2c/bid')}
            >
              <Target className="mr-2 h-4 w-4" />
              Active Opportunities
            </Button>
            <Button 
              variant="outline" 
              className="justify-start border-[#0A2240] text-[#0A2240] hover:bg-[#0A2240] hover:text-white"
              onClick={() => navigate('/c2c/status')}
            >
              <FileCheck className="mr-2 h-4 w-4" />
              Status Tracking
            </Button>
          </div>
        </CardContent>
      </Card>
    </DashboardLayout>
  );
};

export default HarryEdelmanReport;
