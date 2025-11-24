import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";

interface PhaseProgressCardProps {
  phaseNumber: number;
  title: string;
  progress: number;
  status: 'in-progress' | 'active' | 'planned';
  details: string;
  estimatedDate: string;
}

export const PhaseProgressCard = ({
  phaseNumber,
  title,
  progress,
  status,
  details,
  estimatedDate
}: PhaseProgressCardProps) => {
  const getStatusIcon = () => {
    if (status === 'in-progress') return '✅';
    if (status === 'active') return '🔄';
    return '⏳';
  };

  const getStatusText = () => {
    if (status === 'in-progress') return 'In Progress';
    if (status === 'active') return 'Active';
    return 'Planned';
  };

  const getStatusColor = () => {
    if (status === 'in-progress') return 'bg-[#16a34a]';
    if (status === 'active') return 'bg-[#3b82f6]';
    return 'bg-[#6b7280]';
  };

  return (
    <Card className="hover:shadow-md transition-shadow bg-white border-[#e5e7eb]">
      <CardContent className="pt-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <span className="text-2xl">{getStatusIcon()}</span>
            <div>
              <h3 className="text-lg font-bold text-[#1f2937]">{title}</h3>
              <p className="text-sm text-[#6b7280]">{details}</p>
            </div>
          </div>
          <Badge className={`${getStatusColor()} hover:${getStatusColor()}/90 text-white`}>
            {getStatusText()}
          </Badge>
        </div>
        
        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="text-[#6b7280]">Progress</span>
            <span className="font-bold text-[#1f2937]">{progress}%</span>
          </div>
          <Progress 
            value={progress} 
            className="h-3" 
            indicatorClassName={status === 'planned' ? 'bg-[#6b7280]' : 'bg-[#3b82f6]'}
          />
          <div className="text-xs text-[#6b7280] text-right">
            Est. {status === 'planned' ? 'Start' : 'Completion'}: {estimatedDate}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
