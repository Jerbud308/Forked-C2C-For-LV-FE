import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { CheckCircle2, Clock, Loader2, Calendar, Users } from "lucide-react";
import { Meeting } from "@/lib/c2c/meetingsData";

interface MeetingCardProps {
  meeting: Meeting;
}

export const MeetingCard = ({ meeting }: MeetingCardProps) => {
  const getStatusIcon = () => {
    switch (meeting.status) {
      case 'complete':
        return <CheckCircle2 className="h-4 w-4" />;
      case 'in-progress':
        return <Loader2 className="h-4 w-4 animate-spin" />;
      case 'upcoming':
        return <Clock className="h-4 w-4" />;
    }
  };

  const getStatusColor = () => {
    switch (meeting.status) {
      case 'complete':
        return 'bg-green-600 text-white border-green-600';
      case 'in-progress':
        return 'bg-blue-600 text-white border-blue-600';
      case 'upcoming':
        return 'bg-gray-600 text-white border-gray-600';
    }
  };

  const getActionStatusColor = (status: string) => {
    switch (status) {
      case 'complete':
        return 'bg-green-600 text-white border-green-600';
      case 'in-progress':
        return 'bg-blue-600 text-white border-blue-600';
      case 'pending':
        return 'bg-orange-600 text-white border-orange-600';
    }
  };

  return (
    <Card id={`meeting-${meeting.id}`} className="border-l-4 scroll-mt-20" style={{ borderLeftColor: '#FF6B1A' }}>
      <CardHeader className="bg-gradient-to-r from-[#0A2240] to-[#4A90E2] text-white">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <CardTitle className="text-2xl mb-2">
              Meeting {meeting.number}: {meeting.type}
            </CardTitle>
            <div className="flex flex-wrap gap-2 text-sm">
              <span className="flex items-center gap-1">
                <Calendar className="h-4 w-4" />
                {meeting.date}
              </span>
              <span>•</span>
              <span>{meeting.duration}</span>
            </div>
          </div>
          <Badge className={`${getStatusColor()} flex items-center gap-1 px-3 py-1`}>
            {getStatusIcon()}
            {meeting.status.replace('-', ' ').toUpperCase()}
          </Badge>
        </div>
      </CardHeader>

      <CardContent className="pt-6">
        <Accordion type="multiple" className="w-full">
          {/* Meeting Overview */}
          <AccordionItem value="overview">
            <AccordionTrigger className="text-lg font-semibold hover:no-underline">
              Meeting Overview
            </AccordionTrigger>
            <AccordionContent className="space-y-4">
              <div>
                <h4 className="font-semibold text-[#0A2240] mb-2">Purpose</h4>
                <p className="text-muted-foreground">{meeting.purpose}</p>
              </div>
              
              <div>
                <h4 className="font-semibold text-[#0A2240] mb-2 flex items-center gap-2">
                  <Users className="h-4 w-4" />
                  Attendees
                </h4>
                <div className="space-y-2">
                  <div>
                    <p className="text-sm font-medium text-[#FF6B1A]">C2C Team:</p>
                    <ul className="list-disc list-inside text-muted-foreground ml-2">
                      {meeting.attendees.c2c.map((attendee, idx) => (
                        <li key={idx}>{attendee}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-[#4A90E2]">External:</p>
                    <ul className="list-disc list-inside text-muted-foreground ml-2">
                      {meeting.attendees.external.map((attendee, idx) => (
                        <li key={idx}>{attendee}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </AccordionContent>
          </AccordionItem>

          {/* Key Discussion Points */}
          <AccordionItem value="discussion">
            <AccordionTrigger className="text-lg font-semibold hover:no-underline">
              Key Discussion Points
            </AccordionTrigger>
            <AccordionContent className="space-y-4">
              {meeting.keyDiscussionPoints.map((point, idx) => (
                <div key={idx} className="border-l-2 border-[#4A90E2] pl-4">
                  <h4 className="font-semibold text-[#0A2240] mb-2">{point.title}</h4>
                  <ul className="list-disc list-inside text-muted-foreground space-y-1">
                    {point.items.map((item, itemIdx) => (
                      <li key={itemIdx} className="ml-2">{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </AccordionContent>
          </AccordionItem>

          {/* Action Items */}
          {meeting.actionItems.length > 0 && (
            <AccordionItem value="actions">
              <AccordionTrigger className="text-lg font-semibold hover:no-underline">
                Action Items ({meeting.actionItems.length})
              </AccordionTrigger>
              <AccordionContent className="space-y-3">
                {meeting.actionItems.map((action, idx) => (
                  <div key={idx} className="flex items-start gap-3 p-3 rounded-lg bg-muted/50">
                    <div className="flex-1">
                      <p className="text-sm font-medium">{action.task}</p>
                      <p className="text-xs text-muted-foreground mt-1">
                        Assignee: {action.assignee}
                      </p>
                    </div>
                    <Badge className={`${getActionStatusColor(action.status)} text-xs shrink-0`}>
                      {action.status.replace('-', ' ')}
                    </Badge>
                  </div>
                ))}
              </AccordionContent>
            </AccordionItem>
          )}

          {/* Strategic Takeaways */}
          {meeting.strategicTakeaways.length > 0 && (
            <AccordionItem value="takeaways">
              <AccordionTrigger className="text-lg font-semibold hover:no-underline">
                Strategic Takeaways
              </AccordionTrigger>
              <AccordionContent>
                <ul className="space-y-2">
                  {meeting.strategicTakeaways.map((takeaway, idx) => (
                    <li key={idx} className="flex gap-2">
                      <span className="text-[#FF6B1A] font-bold">→</span>
                      <span className="text-muted-foreground">{takeaway}</span>
                    </li>
                  ))}
                </ul>
              </AccordionContent>
            </AccordionItem>
          )}

          {/* Technical Notes */}
          {meeting.technicalNotes && meeting.technicalNotes.length > 0 && (
            <AccordionItem value="technical">
              <AccordionTrigger className="text-lg font-semibold hover:no-underline">
                Technical Notes
              </AccordionTrigger>
              <AccordionContent>
                <ul className="list-disc list-inside text-muted-foreground space-y-1">
                  {meeting.technicalNotes.map((note, idx) => (
                    <li key={idx} className="ml-2">{note}</li>
                  ))}
                </ul>
              </AccordionContent>
            </AccordionItem>
          )}

          {/* Decisions */}
          {meeting.decisions && meeting.decisions.length > 0 && (
            <AccordionItem value="decisions">
              <AccordionTrigger className="text-lg font-semibold hover:no-underline">
                Decisions Made
              </AccordionTrigger>
              <AccordionContent>
                <ul className="space-y-2">
                  {meeting.decisions.map((decision, idx) => (
                    <li key={idx} className="flex gap-2">
                      <CheckCircle2 className="h-5 w-5 text-green-600 shrink-0 mt-0.5" />
                      <span className="text-muted-foreground">{decision}</span>
                    </li>
                  ))}
                </ul>
              </AccordionContent>
            </AccordionItem>
          )}

          {/* Follow-Up Meeting */}
          {meeting.followUp && (
            <AccordionItem value="followup">
              <AccordionTrigger className="text-lg font-semibold hover:no-underline">
                Follow-Up Meeting
              </AccordionTrigger>
              <AccordionContent>
                <div className="bg-gradient-to-r from-[#FF6B1A]/10 to-[#4A90E2]/10 p-4 rounded-lg">
                  <div className="flex items-start gap-3">
                    <Calendar className="h-5 w-5 text-[#FF6B1A] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-[#0A2240]">
                        {meeting.followUp.date}
                        {meeting.followUp.time && ` at ${meeting.followUp.time}`}
                      </p>
                      <p className="text-muted-foreground mt-1">{meeting.followUp.purpose}</p>
                    </div>
                  </div>
                </div>
              </AccordionContent>
            </AccordionItem>
          )}
        </Accordion>
      </CardContent>
    </Card>
  );
};
