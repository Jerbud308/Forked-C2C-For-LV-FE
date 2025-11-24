import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { ArrowRight, Calendar, CheckCircle2, Clock, FileDown } from "lucide-react";
import { ConsultantDeliverable } from "@/lib/c2c/deliverables";

interface DeliverableCardProps {
  deliverable: ConsultantDeliverable;
  onClick: () => void;
  supportingDocs?: Array<{
    label: string;
    url: string;
    icon?: React.ComponentType<any>;
  }>;
}

export const DeliverableCard = ({ deliverable, onClick, supportingDocs }: DeliverableCardProps) => {
  const getStatusConfig = () => {
    switch (deliverable.status) {
      case 'completed':
        return {
          icon: CheckCircle2,
          badge: 'Completed',
          badgeClass: 'bg-[#16a34a] text-white hover:bg-[#16a34a]/90'
        };
      case 'in-progress':
        return {
          icon: Clock,
          badge: 'In Progress',
          badgeClass: 'bg-[#f59e0b] text-white hover:bg-[#f59e0b]/90'
        };
      case 'upcoming':
        return {
          icon: Calendar,
          badge: 'Upcoming',
          badgeClass: 'bg-[#6b7280] text-white hover:bg-[#6b7280]/90'
        };
    }
  };

  const statusConfig = getStatusConfig();
  const StatusIcon = statusConfig.icon;

  return (
    <Card 
      className="hover:shadow-xl transition-all duration-300 border-2 border-[#e5e7eb] hover:border-[#FF6B1A] cursor-pointer group bg-white"
      onClick={onClick}
    >
      <CardContent className="pt-6">
        {/* Header with Avatar and Status */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <Avatar className="h-16 w-16 border-2 border-[#FF6B1A]">
              <AvatarImage src={deliverable.consultantPhoto} alt={deliverable.consultantName} />
              <AvatarFallback className="bg-[#0A2240] text-white font-bold">
                {deliverable.consultantName.split(' ').map(n => n[0]).join('')}
              </AvatarFallback>
            </Avatar>
            <div>
              <h3 className="font-bold text-[#0A2240] text-lg">{deliverable.consultantName}</h3>
              <p className="text-sm text-[#6b7280]">{deliverable.consultantTitle}</p>
            </div>
          </div>
          <Badge className={statusConfig.badgeClass}>
            <StatusIcon className="h-3 w-3 mr-1" />
            {statusConfig.badge}
          </Badge>
        </div>

        {/* Project Title */}
        <h4 className="font-bold text-[#1f2937] text-base mb-2 line-clamp-2">
          {deliverable.projectTitle}
        </h4>

        {/* Description */}
        <p className="text-sm text-[#6b7280] mb-4 line-clamp-3">
          {deliverable.description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-4">
          {deliverable.tags.map((tag) => (
            <span 
              key={tag}
              className="text-xs px-2 py-1 bg-[#0A2240]/10 text-[#0A2240] rounded-md font-medium"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Delivery Date */}
        <div className="flex items-center gap-2 text-sm text-[#6b7280] mb-4">
          <Calendar className="h-4 w-4" />
          <span>Delivered: {deliverable.deliveryDate}</span>
        </div>

        {/* Key Deliverables Count */}
        <div className="bg-[#0A2240]/5 rounded-lg p-3 mb-4">
          <p className="text-sm font-semibold text-[#0A2240]">
            {deliverable.keyDeliverables.length} Key Deliverables Included
          </p>
        </div>

        {/* Supporting Documents */}
        {supportingDocs && supportingDocs.length > 0 && (
          <div className="mb-4 space-y-2">
            <p className="text-xs font-semibold text-[#0A2240] uppercase tracking-wide mb-2">
              Supporting Documents
            </p>
            <div className="grid grid-cols-1 gap-2">
              {supportingDocs.map((doc, index) => {
                const DocIcon = doc.icon || FileDown;
                return (
                  <Button
                    key={index}
                    variant="outline"
                    size="sm"
                    onClick={(e) => {
                      e.stopPropagation();
                      window.open(doc.url, '_blank');
                    }}
                    className="justify-start text-xs border-[#0A2240]/20 text-[#0A2240] hover:bg-[#0A2240] hover:text-white hover:border-[#0A2240]"
                  >
                    <DocIcon className="h-3 w-3 mr-2" />
                    {doc.label}
                  </Button>
                );
              })}
            </div>
          </div>
        )}

        {/* CTA Button */}
        <Button 
          className="w-full bg-[#FF6B1A] hover:bg-[#FF6B1A]/90 text-white group-hover:shadow-lg transition-all"
          onClick={onClick}
        >
          View Full Report
          <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
        </Button>
      </CardContent>
    </Card>
  );
};
