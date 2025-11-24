import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { DashboardLayout } from "@/components/c2c/DashboardLayout";
import { MeetingCard } from "@/components/c2c/MeetingCard";
import { MeetingTableOfContents } from "@/components/c2c/MeetingTableOfContents";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Calendar, CheckCircle2, Clock, Users, FileText, Target } from "lucide-react";
import { 
  meetings, 
  pendingMeetings, 
  keyContacts, 
  completedDocuments, 
  neededDocuments,
  strategicPriorities 
} from "@/lib/c2c/meetingsData";

const C2CMeetings = () => {
  const location = useLocation();
  const [filter, setFilter] = useState<'all' | 'complete' | 'in-progress' | 'upcoming'>('all');

  useEffect(() => {
    if (location.hash) {
      // Small delay to ensure the DOM is ready
      setTimeout(() => {
        const element = document.querySelector(location.hash);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 100);
    }
  }, [location.hash]);

  const filteredMeetings = filter === 'all' 
    ? meetings 
    : meetings.filter(m => m.status === filter);

  const completedCount = meetings.filter(m => m.status === 'complete').length;
  const upcomingCount = meetings.filter(m => m.status === 'upcoming').length + pendingMeetings.length;
  const totalActionItems = meetings.reduce((sum, m) => sum + m.actionItems.length, 0);
  const pendingActionItems = meetings.reduce(
    (sum, m) => sum + m.actionItems.filter(a => a.status === 'pending').length, 
    0
  );

  const handleScrollToMeeting = (meetingId: number) => {
    const element = document.getElementById(`meeting-${meetingId}`);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <DashboardLayout activePage="meetings">
      <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
        {/* Hero Section */}
        <div className="bg-gradient-to-r from-[#0A2240] to-[#4A90E2] text-white py-12 px-4">
          <div className="max-w-7xl mx-auto">
            <h1 className="text-4xl font-bold mb-2">Project Meetings & Action Log</h1>
            <p className="text-lg opacity-90 mb-4">
              Complete record of all C2C BidOps government contracting project meetings, 
              action items, and strategic decisions
            </p>
            

            {/* Statistics Dashboard */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8">
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/20">
                <div className="text-3xl font-bold">{meetings.length}</div>
                <div className="text-sm opacity-90 mt-1">Total Meetings</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/20">
                <div className="text-3xl font-bold">{completedCount}</div>
                <div className="text-sm opacity-90 mt-1">Completed</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/20">
                <div className="text-3xl font-bold">{upcomingCount}</div>
                <div className="text-sm opacity-90 mt-1">Upcoming</div>
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 py-8">
          {/* Filter Buttons */}
          <div className="flex flex-wrap gap-2 mb-8">
            <Badge
              className={`cursor-pointer px-4 py-2 ${
                filter === 'all' 
                  ? 'bg-[#FF6B1A] text-white hover:bg-[#FF6B1A]/90' 
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
              onClick={() => setFilter('all')}
            >
              All Meetings ({meetings.length})
            </Badge>
            <Badge
              className={`cursor-pointer px-4 py-2 ${
                filter === 'complete' 
                  ? 'bg-green-600 text-white hover:bg-green-700' 
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
              onClick={() => setFilter('complete')}
            >
              <CheckCircle2 className="h-4 w-4 mr-1" />
              Complete ({completedCount})
            </Badge>
            <Badge
              className={`cursor-pointer px-4 py-2 ${
                filter === 'in-progress' 
                  ? 'bg-blue-600 text-white hover:bg-blue-700' 
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
              onClick={() => setFilter('in-progress')}
            >
              In Progress
            </Badge>
            <Badge
              className={`cursor-pointer px-4 py-2 ${
                filter === 'upcoming' 
                  ? 'bg-gray-600 text-white hover:bg-gray-700' 
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
              onClick={() => setFilter('upcoming')}
            >
              <Clock className="h-4 w-4 mr-1" />
              Upcoming ({upcomingCount})
            </Badge>
          </div>

          {/* Meeting Table of Contents */}
          <div className="mb-12">
            <Card className="border-l-4 border-l-[#FF6B1A]">
              <CardHeader className="bg-gradient-to-r from-[#FF6B1A]/10 to-[#4A90E2]/10">
                <CardTitle className="flex items-center gap-2 text-[#0A2240]">
                  <FileText className="h-6 w-6 text-[#FF6B1A]" />
                  Meeting Quick Reference
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-6">
                <MeetingTableOfContents 
                  meetings={filteredMeetings}
                  onMeetingClick={handleScrollToMeeting}
                />
              </CardContent>
            </Card>
          </div>

          {/* Meetings Timeline */}
          <div className="space-y-6 mb-12">
            <h2 className="text-2xl font-bold text-[#0A2240] mb-6">Meeting History</h2>
            {filteredMeetings.map((meeting) => (
              <MeetingCard key={meeting.id} meeting={meeting} />
            ))}
          </div>

          {/* Pending Meetings */}
          {pendingMeetings.length > 0 && (
            <div className="mb-12">
              <h2 className="text-2xl font-bold text-[#0A2240] mb-6">Scheduled Meetings</h2>
              <Card className="border-l-4 border-l-orange-500">
                <CardHeader className="bg-gradient-to-r from-orange-50 to-amber-50">
                  <CardTitle className="flex items-center gap-2 text-orange-900">
                    <Calendar className="h-6 w-6" />
                    Upcoming Meetings
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-6">
                  <div className="space-y-4">
                    {pendingMeetings.map((meeting, idx) => (
                      <div key={idx} className="flex items-start gap-3 p-4 bg-muted/50 rounded-lg">
                        <Clock className="h-5 w-5 text-[#FF6B1A] shrink-0 mt-0.5" />
                        <div>
                          <p className="font-semibold text-[#0A2240]">{meeting.date}</p>
                          <p className="text-muted-foreground mt-1">{meeting.purpose}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {/* Key Contacts */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-[#0A2240] mb-6">Key Contacts & Resources</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {keyContacts.map((contact, idx) => (
                <Card key={idx} className="border-l-4 border-l-[#4A90E2]">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-[#0A2240]">
                      <Users className="h-5 w-5 text-[#4A90E2]" />
                      {contact.name}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    <p className="text-sm font-semibold text-[#FF6B1A]">{contact.role}</p>
                    <p className="text-sm text-muted-foreground">{contact.company}</p>
                    {contact.phone && (
                      <p className="text-sm">📞 {contact.phone}</p>
                    )}
                    <p className="text-sm">✉️ {contact.email}</p>
                    {contact.services && (
                      <p className="text-xs text-muted-foreground mt-2">
                        <span className="font-semibold">Services:</span> {contact.services}
                      </p>
                    )}
                    {contact.availability && (
                      <p className="text-xs text-muted-foreground">
                        <span className="font-semibold">Availability:</span> {contact.availability}
                      </p>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Document Library */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-[#0A2240] mb-6">Document Library & Requirements</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {/* Completed Documents */}
              <Card className="border-l-4 border-l-green-500">
                <CardHeader className="bg-green-50">
                  <CardTitle className="flex items-center gap-2 text-green-900">
                    <CheckCircle2 className="h-5 w-5" />
                    Completed Documents
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-6">
                  <ul className="space-y-2">
                    {completedDocuments.map((doc, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-sm">
                        <CheckCircle2 className="h-4 w-4 text-green-600 shrink-0 mt-0.5" />
                        <span className="text-muted-foreground">{doc.name}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              {/* Needed Documents */}
              <Card className="border-l-4 border-l-red-500">
                <CardHeader className="bg-red-50">
                  <CardTitle className="flex items-center gap-2 text-red-900">
                    <FileText className="h-5 w-5" />
                    Needed Documents
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-6">
                  <ul className="space-y-2">
                    {neededDocuments.map((doc, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-sm">
                        <Clock className="h-4 w-4 text-red-600 shrink-0 mt-0.5" />
                        <span className="text-muted-foreground">{doc.name}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Strategic Priorities */}
          <div>
            <h2 className="text-2xl font-bold text-[#0A2240] mb-6">Strategic Priorities</h2>
            <Card className="border-l-4 border-l-[#FF6B1A]">
              <CardHeader className="bg-gradient-to-r from-[#FF6B1A]/10 to-[#4A90E2]/10">
                <CardTitle className="flex items-center gap-2 text-[#0A2240]">
                  <Target className="h-6 w-6 text-[#FF6B1A]" />
                  Project Roadmap
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-6">
                <Accordion type="multiple" className="w-full">
                  <AccordionItem value="immediate">
                    <AccordionTrigger className="text-lg font-semibold hover:no-underline">
                      Immediate Priorities (Next 30 Days)
                    </AccordionTrigger>
                    <AccordionContent>
                      <ul className="space-y-2">
                        {strategicPriorities.immediate.map((priority, idx) => (
                          <li key={idx} className="flex gap-2">
                            <span className="text-[#FF6B1A] font-bold">•</span>
                            <span className="text-muted-foreground">{priority}</span>
                          </li>
                        ))}
                      </ul>
                    </AccordionContent>
                  </AccordionItem>

                  <AccordionItem value="phase1">
                    <AccordionTrigger className="text-lg font-semibold hover:no-underline">
                      Phase 1 Goals (30-60 Days)
                    </AccordionTrigger>
                    <AccordionContent>
                      <ul className="space-y-2">
                        {strategicPriorities.phase1.map((goal, idx) => (
                          <li key={idx} className="flex gap-2">
                            <span className="text-[#4A90E2] font-bold">•</span>
                            <span className="text-muted-foreground">{goal}</span>
                          </li>
                        ))}
                      </ul>
                    </AccordionContent>
                  </AccordionItem>

                  <AccordionItem value="longterm">
                    <AccordionTrigger className="text-lg font-semibold hover:no-underline">
                      Long-Term Vision (90+ Days)
                    </AccordionTrigger>
                    <AccordionContent>
                      <ul className="space-y-2">
                        {strategicPriorities.longTerm.map((vision, idx) => (
                          <li key={idx} className="flex gap-2">
                            <span className="text-green-600 font-bold">•</span>
                            <span className="text-muted-foreground">{vision}</span>
                          </li>
                        ))}
                      </ul>
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default C2CMeetings;
