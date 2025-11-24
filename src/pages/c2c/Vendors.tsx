import { useState } from 'react';
import { DashboardLayout } from '@/components/c2c/DashboardLayout';
import { KPICard } from '@/components/c2c/KPICard';
import { VendorCard } from '@/components/c2c/VendorCard';
import { VendorApplicationTable } from '@/components/c2c/VendorApplicationTable';
import { DocumentExpirationTracker } from '@/components/c2c/DocumentExpirationTracker';
import { VendorPerformanceChart } from '@/components/c2c/VendorPerformanceChart';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { 
  Users, 
  FileText, 
  Shield, 
  TrendingUp, 
  Search, 
  Plus, 
  Filter,
  AlertCircle,
  CheckCircle2,
  Phone,
  Mail,
  Download,
  UserPlus,
  MessageSquare,
  Target,
  Briefcase,
  ClipboardList
} from 'lucide-react';
import { 
  vendors, 
  vendorApplications, 
  vendorDocuments, 
  vendorKPIs,
  TradeCategory,
  VendorStatus,
  qualificationRequirements
} from '@/lib/c2c/vendorsData';
import { toast } from 'sonner';

const C2CVendors = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTrade, setSelectedTrade] = useState<string>('All');
  const [selectedStatus, setSelectedStatus] = useState<string>('All Active');

  const filteredVendors = vendors.filter(vendor => {
    const matchesSearch = vendor.companyName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesTrade = selectedTrade === 'All' || vendor.tradePrimary === selectedTrade;
    const matchesStatus = selectedStatus === 'All Active' || vendor.status === selectedStatus;
    return matchesSearch && matchesTrade && matchesStatus;
  });

  const handleViewProfile = (vendorId: string) => {
    toast.info('Viewing vendor profile...');
  };

  const handleRequestQuote = (vendorId: string) => {
    toast.success('Quote request sent!');
  };

  const handleContact = (vendorId: string) => {
    toast.info('Opening contact information...');
  };

  return (
    <DashboardLayout activePage="vendors">
      <div className="space-y-6">
        {/* Hero Section */}
        <div className="bg-gradient-to-r from-[#0A2240] to-[#0A2240]/90 text-white p-8 rounded-lg shadow-lg">
          <h1 className="text-4xl font-bold mb-3">Vendor Management Dashboard</h1>
          <p className="text-lg text-white/90">
            Comprehensive vendor qualification, compliance tracking, and performance management
          </p>
        </div>

        {/* KPI Dashboard */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <KPICard
            icon={<Users className="h-6 w-6" />}
            title="Active Vendors"
            value={vendorKPIs.activeVendors.total.toString()}
            subtitle={`${vendorKPIs.activeVendors.trend} this month`}
            trendDirection="up"
          />
          <KPICard
            icon={<FileText className="h-6 w-6" />}
            title="Application Pipeline"
            value={vendorKPIs.applicationPipeline.total.toString()}
            subtitle={`${vendorKPIs.applicationPipeline.newSubmissions} new submissions`}
          />
          <KPICard
            icon={<Shield className="h-6 w-6" />}
            title="Document Compliance"
            value={`${vendorKPIs.documentCompliance.rate}%`}
            subtitle={`${vendorKPIs.documentCompliance.expiringCount} expiring soon`}
            trendDirection="neutral"
          />
          <KPICard
            icon={<TrendingUp className="h-6 w-6" />}
            title="Vendor Utilization"
            value={vendorKPIs.vendorUtilization.usedLast90Days.toString()}
            subtitle={`${vendorKPIs.vendorUtilization.averageRating}/5.0 avg rating`}
            trendDirection="up"
          />
        </div>

        {/* Urgent Actions Sidebar Alert */}
        <Card className="p-4 bg-red-50 border-red-200">
          <div className="flex items-start gap-3">
            <AlertCircle className="h-5 w-5 text-red-600 flex-shrink-0 mt-0.5" />
            <div className="flex-1">
              <h3 className="font-bold text-red-900 mb-2">Urgent Actions Required</h3>
              <ul className="space-y-1 text-sm text-red-800">
                <li>🔴 3 insurance policies expiring in 15 days</li>
                <li>⚠️ 5 pending applications over 7 days old</li>
                <li>🔴 1 vendor suspended (missing docs)</li>
                <li>⚠️ 2 vendors need performance review</li>
              </ul>
            </div>
          </div>
        </Card>

        {/* Main Accordion Sections */}
        <Accordion type="multiple" defaultValue={["active-vendors"]} className="space-y-4">
          {/* Accordion 1: Vendor Application Portal */}
          <AccordionItem value="applications" className="border border-gray-200 rounded-lg px-6 bg-white shadow-sm">
            <AccordionTrigger className="hover:no-underline">
              <div className="flex items-center gap-3">
                <div className="bg-[#FF6B1A] p-2 rounded-lg">
                  <FileText className="h-5 w-5 text-white" />
                </div>
                <div className="text-left">
                  <h2 className="text-xl font-bold text-[#0A2240]">Vendor Application Portal</h2>
                  <p className="text-sm text-gray-600">Manage pending vendor applications and submissions</p>
                </div>
                <Badge className="ml-auto bg-blue-100 text-blue-800 border-blue-300">
                  {vendorApplications.length} Pending
                </Badge>
              </div>
            </AccordionTrigger>
            <AccordionContent className="pt-4">
              <div className="space-y-4">
                <div className="flex gap-2 flex-wrap">
                  <Button className="bg-[#FF6B1A] hover:bg-[#FF6B1A]/90 text-white">
                    <Plus className="h-4 w-4 mr-2" />
                    New Vendor Application
                  </Button>
                  <Button variant="outline" className="border-[#0A2240] text-[#0A2240]">
                    <Filter className="h-4 w-4 mr-2" />
                    Review Pending ({vendorApplications.length})
                  </Button>
                  <div className="flex-1 min-w-[200px]">
                    <Input placeholder="Search applications..." className="w-full" />
                  </div>
                </div>
                <VendorApplicationTable
                  applications={vendorApplications}
                  onView={() => toast.info('Viewing application...')}
                  onApprove={() => toast.success('Application approved!')}
                  onReject={() => toast.error('Application rejected')}
                  onRequestDocs={() => toast.info('Document request sent')}
                />
              </div>
            </AccordionContent>
          </AccordionItem>

          {/* Accordion 2: Active Vendor Database */}
          <AccordionItem value="active-vendors" className="border border-gray-200 rounded-lg px-6 bg-white shadow-sm">
            <AccordionTrigger className="hover:no-underline">
              <div className="flex items-center gap-3">
                <div className="bg-[#FF6B1A] p-2 rounded-lg">
                  <Users className="h-5 w-5 text-white" />
                </div>
                <div className="text-left">
                  <h2 className="text-xl font-bold text-[#0A2240]">Active Vendor Database</h2>
                  <p className="text-sm text-gray-600">Browse and manage qualified vendors</p>
                </div>
                <Badge className="ml-auto bg-green-100 text-green-800 border-green-300">
                  {vendors.length} Active
                </Badge>
              </div>
            </AccordionTrigger>
            <AccordionContent className="pt-4">
              <div className="space-y-4">
                {/* Filter Bar */}
                <div className="flex gap-2 flex-wrap items-center">
                  <div className="flex gap-2 flex-wrap">
                    <Button
                      variant={selectedTrade === 'All' ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => setSelectedTrade('All')}
                      className={selectedTrade === 'All' ? 'bg-[#FF6B1A] hover:bg-[#FF6B1A]/90' : ''}
                    >
                      All
                    </Button>
                    {Object.values(TradeCategory).map((trade) => (
                      <Button
                        key={trade}
                        variant={selectedTrade === trade ? 'default' : 'outline'}
                        size="sm"
                        onClick={() => setSelectedTrade(trade)}
                        className={selectedTrade === trade ? 'bg-[#FF6B1A] hover:bg-[#FF6B1A]/90' : ''}
                      >
                        {trade}
                      </Button>
                    ))}
                  </div>
                  <div className="flex-1 min-w-[200px]">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                      <Input
                        placeholder="Search vendors..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-10"
                      />
                    </div>
                  </div>
                </div>

                {/* Vendor Cards Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredVendors.map((vendor) => (
                    <VendorCard
                      key={vendor.id}
                      vendor={vendor}
                      onViewProfile={handleViewProfile}
                      onRequestQuote={handleRequestQuote}
                      onContact={handleContact}
                    />
                  ))}
                </div>

                {filteredVendors.length === 0 && (
                  <div className="text-center py-12 text-gray-500">
                    <Users className="h-12 w-12 mx-auto mb-3 text-gray-400" />
                    <p>No vendors found matching your criteria</p>
                  </div>
                )}
              </div>
            </AccordionContent>
          </AccordionItem>

          {/* Accordion 3: Vendor Qualification Process */}
          <AccordionItem value="qualification" className="border border-gray-200 rounded-lg px-6 bg-white shadow-sm">
            <AccordionTrigger className="hover:no-underline">
              <div className="flex items-center gap-3">
                <div className="bg-[#FF6B1A] p-2 rounded-lg">
                  <ClipboardList className="h-5 w-5 text-white" />
                </div>
                <div className="text-left">
                  <h2 className="text-xl font-bold text-[#0A2240]">Vendor Qualification Process</h2>
                  <p className="text-sm text-gray-600">Requirements and verification steps</p>
                </div>
              </div>
            </AccordionTrigger>
            <AccordionContent className="pt-4">
              <div className="space-y-6">
                {/* Process Flow */}
                <div className="flex items-center gap-2 overflow-x-auto pb-4">
                  {['Application', 'Document Review', 'Background Check', 'Interview', 'Trial Project', 'Final Approval'].map((step, idx) => (
                    <div key={step} className="flex items-center gap-2 flex-shrink-0">
                      <div className="bg-[#0A2240] text-white px-4 py-2 rounded-lg text-sm font-semibold whitespace-nowrap">
                        {idx + 1}. {step}
                      </div>
                      {idx < 5 && <div className="text-[#FF6B1A] text-2xl">→</div>}
                    </div>
                  ))}
                </div>

                {/* Requirements Sections */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Card className="p-6">
                    <h3 className="font-bold text-[#0A2240] mb-4 flex items-center gap-2">
                      <CheckCircle2 className="h-5 w-5 text-[#FF6B1A]" />
                      Initial Application
                    </h3>
                    <ul className="space-y-2">
                      {qualificationRequirements.initialApplication.map((req) => (
                        <li key={req} className="flex items-start gap-2 text-sm">
                          <span className="text-green-600 mt-0.5">✓</span>
                          <span className="text-gray-700">{req}</span>
                        </li>
                      ))}
                    </ul>
                  </Card>

                  <Card className="p-6">
                    <h3 className="font-bold text-[#0A2240] mb-4 flex items-center gap-2">
                      <CheckCircle2 className="h-5 w-5 text-[#FF6B1A]" />
                      Required Documentation
                    </h3>
                    <ul className="space-y-2">
                      {qualificationRequirements.requiredDocumentation.map((req) => (
                        <li key={req} className="flex items-start gap-2 text-sm">
                          <span className="text-green-600 mt-0.5">✓</span>
                          <span className="text-gray-700">{req}</span>
                        </li>
                      ))}
                    </ul>
                  </Card>

                  <Card className="p-6">
                    <h3 className="font-bold text-[#0A2240] mb-4 flex items-center gap-2">
                      <CheckCircle2 className="h-5 w-5 text-[#FF6B1A]" />
                      Verification Steps
                    </h3>
                    <ul className="space-y-2">
                      {qualificationRequirements.verificationSteps.map((req) => (
                        <li key={req} className="flex items-start gap-2 text-sm">
                          <span className="text-green-600 mt-0.5">✓</span>
                          <span className="text-gray-700">{req}</span>
                        </li>
                      ))}
                    </ul>
                  </Card>

                  <Card className="p-6">
                    <h3 className="font-bold text-[#0A2240] mb-4 flex items-center gap-2">
                      <CheckCircle2 className="h-5 w-5 text-[#FF6B1A]" />
                      Interview & Assessment
                    </h3>
                    <ul className="space-y-2">
                      {qualificationRequirements.interviewAssessment.map((req) => (
                        <li key={req} className="flex items-start gap-2 text-sm">
                          <span className="text-green-600 mt-0.5">✓</span>
                          <span className="text-gray-700">{req}</span>
                        </li>
                      ))}
                    </ul>
                  </Card>
                </div>
              </div>
            </AccordionContent>
          </AccordionItem>

          {/* Accordion 4: Document Management */}
          <AccordionItem value="documents" className="border border-gray-200 rounded-lg px-6 bg-white shadow-sm">
            <AccordionTrigger className="hover:no-underline">
              <div className="flex items-center gap-3">
                <div className="bg-[#FF6B1A] p-2 rounded-lg">
                  <Shield className="h-5 w-5 text-white" />
                </div>
                <div className="text-left">
                  <h2 className="text-xl font-bold text-[#0A2240]">Document Management</h2>
                  <p className="text-sm text-gray-600">Track insurance, licenses, and certifications</p>
                </div>
                <Badge className="ml-auto bg-yellow-100 text-yellow-800 border-yellow-300">
                  {vendorDocuments.filter(d => d.status !== 'Current').length} Expiring
                </Badge>
              </div>
            </AccordionTrigger>
            <AccordionContent className="pt-4">
              <DocumentExpirationTracker
                documents={vendorDocuments}
                onRequestUpdate={() => toast.info('Update request sent')}
                onNotify={() => toast.success('Notification sent')}
                onDownload={() => toast.success('Downloading document...')}
              />
            </AccordionContent>
          </AccordionItem>

          {/* Accordion 5: Vendor Performance Tracking */}
          <AccordionItem value="performance" className="border border-gray-200 rounded-lg px-6 bg-white shadow-sm">
            <AccordionTrigger className="hover:no-underline">
              <div className="flex items-center gap-3">
                <div className="bg-[#FF6B1A] p-2 rounded-lg">
                  <TrendingUp className="h-5 w-5 text-white" />
                </div>
                <div className="text-left">
                  <h2 className="text-xl font-bold text-[#0A2240]">Vendor Performance Tracking</h2>
                  <p className="text-sm text-gray-600">Ratings, metrics, and performance history</p>
                </div>
              </div>
            </AccordionTrigger>
            <AccordionContent className="pt-4">
              <VendorPerformanceChart />
            </AccordionContent>
          </AccordionItem>

          {/* Accordion 6: Trade-Specific Vendor Lists */}
          <AccordionItem value="trade-lists" className="border border-gray-200 rounded-lg px-6 bg-white shadow-sm">
            <AccordionTrigger className="hover:no-underline">
              <div className="flex items-center gap-3">
                <div className="bg-[#FF6B1A] p-2 rounded-lg">
                  <Briefcase className="h-5 w-5 text-white" />
                </div>
                <div className="text-left">
                  <h2 className="text-xl font-bold text-[#0A2240]">Trade-Specific Vendor Lists</h2>
                  <p className="text-sm text-gray-600">Organized by trade category and specialty</p>
                </div>
              </div>
            </AccordionTrigger>
            <AccordionContent className="pt-4">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {Object.values(TradeCategory).map((trade) => {
                  const tradeVendors = vendors.filter(v => v.tradePrimary === trade);
                  return (
                    <Card key={trade} className="p-4 hover:shadow-md transition-shadow">
                      <h3 className="font-bold text-[#0A2240] mb-2">{trade}</h3>
                      <div className="text-3xl font-bold text-[#FF6B1A] mb-1">
                        {tradeVendors.length}
                      </div>
                      <p className="text-sm text-gray-600 mb-3">Active vendors</p>
                      <Button 
                        variant="outline" 
                        size="sm" 
                        className="w-full"
                        onClick={() => setSelectedTrade(trade)}
                      >
                        View {trade} Vendors
                      </Button>
                    </Card>
                  );
                })}
              </div>
            </AccordionContent>
          </AccordionItem>

          {/* Accordion 7: Vendor Outreach */}
          <AccordionItem value="outreach" className="border border-gray-200 rounded-lg px-6 bg-white shadow-sm">
            <AccordionTrigger className="hover:no-underline">
              <div className="flex items-center gap-3">
                <div className="bg-[#FF6B1A] p-2 rounded-lg">
                  <MessageSquare className="h-5 w-5 text-white" />
                </div>
                <div className="text-left">
                  <h2 className="text-xl font-bold text-[#0A2240]">Vendor Outreach & Relationship Management</h2>
                  <p className="text-sm text-gray-600">Track outreach and communication</p>
                </div>
              </div>
            </AccordionTrigger>
            <AccordionContent className="pt-4">
              <Card className="p-6">
                <h3 className="font-bold text-[#0A2240] mb-4">This Month's Activity</h3>
                <div className="grid grid-cols-4 gap-4 text-center">
                  <div>
                    <div className="text-3xl font-bold text-[#FF6B1A]">15</div>
                    <div className="text-sm text-gray-600">Contacted</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-[#FF6B1A]">8</div>
                    <div className="text-sm text-gray-600">Responses</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-[#FF6B1A]">4</div>
                    <div className="text-sm text-gray-600">Meetings</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-[#FF6B1A]">5</div>
                    <div className="text-sm text-gray-600">Applications</div>
                  </div>
                </div>
              </Card>
            </AccordionContent>
          </AccordionItem>

          {/* Accordion 8: Project Matching */}
          <AccordionItem value="matching" className="border border-gray-200 rounded-lg px-6 bg-white shadow-sm">
            <AccordionTrigger className="hover:no-underline">
              <div className="flex items-center gap-3">
                <div className="bg-[#FF6B1A] p-2 rounded-lg">
                  <Target className="h-5 w-5 text-white" />
                </div>
                <div className="text-left">
                  <h2 className="text-xl font-bold text-[#0A2240]">Subcontractor Assignment & Project Matching</h2>
                  <p className="text-sm text-gray-600">Smart matching for project needs</p>
                </div>
              </div>
            </AccordionTrigger>
            <AccordionContent className="pt-4">
              <Card className="p-6">
                <p className="text-gray-600">
                  Project matching system coming soon. This feature will automatically suggest qualified vendors
                  based on project requirements, location, capacity, and performance history.
                </p>
              </Card>
            </AccordionContent>
          </AccordionItem>

          {/* Accordion 9: Vendor Onboarding */}
          <AccordionItem value="onboarding" className="border border-gray-200 rounded-lg px-6 bg-white shadow-sm">
            <AccordionTrigger className="hover:no-underline">
              <div className="flex items-center gap-3">
                <div className="bg-[#FF6B1A] p-2 rounded-lg">
                  <UserPlus className="h-5 w-5 text-white" />
                </div>
                <div className="text-left">
                  <h2 className="text-xl font-bold text-[#0A2240]">Vendor Onboarding Workflow</h2>
                  <p className="text-sm text-gray-600">New vendor activation process</p>
                </div>
                <Badge className="ml-auto bg-blue-100 text-blue-800 border-blue-300">
                  8 In Progress
                </Badge>
              </div>
            </AccordionTrigger>
            <AccordionContent className="pt-4">
              <div className="space-y-6">
                {/* 5 Phase Timeline */}
                <div className="space-y-3">
                  {[
                    { phase: 'Application', days: '1-3', status: 'complete' },
                    { phase: 'Documentation', days: '4-7', status: 'complete' },
                    { phase: 'Vetting', days: '8-12', status: 'active' },
                    { phase: 'Approval', days: '13-15', status: 'pending' },
                    { phase: 'Activation', days: '16-21', status: 'pending' }
                  ].map((item) => (
                    <Card key={item.phase} className={`p-4 ${item.status === 'active' ? 'border-2 border-[#FF6B1A]' : ''}`}>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className={`h-10 w-10 rounded-full flex items-center justify-center ${
                            item.status === 'complete' ? 'bg-green-500' :
                            item.status === 'active' ? 'bg-[#FF6B1A]' :
                            'bg-gray-300'
                          }`}>
                            {item.status === 'complete' ? (
                              <CheckCircle2 className="h-6 w-6 text-white" />
                            ) : (
                              <span className="text-white font-bold">{item.phase[0]}</span>
                            )}
                          </div>
                          <div>
                            <h4 className="font-bold text-[#0A2240]">Phase {item.phase === 'Application' ? '1' : item.phase === 'Documentation' ? '2' : item.phase === 'Vetting' ? '3' : item.phase === 'Approval' ? '4' : '5'}: {item.phase}</h4>
                            <p className="text-sm text-gray-600">Days {item.days}</p>
                          </div>
                        </div>
                        <Badge className={
                          item.status === 'complete' ? 'bg-green-100 text-green-800' :
                          item.status === 'active' ? 'bg-orange-100 text-orange-800' :
                          'bg-gray-100 text-gray-800'
                        }>
                          {item.status === 'complete' ? 'Complete' : item.status === 'active' ? 'In Progress' : 'Pending'}
                        </Badge>
                      </div>
                    </Card>
                  ))}
                </div>
              </div>
            </AccordionContent>
          </AccordionItem>
        </Accordion>

        {/* Footer Stats */}
        <Card className="p-4 bg-[#0A2240] text-white">
          <div className="flex justify-around text-center">
            <div>
              <div className="text-2xl font-bold">{vendors.length}</div>
              <div className="text-sm text-white/70">Active Vendors</div>
            </div>
            <div>
              <div className="text-2xl font-bold">{vendorKPIs.documentCompliance.rate}%</div>
              <div className="text-sm text-white/70">Compliant</div>
            </div>
            <div>
              <div className="text-2xl font-bold">14 days</div>
              <div className="text-sm text-white/70">Avg Approval</div>
            </div>
            <div>
              <div className="text-2xl font-bold">94%</div>
              <div className="text-sm text-white/70">Retention Rate</div>
            </div>
          </div>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default C2CVendors;
