import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

interface KPICardProps {
  title: string;
  value: string | number;
  subtitle: string;
  subtitle2?: string;
  trendText?: string;
  trendDirection?: 'up' | 'down' | 'neutral';
  icon?: React.ReactNode;
  progress?: number;
}

export const KPICard = ({ 
  title, 
  value, 
  subtitle, 
  subtitle2,
  trendText, 
  trendDirection,
  icon,
  progress 
}: KPICardProps) => {
  const getTrendColor = () => {
    if (trendDirection === 'up') return 'text-[#16a34a]';
    if (trendDirection === 'down') return 'text-[#dc2626]';
    return 'text-[#6b7280]';
  };

  return (
    <Card className="hover:shadow-lg transition-shadow bg-white border-[#e5e7eb]">
      <CardContent className="pt-6">
        <div className="flex items-start justify-between mb-4">
          <h3 className="text-sm font-semibold text-[#6b7280] uppercase tracking-wide">
            {title}
          </h3>
          {icon && <div className="text-[#1e3a8a]">{icon}</div>}
        </div>
        
        <div className="space-y-2">
          <div className="text-4xl font-extrabold text-[#1f2937]">
            {value}
          </div>
          
          <div className="text-sm text-[#6b7280]">
            {subtitle}
          </div>
          
          {subtitle2 && (
            <div className="text-xs text-[#6b7280]">
              {subtitle2}
            </div>
          )}
          
          {progress !== undefined && (
            <Progress value={progress} className="h-2 mt-3" />
          )}
          
          {trendText && (
            <div className={`text-sm font-semibold ${getTrendColor()}`}>
              {trendText}
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
};
