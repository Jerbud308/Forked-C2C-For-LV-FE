import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { ArrowLeft, Download, CheckCircle, Target, Calendar, Filter, FileText, Workflow, Clock, Award, FileDown } from 'lucide-react';
import { Link } from 'react-router-dom';
import davidPhoto from '@/assets/consultants/david-altfeder.webp';

const DavidAltfederReport = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Header */}
      <div className="bg-[#4A90E2] text-white py-8 px-4 shadow-lg">
        <div className="container mx-auto max-w-6xl">
          <Link to="/c2c/resources" className="inline-flex items-center text-white/90 hover:text-white mb-4 transition-colors">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Resources
          </Link>
          
          <div className="flex flex-col md:flex-row items-start md:items-center gap-6 mt-4">
            <Avatar className="w-24 h-24 border-4 border-white shadow-xl">
              <AvatarImage src={davidPhoto} alt="David Altfeder" />
              <AvatarFallback>DA</AvatarFallback>
            </Avatar>
            
            <div className="flex-1">
              <Badge className="mb-2 bg-white text-[#4A90E2]">Completed - November 2025</Badge>
              <h1 className="text-3xl md:text-4xl font-bold mb-2">
                SDVOSB Bidding Process Playbook
              </h1>
              <p className="text-xl text-white/90 mb-1">David Altfeder</p>
              <p className="text-white/80">Government Contracts Consultant</p>
            </div>
            
            <Button 
              asChild
              variant="secondary"
              size="lg"
              className="bg-white text-[#4A90E2] hover:bg-white/90"
            >
              <a href="/c2c/consultants/david-altfeder-playbook.pdf" download>
                <Download className="w-5 h-5 mr-2" />
                Download Full Report
              </a>
            </Button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto max-w-6xl px-4 py-8">
        {/* Executive Summary */}
        <Card className="mb-8 border-l-4 border-l-[#4A90E2]">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-2xl">
              <FileText className="w-6 h-6 text-[#4A90E2]" />
              Executive Summary
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-lg text-muted-foreground leading-relaxed">
              This comprehensive playbook provides C2C Restoration with a tactical framework to transform from "certified" to "actively bidding and winning" government contracts. The deliverable includes a proven 5-phase bid management lifecycle, decision-making matrices, daily workflows, and a 4-week action plan to submit your first competitive proposals.
            </p>
            
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <h3 className="font-semibold text-blue-900 mb-2">Key Objective</h3>
              <p className="text-blue-800">
                Enable C2C to confidently identify, evaluate, and submit high-quality bids for state and local opportunities worth $100K-$2M in the restoration, environmental services, and roofing sectors.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Supporting Documents Section */}
        <Card className="mb-8 border-2 border-[#FF6B1A] bg-gradient-to-br from-[#FF6B1A]/10 to-white">
          <CardHeader>
            <CardTitle className="text-[#0A2240] flex items-center gap-2">
              <FileText className="h-5 w-5 text-[#FF6B1A]" />
              David's Supporting Documents
            </CardTitle>
            <CardDescription>
              Download the complete playbook with frameworks, templates, and action plans
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Card className="border-[#0A2240]/20 hover:border-[#FF6B1A] hover:shadow-lg transition-all group cursor-pointer"
              onClick={() => window.open('/c2c/consultants/david-altfeder-playbook.pdf', '_blank')}
            >
              <CardContent className="pt-6">
                <div className="flex items-start gap-3 mb-3">
                  <div className="p-2 rounded-lg bg-[#0A2240]/10 group-hover:bg-[#FF6B1A] transition-colors">
                    <FileText className="h-6 w-6 text-[#0A2240] group-hover:text-white transition-colors" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-bold text-[#0A2240] mb-1">Complete SDVOSB Bidding Process Playbook</h4>
                    <p className="text-sm text-[#6b7280] mb-2">9-page comprehensive framework (PDF)</p>
                  </div>
                </div>
                <ul className="space-y-1 text-xs text-[#6b7280] mb-3">
                  <li>• 5-Phase Bid Management Lifecycle</li>
                  <li>• Go/No-Go Decision Matrix Template</li>
                  <li>• 7-Day Proposal Production Timeline</li>
                  <li>• Daily Discovery & Filtering Workflow</li>
                  <li>• 4-Week Action Plan with Milestones</li>
                  <li>• Opportunity Pipeline Tracker Template</li>
                </ul>
                <Button 
                  size="sm"
                  className="w-full bg-[#FF6B1A] hover:bg-[#FF6B1A]/90 text-white"
                  onClick={(e) => {
                    e.stopPropagation();
                    window.open('/c2c/consultants/david-altfeder-playbook.pdf', '_blank');
                  }}
                >
                  <FileDown className="h-3 w-3 mr-2" />
                  Download Complete Playbook PDF
                </Button>
              </CardContent>
            </Card>

            {/* Context Note */}
            <div className="mt-4 p-3 bg-[#4A90E2]/10 rounded-lg border-l-4 border-[#4A90E2]">
              <p className="text-sm text-[#1f2937]">
                <strong className="text-[#4A90E2]">💼 Strategic Context:</strong> This playbook complements Harry Edelman's Intelligence Brief (109 opportunities identified). 
                Together, these deliverables provide both strategic market intelligence and tactical execution frameworks for C2C's federal contracting journey.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* The 5-Phase Framework */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-2xl">
              <Workflow className="w-6 h-6 text-[#4A90E2]" />
              The 5-Phase Bid Management Lifecycle
            </CardTitle>
            <CardDescription>
              A systematic approach to opportunity management from discovery to award
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Phase 1 */}
            <div className="bg-green-50 border-l-4 border-green-500 rounded-lg p-6">
              <div className="flex items-start gap-3 mb-4">
                <div className="bg-green-500 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold flex-shrink-0">
                  1
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-green-900 mb-2">Foundation: Bid-Ready Sprint</h3>
                  <p className="text-green-800 mb-3">
                    <strong>Timeline:</strong> 1-week sprint (complete before pursuing any opportunities)
                  </p>
                </div>
              </div>
              
              <div className="space-y-3 ml-11">
                <div>
                  <h4 className="font-semibold text-green-900 mb-2">Showstopper Prerequisites:</h4>
                  <ul className="space-y-1 text-green-800">
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 mt-1 flex-shrink-0" />
                      <span><strong>Capability Statement:</strong> 2-page PDF showcasing core competencies, certifications, and past performance</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 mt-1 flex-shrink-0" />
                      <span><strong>Past Performance Portfolio:</strong> 3-5 detailed case studies with photos, metrics, and references</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 mt-1 flex-shrink-0" />
                      <span><strong>Bonding Capacity Letter:</strong> Surety confirmation showing your bonding limit</span>
                    </li>
                  </ul>
                </div>
                
                <div>
                  <h4 className="font-semibold text-green-900 mb-2">Build Reusable Bid Library:</h4>
                  <ul className="space-y-1 text-green-800">
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 mt-1 flex-shrink-0" />
                      <span>Company overview narrative</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 mt-1 flex-shrink-0" />
                      <span>Standard technical approach templates</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 mt-1 flex-shrink-0" />
                      <span>Safety plan and quality control procedures</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Phase 2 */}
            <div className="bg-blue-50 border-l-4 border-blue-500 rounded-lg p-6">
              <div className="flex items-start gap-3 mb-4">
                <div className="bg-blue-500 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold flex-shrink-0">
                  2
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-blue-900 mb-2">Discovery & Filtering: Daily 15-Minute Ritual</h3>
                  <p className="text-blue-800 mb-3">
                    <strong>Frequency:</strong> Every business day at the same time
                  </p>
                </div>
              </div>
              
              <div className="space-y-3 ml-11">
                <div>
                  <h4 className="font-semibold text-blue-900 mb-2">Where to Look:</h4>
                  <ul className="space-y-1 text-blue-800">
                    <li className="flex items-start gap-2">
                      <Filter className="w-4 h-4 mt-1 flex-shrink-0" />
                      <span><strong>GovExpert:</strong> Filter by NAICS 238160, 562910, 238910, 236220</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Filter className="w-4 h-4 mt-1 flex-shrink-0" />
                      <span><strong>BidNet Direct:</strong> Florida state/county/city solicitations</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Filter className="w-4 h-4 mt-1 flex-shrink-0" />
                      <span><strong>SAM.gov:</strong> Federal opportunities as secondary source</span>
                    </li>
                  </ul>
                </div>
                
                <div>
                  <h4 className="font-semibold text-blue-900 mb-2">Tagging System:</h4>
                  <div className="flex flex-wrap gap-2">
                    <Badge className="bg-red-500">🔥 Hot - Deep dive today</Badge>
                    <Badge className="bg-yellow-500">👀 Monitor - Watch for updates</Badge>
                    <Badge className="bg-gray-500">📦 Archive - Not a fit</Badge>
                  </div>
                </div>
              </div>
            </div>

            {/* Phase 3 */}
            <div className="bg-yellow-50 border-l-4 border-yellow-500 rounded-lg p-6">
              <div className="flex items-start gap-3 mb-4">
                <div className="bg-yellow-500 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold flex-shrink-0">
                  3
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-yellow-900 mb-2">Go/No-Go Decision: 30-Minute Analysis</h3>
                  <p className="text-yellow-800 mb-3">
                    <strong>Rule:</strong> Pursue bids with 5+ Green criteria and zero Red criteria
                  </p>
                </div>
              </div>
              
              <div className="space-y-3 ml-11">
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse text-sm">
                    <thead>
                      <tr className="bg-yellow-200">
                        <th className="border border-yellow-300 px-3 py-2 text-left text-yellow-900">Criteria</th>
                        <th className="border border-yellow-300 px-3 py-2 text-left text-yellow-900">Green (Go)</th>
                        <th className="border border-yellow-300 px-3 py-2 text-left text-yellow-900">Yellow (Caution)</th>
                        <th className="border border-yellow-300 px-3 py-2 text-left text-yellow-900">Red (No-Go)</th>
                      </tr>
                    </thead>
                    <tbody className="bg-white">
                      <tr>
                        <td className="border border-yellow-300 px-3 py-2 font-semibold">Set-Aside</td>
                        <td className="border border-yellow-300 px-3 py-2">SDVOSB, VOSB</td>
                        <td className="border border-yellow-300 px-3 py-2">Small Business</td>
                        <td className="border border-yellow-300 px-3 py-2">Unrestricted</td>
                      </tr>
                      <tr>
                        <td className="border border-yellow-300 px-3 py-2 font-semibold">NAICS Match</td>
                        <td className="border border-yellow-300 px-3 py-2">Exact match</td>
                        <td className="border border-yellow-300 px-3 py-2">Related code</td>
                        <td className="border border-yellow-300 px-3 py-2">Unrelated</td>
                      </tr>
                      <tr>
                        <td className="border border-yellow-300 px-3 py-2 font-semibold">Geography</td>
                        <td className="border border-yellow-300 px-3 py-2">South Florida</td>
                        <td className="border border-yellow-300 px-3 py-2">Statewide FL</td>
                        <td className="border border-yellow-300 px-3 py-2">Out of state</td>
                      </tr>
                      <tr>
                        <td className="border border-yellow-300 px-3 py-2 font-semibold">Value</td>
                        <td className="border border-yellow-300 px-3 py-2">$100K-$2M</td>
                        <td className="border border-yellow-300 px-3 py-2">$50K-$100K or $2M-$5M</td>
                        <td className="border border-yellow-300 px-3 py-2">&lt;$50K or &gt;$5M</td>
                      </tr>
                      <tr>
                        <td className="border border-yellow-300 px-3 py-2 font-semibold">Timeline</td>
                        <td className="border border-yellow-300 px-3 py-2">14+ days</td>
                        <td className="border border-yellow-300 px-3 py-2">7-14 days</td>
                        <td className="border border-yellow-300 px-3 py-2">&lt;7 days</td>
                      </tr>
                      <tr>
                        <td className="border border-yellow-300 px-3 py-2 font-semibold">Bonding</td>
                        <td className="border border-yellow-300 px-3 py-2">Within capacity</td>
                        <td className="border border-yellow-300 px-3 py-2">Near limit</td>
                        <td className="border border-yellow-300 px-3 py-2">Exceeds capacity</td>
                      </tr>
                      <tr>
                        <td className="border border-yellow-300 px-3 py-2 font-semibold">Past Performance</td>
                        <td className="border border-yellow-300 px-3 py-2">Have 2+ examples</td>
                        <td className="border border-yellow-300 px-3 py-2">Have 1 example</td>
                        <td className="border border-yellow-300 px-3 py-2">No examples</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            {/* Phase 4 */}
            <div className="bg-purple-50 border-l-4 border-purple-500 rounded-lg p-6">
              <div className="flex items-start gap-3 mb-4">
                <div className="bg-purple-500 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold flex-shrink-0">
                  4
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-purple-900 mb-2">Proposal Production: 7-Day Sprint</h3>
                  <p className="text-purple-800 mb-3">
                    <strong>Goal:</strong> Submit 24 hours before deadline (never last minute)
                  </p>
                </div>
              </div>
              
              <div className="space-y-3 ml-11">
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse text-sm">
                    <thead>
                      <tr className="bg-purple-200">
                        <th className="border border-purple-300 px-3 py-2 text-left text-purple-900">Day</th>
                        <th className="border border-purple-300 px-3 py-2 text-left text-purple-900">Activities</th>
                        <th className="border border-purple-300 px-3 py-2 text-left text-purple-900">Time</th>
                      </tr>
                    </thead>
                    <tbody className="bg-white">
                      <tr>
                        <td className="border border-purple-300 px-3 py-2 font-semibold">Day 0-1</td>
                        <td className="border border-purple-300 px-3 py-2">Bid Shred & Compliance Matrix - Extract all requirements</td>
                        <td className="border border-purple-300 px-3 py-2">3 hours</td>
                      </tr>
                      <tr>
                        <td className="border border-purple-300 px-3 py-2 font-semibold">Day 2-3</td>
                        <td className="border border-purple-300 px-3 py-2">Plug reusable assets from Bid Library (capability statement, case studies)</td>
                        <td className="border border-purple-300 px-3 py-2">4 hours</td>
                      </tr>
                      <tr>
                        <td className="border border-purple-300 px-3 py-2 font-semibold">Day 4-5</td>
                        <td className="border border-purple-300 px-3 py-2">Pricing & wage verification (Davis-Bacon if applicable)</td>
                        <td className="border border-purple-300 px-3 py-2">6 hours</td>
                      </tr>
                      <tr>
                        <td className="border border-purple-300 px-3 py-2 font-semibold">Day 6</td>
                        <td className="border border-purple-300 px-3 py-2">Technical narrative & project approach customization</td>
                        <td className="border border-purple-300 px-3 py-2">8 hours</td>
                      </tr>
                      <tr>
                        <td className="border border-purple-300 px-3 py-2 font-semibold">Day 7</td>
                        <td className="border border-purple-300 px-3 py-2">Final review, compliance check, submit 24 hrs early</td>
                        <td className="border border-purple-300 px-3 py-2">3 hours</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            {/* Phase 5 */}
            <div className="bg-orange-50 border-l-4 border-orange-500 rounded-lg p-6">
              <div className="flex items-start gap-3 mb-4">
                <div className="bg-orange-500 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold flex-shrink-0">
                  5
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-orange-900 mb-2">Post-Submission Lifecycle</h3>
                  <p className="text-orange-800 mb-3">
                    <strong>Duration:</strong> From submission to award announcement (typically 30-90 days)
                  </p>
                </div>
              </div>
              
              <div className="space-y-3 ml-11">
                <ul className="space-y-2 text-orange-800">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 mt-1 flex-shrink-0" />
                    <span><strong>Monitor for Q&A periods:</strong> Set calendar alerts for question deadlines</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 mt-1 flex-shrink-0" />
                    <span><strong>Track addenda:</strong> Check portal daily for amendments or clarifications</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 mt-1 flex-shrink-0" />
                    <span><strong>Request debriefs:</strong> Whether you win or lose, ask for feedback on your proposal</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 mt-1 flex-shrink-0" />
                    <span><strong>Update Bid Library:</strong> Incorporate lessons learned and improve reusable content</span>
                  </li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* 4-Week Action Plan */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-2xl">
              <Calendar className="w-6 h-6 text-[#4A90E2]" />
              4-Week Action Plan
            </CardTitle>
            <CardDescription>
              Your roadmap from Foundation to first bid submission
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="bg-gradient-to-r from-blue-50 to-blue-100 border border-blue-200 rounded-lg p-4">
                <div className="flex items-center gap-2 mb-2">
                  <Clock className="w-5 h-5 text-blue-600" />
                  <h3 className="font-bold text-blue-900">Week 1: Foundation Sprint</h3>
                </div>
                <ul className="space-y-1 text-blue-800 ml-7">
                  <li>• Finalize Capability Statement (2-page PDF)</li>
                  <li>• Document 3 past performance case studies with photos and metrics</li>
                  <li>• Secure bonding capacity letter from surety</li>
                  <li>• Build Bid Library v1.0 with company overview and technical templates</li>
                </ul>
              </div>

              <div className="bg-gradient-to-r from-green-50 to-green-100 border border-green-200 rounded-lg p-4">
                <div className="flex items-center gap-2 mb-2">
                  <Target className="w-5 h-5 text-green-600" />
                  <h3 className="font-bold text-green-900">Week 2: First Bid Sprint</h3>
                </div>
                <ul className="space-y-1 text-green-800 ml-7">
                  <li>• Start daily 15-minute discovery ritual (GovExpert + BidNet Direct)</li>
                  <li>• Identify 1 "Go" bid using decision matrix</li>
                  <li>• Begin 7-day proposal sprint</li>
                  <li>• Set up opportunity pipeline tracker</li>
                </ul>
              </div>

              <div className="bg-gradient-to-r from-purple-50 to-purple-100 border border-purple-200 rounded-lg p-4">
                <div className="flex items-center gap-2 mb-2">
                  <Award className="w-5 h-5 text-purple-600" />
                  <h3 className="font-bold text-purple-900">Week 3: Submit & Expand</h3>
                </div>
                <ul className="space-y-1 text-purple-800 ml-7">
                  <li>• Submit first proposal (24 hours before deadline)</li>
                  <li>• Continue daily discovery - identify 1-2 new opportunities</li>
                  <li>• Begin federal marketing (agency introductions, capability statement distribution)</li>
                  <li>• Schedule debrief request for first bid</li>
                </ul>
              </div>

              <div className="bg-gradient-to-r from-orange-50 to-orange-100 border border-orange-200 rounded-lg p-4">
                <div className="flex items-center gap-2 mb-2">
                  <Workflow className="w-5 h-5 text-orange-600" />
                  <h3 className="font-bold text-orange-900">Week 4: Pipeline Management</h3>
                </div>
                <ul className="space-y-1 text-orange-800 ml-7">
                  <li>• Maintain 3-5 "Hot" opportunities in pipeline at all times</li>
                  <li>• Begin second proposal sprint on highest-priority opportunity</li>
                  <li>• Update Bid Library with lessons learned from first bid</li>
                  <li>• Review automation roadmap and identify quick wins</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Automation Roadmap */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-2xl">
              <Workflow className="w-6 h-6 text-[#4A90E2]" />
              Automation Roadmap
            </CardTitle>
            <CardDescription>
              Leverage EverPeak AI's capabilities to scale your bidding operations
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="bg-blue-50 border-l-4 border-blue-500 rounded-lg p-4">
              <h3 className="font-semibold text-blue-900 mb-2">Phase 1: Automated Discovery (Immediate)</h3>
              <ul className="space-y-1 text-blue-800">
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 mt-1 flex-shrink-0" />
                  <span>Daily email digest of new opportunities matching your NAICS codes</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 mt-1 flex-shrink-0" />
                  <span>Automated tagging based on initial filtering criteria</span>
                </li>
              </ul>
            </div>

            <div className="bg-green-50 border-l-4 border-green-500 rounded-lg p-4">
              <h3 className="font-semibold text-green-900 mb-2">Phase 2: Decision Support (30 days)</h3>
              <ul className="space-y-1 text-green-800">
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 mt-1 flex-shrink-0" />
                  <span>Automated Go/No-Go scoring using decision matrix</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 mt-1 flex-shrink-0" />
                  <span>AI-powered bid shred and compliance matrix generation</span>
                </li>
              </ul>
            </div>

            <div className="bg-purple-50 border-l-4 border-purple-500 rounded-lg p-4">
              <h3 className="font-semibold text-purple-900 mb-2">Phase 3: Proposal Acceleration (60 days)</h3>
              <ul className="space-y-1 text-purple-800">
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 mt-1 flex-shrink-0" />
                  <span>Smart Bid Library with AI-assisted content retrieval</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 mt-1 flex-shrink-0" />
                  <span>First-draft technical narratives customized to solicitation language</span>
                </li>
              </ul>
            </div>

            <div className="bg-orange-50 border-l-4 border-orange-500 rounded-lg p-4">
              <h3 className="font-semibold text-orange-900 mb-2">Phase 4: Full Pipeline Management (90 days)</h3>
              <ul className="space-y-1 text-orange-800">
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 mt-1 flex-shrink-0" />
                  <span>Automated addenda monitoring and notifications</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 mt-1 flex-shrink-0" />
                  <span>Win/loss tracking and performance analytics dashboard</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 mt-1 flex-shrink-0" />
                  <span>Automated debrief request submissions</span>
                </li>
              </ul>
            </div>
          </CardContent>
        </Card>

        {/* Key Deliverables Summary */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-2xl">
              <CheckCircle className="w-6 h-6 text-[#4A90E2]" />
              Key Deliverables Included
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                <span className="text-sm">5-Phase Bid Management Lifecycle Framework</span>
              </div>
              <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                <span className="text-sm">Bid-Ready Sprint & Showstopper Prerequisites</span>
              </div>
              <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                <span className="text-sm">Go/No-Go Decision Matrix & Filtering System</span>
              </div>
              <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                <span className="text-sm">7-Day Proposal Production Timeline</span>
              </div>
              <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                <span className="text-sm">Daily Discovery & Filtering Workflow</span>
              </div>
              <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                <span className="text-sm">Opportunity Pipeline Tracker Template</span>
              </div>
              <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                <span className="text-sm">Post-Submission Lifecycle Management</span>
              </div>
              <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                <span className="text-sm">Automation Roadmap & 4-Week Action Plan</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default DavidAltfederReport;
