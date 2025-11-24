import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Eye, CheckCircle2, X } from "lucide-react";

interface OpportunityCardProps {
  opportunity: {
    id: string;
    status: 'new' | 'updated';
    priority: 'high' | 'normal';
    title: string;
    setAside: string;
    naicsCode: string;
    naicsName: string;
    agency: string;
    value: number;
    postedDate: string;
    deadline: string;
    daysRemaining: number;
    addendum?: string;
  };
}

export const OpportunityCard = ({ opportunity }: OpportunityCardProps) => {
  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  };

  const getDeadlineColor = () => {
    if (opportunity.daysRemaining < 14) return 'text-[#dc2626] font-bold';
    if (opportunity.daysRemaining < 30) return 'text-[#f59e0b] font-semibold';
    return 'text-[#6b7280]';
  };

  return (
    <Card className="hover:shadow-lg transition-shadow bg-white border-[#e5e7eb]">
      <CardContent className="pt-6">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1 space-y-3">
            <div className="flex items-center gap-2">
              {opportunity.status === 'new' ? (
                <Badge className="bg-[#16a34a] hover:bg-[#16a34a]/90 text-white">
                  🟢 NEW - High Priority
                </Badge>
              ) : (
                <Badge className="bg-[#3b82f6] hover:bg-[#3b82f6]/90 text-white">
                  🔵 UPDATED {opportunity.addendum && `(${opportunity.addendum})`}
                </Badge>
              )}
            </div>
            
            <h3 className="text-lg font-bold text-[#1f2937] hover:text-[#1e3a8a] cursor-pointer">
              {opportunity.title}
            </h3>
            
            <div className="space-y-1 text-sm">
              <div className="text-[#1f2937]">
                <span className="font-semibold">Set-Aside:</span> {opportunity.setAside} | 
                <span className="font-semibold"> NAICS:</span> {opportunity.naicsCode} ({opportunity.naicsName})
              </div>
              
              <div className="text-[#1f2937]">
                <span className="font-semibold">Agency:</span> {opportunity.agency} | 
                <span className="font-semibold"> Value:</span> {formatCurrency(opportunity.value)}
              </div>
              
              <div className="text-[#1f2937]">
                <span className="font-semibold">Posted:</span> {opportunity.postedDate} | 
                <span className="font-semibold"> Deadline:</span> 
                <span className={` ${getDeadlineColor()}`}>
                  {' '}{opportunity.deadline} ({opportunity.daysRemaining} days)
                </span>
              </div>
            </div>
          </div>
          
          <div className="flex flex-col gap-2 min-w-[140px]">
            <Button size="sm" variant="default" className="bg-[#1e3a8a] hover:bg-[#1e3a8a]/90 text-white">
              <Eye className="h-4 w-4 mr-1" />
              View Details
            </Button>
            <Button size="sm" variant="outline" className="border-[#16a34a] text-[#16a34a] hover:bg-[#16a34a] hover:text-white">
              <CheckCircle2 className="h-4 w-4 mr-1" />
              Mark for Bid
            </Button>
            <Button size="sm" variant="outline" className="border-[#6b7280] text-[#6b7280] hover:bg-[#6b7280] hover:text-white">
              <X className="h-4 w-4 mr-1" />
              Ignore
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
