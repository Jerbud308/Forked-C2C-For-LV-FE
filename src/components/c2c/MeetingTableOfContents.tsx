import { Meeting, keyContacts } from "@/lib/c2c/meetingsData";
import { Badge } from "@/components/ui/badge";
import { Calendar, Users } from "lucide-react";

interface MeetingTOCProps {
  meetings: Meeting[];
  onMeetingClick: (meetingId: number) => void;
}

export const MeetingTableOfContents = ({ meetings, onMeetingClick }: MeetingTOCProps) => {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'complete':
        return 'bg-green-100 text-green-800 border-green-300';
      case 'in-progress':
        return 'bg-blue-100 text-blue-800 border-blue-300';
      case 'upcoming':
        return 'bg-gray-100 text-gray-800 border-gray-300';
    }
  };

  const extractConsultant = (meeting: Meeting): string => {
    if (meeting.attendees.external.length > 0) {
      const firstExternal = meeting.attendees.external[0];
      return firstExternal.split('(')[0].trim();
    }
    return "Internal Meeting";
  };

  const extractConsultantSpecialty = (meeting: Meeting): string => {
    const consultantName = extractConsultant(meeting);
    
    // Look up consultant in keyContacts
    const contact = keyContacts.find(c => 
      c.name.toLowerCase().includes(consultantName.toLowerCase()) || 
      consultantName.toLowerCase().includes(c.name.toLowerCase())
    );
    
    if (contact) {
      return contact.role;
    }
    
    // Fallback: extract company from external attendee
    if (meeting.attendees.external.length > 0) {
      const match = meeting.attendees.external[0].match(/\(([^)]+)\)/);
      if (match) {
        return match[1];
      }
    }
    
    return "Internal Meeting";
  };

  const extractTime = (type: string): string => {
    const timeMatch = type.match(/(\d{1,2}:\d{2}\s*[AP]M)/i);
    return timeMatch ? timeMatch[1] : "";
  };

  const truncateText = (text: string, maxLength: number): string => {
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength) + '...';
  };

  const totalAttendees = (meeting: Meeting): number => {
    return meeting.attendees.c2c.length + meeting.attendees.external.length;
  };

  return (
    <div className="overflow-x-auto">
      {/* Desktop Table */}
      <table className="w-full hidden md:table">
        <thead>
          <tr className="border-b-2 border-gray-200">
            <th className="text-left py-3 px-2 text-sm font-semibold text-[#0A2240]">#</th>
            <th className="text-left py-3 px-4 text-sm font-semibold text-[#0A2240]">Date & Time</th>
            <th className="text-left py-3 px-4 text-sm font-semibold text-[#0A2240]">With</th>
            <th className="text-left py-3 px-4 text-sm font-semibold text-[#0A2240]">Specialty</th>
            <th className="text-left py-3 px-4 text-sm font-semibold text-[#0A2240]">Purpose</th>
            <th className="text-left py-3 px-4 text-sm font-semibold text-[#0A2240]">Outcome</th>
            <th className="text-center py-3 px-2 text-sm font-semibold text-[#0A2240]">Attendees</th>
            <th className="text-center py-3 px-2 text-sm font-semibold text-[#0A2240]">Status</th>
          </tr>
        </thead>
        <tbody>
          {meetings.map((meeting) => (
            <tr
              key={meeting.id}
              onClick={() => onMeetingClick(meeting.id)}
              className="border-b border-gray-100 hover:bg-[#FF6B1A]/5 cursor-pointer transition-colors"
            >
              <td className="py-3 px-2">
                <span className="font-bold text-[#FF6B1A]">{meeting.number}</span>
              </td>
              <td className="py-3 px-4">
                <div className="flex items-center gap-2 text-sm">
                  <Calendar className="h-4 w-4 text-[#4A90E2] shrink-0" />
                  <div>
                    <div className="font-medium text-[#0A2240]">{meeting.date}</div>
                    {extractTime(meeting.type) && (
                      <div className="text-xs text-muted-foreground">{extractTime(meeting.type)}</div>
                    )}
                  </div>
                </div>
              </td>
              <td className="py-3 px-4">
                <span className="text-sm font-medium text-[#0A2240]">
                  {extractConsultant(meeting)}
                </span>
              </td>
              <td className="py-3 px-4">
                <span className="text-xs text-muted-foreground italic">
                  {truncateText(extractConsultantSpecialty(meeting), 40)}
                </span>
              </td>
              <td className="py-3 px-4">
                <span className="text-sm text-muted-foreground">
                  {truncateText(meeting.purpose, 60)}
                </span>
              </td>
              <td className="py-3 px-4">
                <span className="text-sm text-muted-foreground">
                  {meeting.strategicTakeaways && meeting.strategicTakeaways.length > 0
                    ? truncateText(meeting.strategicTakeaways[0], 50)
                    : meeting.status === 'complete' 
                    ? 'Meeting completed'
                    : 'Scheduled'}
                </span>
              </td>
              <td className="py-3 px-2 text-center">
                <div className="flex items-center justify-center gap-1">
                  <Users className="h-4 w-4 text-[#4A90E2]" />
                  <span className="text-sm font-medium">{totalAttendees(meeting)}</span>
                </div>
              </td>
              <td className="py-3 px-2 text-center">
                <Badge className={`${getStatusColor(meeting.status)} text-xs`}>
                  {meeting.status.replace('-', ' ')}
                </Badge>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Mobile Cards */}
      <div className="md:hidden space-y-3">
        {meetings.map((meeting) => (
          <div
            key={meeting.id}
            onClick={() => onMeetingClick(meeting.id)}
            className="p-4 border border-gray-200 rounded-lg hover:bg-[#FF6B1A]/5 cursor-pointer transition-colors"
          >
            <div className="flex items-start justify-between mb-2">
              <div className="flex items-center gap-2">
                <span className="font-bold text-lg text-[#FF6B1A]">#{meeting.number}</span>
                <Badge className={`${getStatusColor(meeting.status)} text-xs`}>
                  {meeting.status.replace('-', ' ')}
                </Badge>
              </div>
              <div className="flex items-center gap-1 text-sm text-muted-foreground">
                <Users className="h-4 w-4" />
                <span>{totalAttendees(meeting)}</span>
              </div>
            </div>
            
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm">
                <Calendar className="h-4 w-4 text-[#4A90E2]" />
                <span className="font-medium">{meeting.date}</span>
                {extractTime(meeting.type) && (
                  <>
                    <span className="text-muted-foreground">•</span>
                    <span className="text-muted-foreground">{extractTime(meeting.type)}</span>
                  </>
                )}
              </div>
              
              <div>
                <span className="text-sm font-semibold text-[#0A2240]">With: </span>
                <span className="text-sm text-muted-foreground">{extractConsultant(meeting)}</span>
              </div>
              
              <div>
                <span className="text-sm font-semibold text-[#0A2240]">Specialty: </span>
                <span className="text-sm text-muted-foreground italic">
                  {truncateText(extractConsultantSpecialty(meeting), 50)}
                </span>
              </div>
              
              <div>
                <span className="text-sm font-semibold text-[#0A2240]">Purpose: </span>
                <span className="text-sm text-muted-foreground">{truncateText(meeting.purpose, 80)}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
