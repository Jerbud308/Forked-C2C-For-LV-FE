import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Mail, Phone, MapPin, Calendar, DollarSign } from "lucide-react";

interface TeamMemberCardProps {
  name: string;
  role: string;
  email?: string;
  phone?: string;
  location?: string;
  rate?: string;
  badge?: string;
  nextMeeting?: string;
  focus?: string;
}

export const TeamMemberCard = ({
  name,
  role,
  email,
  phone,
  location,
  rate,
  badge,
  nextMeeting,
  focus
}: TeamMemberCardProps) => {
  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  };

  return (
    <Card className="hover:shadow-lg transition-shadow bg-white border-[#e5e7eb]">
      <CardHeader className="pb-3">
        <div className="flex flex-col items-center text-center space-y-3">
          <Avatar className="h-16 w-16 bg-[#1e3a8a]">
            <AvatarFallback className="text-white font-bold text-lg">
              {getInitials(name)}
            </AvatarFallback>
          </Avatar>
          <div>
            <h3 className="font-bold text-[#1f2937]">{name}</h3>
            <p className="text-sm text-[#6b7280]">{role}</p>
          </div>
          {badge && (
            <Badge className="bg-[#dc2626] hover:bg-[#dc2626]/90 text-white text-xs">
              {badge}
            </Badge>
          )}
        </div>
      </CardHeader>
      <CardContent className="space-y-2">
        {email && (
          <div className="flex items-center gap-2 text-xs text-[#6b7280]">
            <Mail className="h-3 w-3" />
            <span className="truncate">{email}</span>
          </div>
        )}
        {phone && (
          <div className="flex items-center gap-2 text-xs text-[#6b7280]">
            <Phone className="h-3 w-3" />
            <span>{phone}</span>
          </div>
        )}
        {location && (
          <div className="flex items-center gap-2 text-xs text-[#6b7280]">
            <MapPin className="h-3 w-3" />
            <span>{location}</span>
          </div>
        )}
        {rate && (
          <div className="flex items-center gap-2 text-xs text-[#6b7280]">
            <DollarSign className="h-3 w-3" />
            <span className="font-semibold text-[#1f2937]">{rate}</span>
          </div>
        )}
        {focus && (
          <div className="text-xs text-[#6b7280] pt-2 border-t">
            <span className="font-semibold">Focus:</span> {focus}
          </div>
        )}
        {nextMeeting && (
          <div className="flex items-center gap-2 text-xs text-[#16a34a] font-semibold pt-2 border-t">
            <Calendar className="h-3 w-3" />
            <span>Next: {nextMeeting}</span>
          </div>
        )}
      </CardContent>
    </Card>
  );
};
