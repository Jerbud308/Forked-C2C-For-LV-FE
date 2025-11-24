import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface NAICSPerformanceCardProps {
  code: string;
  name: string;
  isPrimary: boolean;
  opportunities: number;
  totalValue: number;
  bidsSubmitted: number;
  avgAward: number;
  competition: 'low' | 'moderate' | 'high';
  sdvosbRate: number;
}

export const NAICSPerformanceCard = ({
  code,
  name,
  isPrimary,
  opportunities,
  totalValue,
  bidsSubmitted,
  avgAward,
  competition,
  sdvosbRate
}: NAICSPerformanceCardProps) => {
  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 1,
      notation: value >= 1000000 ? 'compact' : 'standard'
    }).format(value);
  };

  const getCompetitionColor = () => {
    if (competition === 'low') return 'bg-[#16a34a] text-white';
    if (competition === 'moderate') return 'bg-[#f59e0b] text-white';
    return 'bg-[#dc2626] text-white';
  };

  return (
    <Card className="hover:shadow-md transition-shadow bg-white border-[#e5e7eb]">
      <CardContent className="pt-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
          {/* Left: NAICS Code and Name */}
          <div className="flex items-center gap-2">
            {isPrimary && <span className="text-xl">⭐</span>}
            <div>
              <div className="text-lg font-bold text-[#1e3a8a]">{code}</div>
              <div className="text-sm text-[#1f2937] font-semibold">{name}</div>
            </div>
          </div>

          {/* Center: Stats */}
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <div className="text-2xl font-bold text-[#1f2937]">{opportunities}</div>
              <div className="text-xs text-[#6b7280]">opportunities</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-[#1f2937]">{formatCurrency(totalValue)}</div>
              <div className="text-xs text-[#6b7280]">total value</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-[#1f2937]">{bidsSubmitted}</div>
              <div className="text-xs text-[#6b7280]">bids submitted</div>
            </div>
          </div>

          {/* Right: Mini Indicators */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-[#6b7280]">Avg. Award:</span>
              <span className="font-semibold text-[#1f2937]">{formatCurrency(avgAward)}</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-[#6b7280]">Competition:</span>
              <Badge className={`${getCompetitionColor()} hover:${getCompetitionColor()}`}>
                {competition.charAt(0).toUpperCase() + competition.slice(1)}
              </Badge>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-[#6b7280]">SDVOSB Rate:</span>
              <span className="font-semibold text-[#16a34a]">{sdvosbRate}%</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
