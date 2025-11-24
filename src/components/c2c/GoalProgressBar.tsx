import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

interface GoalProgressBarProps {
  id: string;
  label: string;
  progress: number;
  current: number;
  target: number;
  status: string;
}

export const GoalProgressBar = ({
  label,
  progress,
  current,
  target,
  status
}: GoalProgressBarProps) => {
  const getProgressColor = () => {
    if (progress >= 100) return 'bg-[#16a34a]';
    return 'bg-[#3b82f6]';
  };

  return (
    <Card className="bg-white border-[#e5e7eb]">
      <CardContent className="pt-6">
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h4 className="font-semibold text-[#1f2937]">{label}</h4>
            <span className="text-sm text-[#6b7280]">
              {current} {current !== target && `of ${target}`}
            </span>
          </div>
          
          <div className="space-y-2">
            <Progress 
              value={progress} 
              className="h-3" 
              indicatorClassName={getProgressColor()}
            />
            <div className="flex items-center justify-between text-sm">
              <span className="font-semibold text-[#1f2937]">{progress}%</span>
              <span className="text-[#6b7280]">{status}</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
