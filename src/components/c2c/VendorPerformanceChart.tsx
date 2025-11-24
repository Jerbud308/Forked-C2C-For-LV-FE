import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Star, TrendingUp, AlertCircle } from 'lucide-react';
import { performanceMetrics } from '@/lib/c2c/vendorsData';

export const VendorPerformanceChart = () => {
  const { overall, topPerformers, issues } = performanceMetrics;

  const renderStars = (rating: number) => {
    return (
      <div className="flex items-center gap-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={`h-4 w-4 ${
              star <= rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'
            }`}
          />
        ))}
      </div>
    );
  };

  return (
    <div className="space-y-6">
      <Card className="p-6 bg-gradient-to-br from-[#0A2240] to-[#0A2240]/80 text-white">
        <div className="text-center mb-6">
          <div className="text-6xl font-bold mb-2">{overall.score.toFixed(1)}</div>
          <div className="text-xl text-white/80">Overall Performance Score</div>
          <div className="flex justify-center mt-2">
            {renderStars(overall.score)}
          </div>
        </div>

        <div className="grid grid-cols-5 gap-4">
          {Object.entries(overall.breakdown).map(([key, value]) => (
            <div key={key} className="text-center">
              <div className="text-3xl font-bold text-[#FF6B1A] mb-1">{value.toFixed(1)}</div>
              <div className="text-sm text-white/70 capitalize">
                {key.replace(/([A-Z])/g, ' $1').trim()}
              </div>
            </div>
          ))}
        </div>
      </Card>

      <div>
        <div className="flex items-center gap-2 mb-4">
          <TrendingUp className="h-5 w-5 text-[#FF6B1A]" />
          <h3 className="text-xl font-bold text-[#0A2240]">Top Performers (Last 90 Days)</h3>
        </div>
        <div className="grid grid-cols-3 gap-4">
          {topPerformers.map((performer, idx) => (
            <Card key={performer.vendorId} className="p-4 bg-white border-2 border-[#FF6B1A]/20">
              <div className="flex items-start justify-between mb-2">
                <div className="text-3xl font-bold text-[#FF6B1A]">#{idx + 1}</div>
                <div className="flex items-center gap-1">
                  <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                  <span className="font-bold text-[#0A2240]">{performer.rating}</span>
                </div>
              </div>
              <h4 className="font-bold text-[#0A2240] mb-1">{performer.name}</h4>
              <p className="text-sm text-gray-600">{performer.projects} projects completed</p>
            </Card>
          ))}
        </div>
      </div>

      {issues.length > 0 && (
        <div>
          <div className="flex items-center gap-2 mb-4">
            <AlertCircle className="h-5 w-5 text-orange-600" />
            <h3 className="text-xl font-bold text-[#0A2240]">Performance Issues Log</h3>
          </div>
          <div className="rounded-md border border-gray-200">
            <Table>
              <TableHeader>
                <TableRow className="bg-[#0A2240] hover:bg-[#0A2240]">
                  <TableHead className="text-white font-semibold">Vendor</TableHead>
                  <TableHead className="text-white font-semibold">Project</TableHead>
                  <TableHead className="text-white font-semibold">Issue Type</TableHead>
                  <TableHead className="text-white font-semibold">Date</TableHead>
                  <TableHead className="text-white font-semibold">Resolution</TableHead>
                  <TableHead className="text-white font-semibold">Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {issues.map((issue, idx) => (
                  <TableRow key={idx} className="hover:bg-gray-50">
                    <TableCell className="font-semibold text-[#0A2240]">
                      {issue.vendorName}
                    </TableCell>
                    <TableCell className="text-gray-700">{issue.project}</TableCell>
                    <TableCell>
                      <Badge className="bg-orange-100 text-orange-800 border-orange-300">
                        {issue.issueType}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-gray-700">
                      {new Date(issue.date).toLocaleDateString()}
                    </TableCell>
                    <TableCell className="text-gray-700">{issue.resolution}</TableCell>
                    <TableCell>
                      <Badge className="bg-yellow-100 text-yellow-800 border-yellow-300">
                        {issue.status}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </div>
      )}
    </div>
  );
};
