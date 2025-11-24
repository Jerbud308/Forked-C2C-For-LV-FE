import { useEffect } from 'react';
import { DashboardLayout } from '@/components/c2c/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { 
  FileDown, 
  Printer, 
  Home, 
  Recycle, 
  Hammer, 
  Wrench, 
  Shield, 
  Globe, 
  Zap, 
  CheckCircle,
  ExternalLink,
  MapPin,
  Phone,
  Mail
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const CapabilityStatement = () => {
  const navigate = useNavigate();

  useEffect(() => {
    document.title = "Capability Statement | C2C Restoration";
  }, []);

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadPrimer = () => {
    window.open('/c2c/documents/capability-statement-primer.pdf', '_blank');
  };

  const handleOpenGoogleDoc = () => {
    window.open('https://docs.google.com/document/d/1dWqAZSwsdZbzFLPJqrcIA2l7mv9jPLNCw1_Ul9gBIRo/edit?tab=t.0#heading=h.wleebpskzii7', '_blank');
  };

  const coreCompetencies = [
    {
      id: 'roofing',
      title: 'Emergency Roofing & Restoration',
      icon: Home,
      description: 'Commercial and institutional roofing repair, replacement, and emergency response for storm damage, natural disasters, and facility maintenance. Specialized in rapid mobilization for FEMA and disaster recovery operations.',
      capabilities: [
        'Commercial & institutional roofing systems',
        'Emergency storm damage response',
        'FEMA disaster recovery operations',
        'Facility maintenance programs',
        'Rapid mobilization capabilities'
      ]
    },
    {
      id: 'remediation',
      title: 'Environmental Remediation',
      icon: Recycle,
      description: 'Comprehensive hazardous material abatement including asbestos removal, mold remediation, lead paint abatement, and environmental cleanup services. Certified to handle sensitive federal facilities requiring specialized safety protocols.',
      capabilities: [
        'Asbestos removal & abatement',
        'Mold remediation services',
        'Lead paint abatement',
        'Environmental cleanup',
        'Federal facility safety protocols'
      ]
    },
    {
      id: 'demolition',
      title: 'Site Preparation & Demolition',
      icon: Hammer,
      description: 'Complete demolition services, site clearing, debris removal, and preparation for new construction or renovation projects. Experienced in selective demolition for facility upgrades and infrastructure modernization.',
      capabilities: [
        'Complete structural demolition',
        'Selective demolition services',
        'Site clearing & preparation',
        'Debris removal & disposal',
        'Infrastructure modernization'
      ]
    },
    {
      id: 'construction',
      title: 'General Construction Services',
      icon: Wrench,
      description: 'Commercial building construction, drywall installation, electrical systems, flooring, painting, and residential remodeling for government housing and facility improvement projects.',
      capabilities: [
        'Commercial building construction',
        'Drywall & insulation installation',
        'Electrical systems',
        'Flooring installation',
        'Government housing remodeling'
      ]
    }
  ];

  const differentiators = [
    {
      title: 'SDVOSB Certification Advantage',
      icon: Shield,
      description: 'Newly certified in October 2025, providing federal agencies access to qualified SDVOSB set-aside opportunities while meeting small business goals and veteran employment initiatives.'
    },
    {
      title: 'Nationwide Capability with Local Expertise',
      icon: Globe,
      description: 'Prime contractor model enables bidding on contracts in all 50 states while subcontracting to local, specialized firms ensuring regional expertise and rapid response times.'
    },
    {
      title: 'Emergency Mobilization',
      icon: Zap,
      description: 'Disaster response registry qualification and established vendor networks enable rapid mobilization for time-sensitive emergency restoration and remediation projects.'
    },
    {
      title: 'Compliance-Focused Operations',
      icon: CheckCircle,
      description: 'Veteran leadership ensures mission-oriented approach to safety, documentation, and regulatory compliance critical for federal contracting success.'
    }
  ];

  const primaryNAICS = [
    { code: '236220', name: 'Commercial and Institutional Building Construction' },
    { code: '238160', name: 'Roofing Contractors' },
    { code: '562910', name: 'Remediation Services' }
  ];

  const secondaryNAICS = [
    { code: '236118', name: 'Residential Remodelers' },
    { code: '238210', name: 'Electrical Contractors and Wiring Installation' },
    { code: '238310', name: 'Drywall and Insulation Contractors' },
    { code: '238330', name: 'Flooring Contractors' }
  ];

  return (
    <DashboardLayout activePage="capabilitystatement">
      <div className="max-w-7xl mx-auto space-y-6 print:space-y-4">
        {/* Header with Action Buttons */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 no-print">
          <div>
            <h1 className="text-3xl font-bold text-[#0A2240]">Capability Statement</h1>
            <p className="text-gray-600 mt-1">C2C Restoration LLC - Federal Contracting Profile</p>
          </div>
          <div className="flex gap-2">
            <Button onClick={handleOpenGoogleDoc} className="gap-2 bg-[#FF6B1A] hover:bg-[#FF6B1A]/90 text-white">
              <ExternalLink className="h-4 w-4" />
              Capability Statement Google Doc
            </Button>
            <Button onClick={handleDownloadPrimer} className="gap-2 bg-[#0A2240] hover:bg-[#0A2240]/90 text-white">
              <FileDown className="h-4 w-4" />
              Download Primer
            </Button>
            <Button onClick={handlePrint} className="gap-2 bg-[#FF6B1A] hover:bg-[#FF6B1A]/90 text-white">
              <Printer className="h-4 w-4" />
              Print / Save PDF
            </Button>
          </div>
        </div>

        {/* Company Header */}
        <Card className="bg-gradient-to-br from-[#0A2240] to-[#0A2240]/90 text-white print:bg-[#0A2240]">
          <CardContent className="p-8">
            <div className="flex flex-col md:flex-row justify-between items-start gap-6">
              <div className="flex-1">
                <h2 className="text-3xl font-bold mb-2">C2C RESTORATION LLC</h2>
                <div className="space-y-1 text-white/90">
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4" />
                    <span>5305 NW 108th Ave, Sunrise, Florida 33351</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone className="h-4 w-4" />
                    <span>Phone: 844-4-C2CDRY</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Mail className="h-4 w-4" />
                    <span>support@c2crestore.com</span>
                  </div>
                  <p className="mt-3">Blake Harkcom, Owner | Phil Wright, Partner</p>
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <Badge className="bg-[#FF6B1A] hover:bg-[#FF6B1A]/90 text-white border-0 px-4 py-2 text-sm">
                  SDVOSB Certified
                </Badge>
                <Badge className="bg-white text-[#0A2240] hover:bg-white/90 border-0 px-4 py-2 text-sm">
                  VBE Certified
                </Badge>
                <Badge className="bg-[#FF6B1A]/20 text-white border border-[#FF6B1A] px-4 py-2 text-sm">
                  October 2025
                </Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Company Overview */}
        <Card>
          <CardHeader className="bg-[#0A2240] text-white">
            <CardTitle className="flex items-center gap-2">
              <Shield className="h-6 w-6" />
              Company Overview
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <p className="text-gray-700 leading-relaxed">
              C2C Restoration LLC is a Service-Disabled Veteran-Owned Small Business (SDVOSB) specializing in roofing, remediation, restoration, and demolition services for federal, state, and local government agencies. Certified in October 2025, we provide mission-critical infrastructure solutions with veteran leadership committed to excellence, safety, and compliance. Operating as a prime contractor nationwide, we leverage strategic subcontracting partnerships to deliver quality services across all 50 states.
            </p>
            <div className="flex gap-3 mt-4">
              <Badge variant="secondary" className="bg-green-100 text-green-800 border-0">
                Nationwide Coverage
              </Badge>
              <Badge variant="secondary" className="bg-blue-100 text-blue-800 border-0">
                Veteran Leadership
              </Badge>
              <Badge variant="secondary" className="bg-purple-100 text-purple-800 border-0">
                Prime Contractor
              </Badge>
            </div>
          </CardContent>
        </Card>

        {/* Core Competencies */}
        <Card>
          <CardHeader className="bg-[#0A2240] text-white">
            <CardTitle>Core Competencies</CardTitle>
          </CardHeader>
          <CardContent className="p-6 space-y-4">
            {coreCompetencies.map((competency) => {
              const Icon = competency.icon;
              
              return (
                <Card key={competency.id} className="border-l-4 border-l-[#FF6B1A] hover:shadow-md transition-shadow">
                  <CardHeader>
                    <div className="flex items-center gap-3">
                      <div className="bg-[#FF6B1A] p-2 rounded-lg">
                        <Icon className="h-5 w-5 text-white" />
                      </div>
                      <CardTitle className="text-lg">{competency.title}</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-700 mb-4">{competency.description}</p>
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <h4 className="font-semibold text-sm text-[#0A2240] mb-2">Key Capabilities:</h4>
                      <ul className="space-y-1">
                        {competency.capabilities.map((cap, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-sm text-gray-700">
                            <CheckCircle className="h-4 w-4 text-[#FF6B1A] mt-0.5 flex-shrink-0" />
                            <span>{cap}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </CardContent>
        </Card>

        {/* Past Performance */}
        <Card>
          <CardHeader className="bg-[#0A2240] text-white">
            <CardTitle>Past Performance</CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <div className="bg-[#FF6B1A] p-3 rounded-lg">
                  <Wrench className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-[#0A2240] mb-1">Private Sector Experience</h3>
                  <p className="text-gray-700">Over four years of commercial roofing, restoration, and remediation services throughout Florida, demonstrating proven capability in emergency response, project management, and subcontractor coordination.</p>
                  <Badge variant="secondary" className="mt-2 bg-blue-100 text-blue-800 border-0">4+ Years</Badge>
                </div>
              </div>

              <Separator />

              <div className="flex items-start gap-4">
                <div className="bg-[#FF6B1A] p-3 rounded-lg">
                  <Zap className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-[#0A2240] mb-1">Disaster Response Qualified</h3>
                  <p className="text-gray-700">Registered in the federal disaster response registry, positioned to respond rapidly to emergency contracting needs following natural disasters and crisis situations.</p>
                  <Badge variant="secondary" className="mt-2 bg-green-100 text-green-800 border-0">Registry Qualified</Badge>
                </div>
              </div>

              <Separator />

              <div className="flex items-start gap-4">
                <div className="bg-[#FF6B1A] p-3 rounded-lg">
                  <Globe className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-[#0A2240] mb-1">Subcontractor Network</h3>
                  <p className="text-gray-700">Established relationships with licensed contractors nationwide enabling efficient project execution in any geographic location without infrastructure delays.</p>
                  <Badge variant="secondary" className="mt-2 bg-purple-100 text-purple-800 border-0">Nationwide Network</Badge>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Differentiators */}
        <Card>
          <CardHeader className="bg-[#0A2240] text-white">
            <CardTitle>Differentiators</CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <div className="grid md:grid-cols-2 gap-4">
              {differentiators.map((diff, idx) => {
                const Icon = diff.icon;
                return (
                  <Card key={idx} className="border-2 border-gray-200 hover:border-[#FF6B1A] transition-colors hover:shadow-md">
                    <CardContent className="p-6">
                      <div className="flex items-start gap-3">
                        <div className="bg-[#FF6B1A] p-2 rounded-lg">
                          <Icon className="h-5 w-5 text-white" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-[#0A2240] mb-2">{diff.title}</h3>
                          <p className="text-sm text-gray-700">{diff.description}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Company Data */}
        <Card>
          <CardHeader className="bg-[#0A2240] text-white">
            <CardTitle>Company Data</CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h3 className="font-semibold text-[#0A2240] mb-3">Registration Information</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between py-2 border-b">
                    <span className="text-gray-600">UEI:</span>
                    <span className="font-mono font-semibold">GKNVW6XL2K65</span>
                  </div>
                  <div className="flex justify-between py-2 border-b">
                    <span className="text-gray-600">CAGE Code:</span>
                    <span className="font-mono font-semibold">0ZPA2</span>
                  </div>
                  <div className="flex justify-between py-2 border-b">
                    <span className="text-gray-600">Entity Start Date:</span>
                    <span className="font-semibold">June 14, 2021</span>
                  </div>
                  <div className="flex justify-between py-2 border-b">
                    <span className="text-gray-600">SAM.gov Status:</span>
                    <Badge className="bg-green-100 text-green-800 border-0">Active</Badge>
                  </div>
                  <div className="flex justify-between py-2 border-b">
                    <span className="text-gray-600">Registration Valid Through:</span>
                    <span className="font-semibold">February 12, 2026</span>
                  </div>
                  <div className="flex justify-between py-2">
                    <span className="text-gray-600">Payment Methods:</span>
                    <span className="font-semibold">Credit Cards/P-Cards</span>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="font-semibold text-[#0A2240] mb-3">Certifications</h3>
                <div className="space-y-2">
                  <Badge className="w-full justify-start bg-[#FF6B1A] text-white border-0 py-2">
                    <Shield className="h-4 w-4 mr-2" />
                    Service-Disabled Veteran-Owned Small Business (SDVOSB)
                  </Badge>
                  <Badge className="w-full justify-start bg-blue-600 text-white border-0 py-2">
                    <Shield className="h-4 w-4 mr-2" />
                    Veteran Business Enterprise (VBE)
                  </Badge>
                  <Badge className="w-full justify-start bg-purple-600 text-white border-0 py-2">
                    <CheckCircle className="h-4 w-4 mr-2" />
                    Self-Certified Small Disadvantaged Business
                  </Badge>
                  <Badge className="w-full justify-start bg-green-600 text-white border-0 py-2">
                    <Zap className="h-4 w-4 mr-2" />
                    Disaster Response Registry Qualified
                  </Badge>
                </div>

                <div className="mt-4 p-3 bg-gray-50 rounded-lg">
                  <p className="text-xs text-gray-600">
                    <strong>Bonding:</strong> Available upon request for specific project requirements
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* NAICS Codes */}
        <Card>
          <CardHeader className="bg-[#0A2240] text-white">
            <CardTitle>NAICS Codes</CardTitle>
          </CardHeader>
          <CardContent className="p-6 space-y-6">
            <div>
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-semibold text-[#0A2240]">Primary NAICS Codes</h3>
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => navigate('/c2c/insights')}
                  className="gap-2"
                >
                  View Full Analysis
                  <ExternalLink className="h-3 w-3" />
                </Button>
              </div>
              <div className="flex flex-wrap gap-2">
                {primaryNAICS.map((naics) => (
                  <Badge 
                    key={naics.code}
                    className="bg-[#FF6B1A] text-white border-0 px-3 py-2 cursor-pointer hover:bg-[#FF6B1A]/90"
                    onClick={() => navigate('/c2c/insights')}
                  >
                    <span className="font-mono font-bold">{naics.code}</span>
                    <span className="mx-2">–</span>
                    <span>{naics.name}</span>
                  </Badge>
                ))}
              </div>
            </div>

            <Separator />

            <div>
              <h3 className="font-semibold text-[#0A2240] mb-3">Secondary NAICS Codes</h3>
              <div className="flex flex-wrap gap-2">
                {secondaryNAICS.map((naics) => (
                  <Badge 
                    key={naics.code}
                    variant="outline"
                    className="border-[#0A2240] text-[#0A2240] px-3 py-2 cursor-pointer hover:bg-[#0A2240] hover:text-white"
                    onClick={() => navigate('/c2c/insights')}
                  >
                    <span className="font-mono font-bold">{naics.code}</span>
                    <span className="mx-2">–</span>
                    <span>{naics.name}</span>
                  </Badge>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Footer */}
        <Card className="bg-gradient-to-r from-[#0A2240] to-[#0A2240]/90 text-white print:bg-[#0A2240]">
          <CardContent className="p-6">
            <div className="text-center">
              <h2 className="text-2xl font-bold mb-2">C2C Restoration LLC</h2>
              <p className="text-white/90 text-lg mb-4">Veteran-Owned Excellence in Government Contracting</p>
              <div className="flex justify-center gap-4 text-sm">
            <span>support@c2crestore.com</span>
                <span>|</span>
                <span>UEI: GKNVW6XL2K65</span>
                <span>|</span>
                <span>CAGE: 0ZPA2</span>
              </div>
              <p className="text-white/60 text-xs mt-4">Last Updated: November 2025</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Print Styles */}
      <style>{`
        @media print {
          .no-print {
            display: none !important;
          }
          .print\\:space-y-4 > * + * {
            margin-top: 1rem !important;
          }
          .print\\:bg-\\[\\#0A2240\\] {
            background-color: #0A2240 !important;
            -webkit-print-color-adjust: exact;
            print-color-adjust: exact;
          }
          body {
            print-color-adjust: exact;
            -webkit-print-color-adjust: exact;
          }
        }
      `}</style>
    </DashboardLayout>
  );
};

export default CapabilityStatement;
