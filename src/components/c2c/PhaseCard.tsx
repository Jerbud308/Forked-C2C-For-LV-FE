import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { CheckCircle2, Clock } from 'lucide-react';
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/ui/collapsible';
import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

interface PhaseCardProps {
  phase: {
    id: number;
    name: string;
    weeks: string;
    status: 'complete' | 'in-progress' | 'upcoming';
    objective: string;
    milestones: string[];
    deliverables: string[];
    team: string[];
    successCriteria: string[];
  };
}

export const PhaseCard = ({ phase }: PhaseCardProps) => {
  const [isOpen, setIsOpen] = useState(false);
  
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'complete': return 'bg-green-100 text-green-800 border-green-300';
      case 'in-progress': return 'bg-blue-100 text-blue-800 border-blue-300';
      case 'upcoming': return 'bg-gray-100 text-gray-800 border-gray-300';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getProgressValue = (status: string) => {
    switch (status) {
      case 'complete': return 100;
      case 'in-progress': return 50;
      case 'upcoming': return 0;
      default: return 0;
    }
  };

  return (
    <Card className="overflow-hidden border-2 border-[#E5E7EB] hover:shadow-lg transition-shadow">
      <Collapsible open={isOpen} onOpenChange={setIsOpen}>
        <div className="bg-gradient-to-r from-[#0A2240] to-[#1e3a8a] p-4 text-white">
          <div className="flex items-center justify-between mb-2">
            <Badge className={`${getStatusColor(phase.status)} border`}>
              WEEKS {phase.weeks}
            </Badge>
            <Badge variant="outline" className="bg-white/10 text-white border-white/30">
              Phase {phase.id}
            </Badge>
          </div>
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <h3 className="text-xl font-bold mb-2">{phase.name}</h3>
              <p className="text-sm text-white/90">{phase.objective}</p>
            </div>
            <CollapsibleTrigger className="ml-4">
              <ChevronDown className={`h-6 w-6 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
            </CollapsibleTrigger>
          </div>
          <div className="mt-4">
            <Progress value={getProgressValue(phase.status)} className="h-2 bg-white/20" />
          </div>
        </div>

        <CollapsibleContent>
          <div className="p-6 space-y-6">
            {/* Milestones */}
            <div>
              <h4 className="font-semibold text-[#0A2240] mb-3 flex items-center gap-2">
                <Clock className="h-4 w-4 text-[#FF6B1A]" />
                Key Milestones
              </h4>
              <div className="space-y-2">
                {phase.milestones.map((milestone, idx) => (
                  <div key={idx} className="flex items-start gap-2 text-sm">
                    <CheckCircle2 className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">{milestone}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Deliverables */}
            <div>
              <h4 className="font-semibold text-[#0A2240] mb-3">
                📦 Deliverables ({phase.deliverables.length})
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                {phase.deliverables.map((deliverable, idx) => (
                  <div key={idx} className="text-sm bg-gray-50 p-2 rounded border border-gray-200">
                    {deliverable}
                  </div>
                ))}
              </div>
            </div>

            {/* Team Requirements */}
            <div>
              <h4 className="font-semibold text-[#0A2240] mb-3">👥 Team Requirements</h4>
              <div className="flex flex-wrap gap-2">
                {phase.team.map((member, idx) => (
                  <Badge key={idx} variant="outline" className="bg-blue-50 text-blue-800 border-blue-300">
                    {member}
                  </Badge>
                ))}
              </div>
            </div>

            {/* Success Criteria */}
            <div className="bg-green-50 p-4 rounded-lg border border-green-200">
              <h4 className="font-semibold text-green-900 mb-2">✅ Success Criteria</h4>
              <ul className="space-y-1">
                {phase.successCriteria.map((criteria, idx) => (
                  <li key={idx} className="text-sm text-green-800">• {criteria}</li>
                ))}
              </ul>
            </div>
          </div>
        </CollapsibleContent>
      </Collapsible>
    </Card>
  );
};
