import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { AlertTriangle } from 'lucide-react';

interface RiskCardProps {
  risk: {
    name: string;
    likelihood: 'High' | 'Medium' | 'Low';
    impact: 'Critical' | 'High' | 'Medium' | 'Low';
    mitigation: string;
  };
}

export const RiskCard = ({ risk }: RiskCardProps) => {
  const getLikelihoodColor = (likelihood: string) => {
    switch (likelihood) {
      case 'High': return 'bg-red-100 text-red-800 border-red-300';
      case 'Medium': return 'bg-yellow-100 text-yellow-800 border-yellow-300';
      case 'Low': return 'bg-green-100 text-green-800 border-green-300';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getImpactColor = (impact: string) => {
    switch (impact) {
      case 'Critical': return 'bg-red-100 text-red-800 border-red-300';
      case 'High': return 'bg-orange-100 text-orange-800 border-orange-300';
      case 'Medium': return 'bg-yellow-100 text-yellow-800 border-yellow-300';
      case 'Low': return 'bg-green-100 text-green-800 border-green-300';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <Card className="p-4 hover:shadow-md transition-shadow border-l-4 border-l-[#FF6B1A]">
      <div className="flex items-start gap-3">
        <AlertTriangle className="h-5 w-5 text-[#FF6B1A] mt-1 flex-shrink-0" />
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <h4 className="font-semibold text-[#0A2240]">{risk.name}</h4>
          </div>
          <div className="flex gap-2 mb-3">
            <Badge className={`${getLikelihoodColor(risk.likelihood)} border text-xs`}>
              {risk.likelihood} Likelihood
            </Badge>
            <Badge className={`${getImpactColor(risk.impact)} border text-xs`}>
              {risk.impact} Impact
            </Badge>
          </div>
          <div className="bg-gray-50 p-3 rounded border border-gray-200">
            <p className="text-sm text-gray-700">
              <span className="font-semibold text-gray-900">Mitigation: </span>
              {risk.mitigation}
            </p>
          </div>
        </div>
      </div>
    </Card>
  );
};
