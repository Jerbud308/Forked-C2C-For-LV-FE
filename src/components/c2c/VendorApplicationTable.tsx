import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { VendorApplication, ApplicationStatus } from '@/lib/c2c/vendorsData';
import { Eye, CheckCircle, XCircle, FileText } from 'lucide-react';
import { Progress } from '@/components/ui/progress';

interface VendorApplicationTableProps {
  applications: VendorApplication[];
  onView?: (applicationId: string) => void;
  onApprove?: (applicationId: string) => void;
  onReject?: (applicationId: string) => void;
  onRequestDocs?: (applicationId: string) => void;
}

export const VendorApplicationTable = ({
  applications,
  onView,
  onApprove,
  onReject,
  onRequestDocs
}: VendorApplicationTableProps) => {
  const getStatusColor = (status: ApplicationStatus) => {
    switch (status) {
      case ApplicationStatus.APPROVED:
        return 'bg-green-100 text-green-800 border-green-300';
      case ApplicationStatus.NEW:
        return 'bg-blue-100 text-blue-800 border-blue-300';
      case ApplicationStatus.UNDER_REVIEW:
        return 'bg-yellow-100 text-yellow-800 border-yellow-300';
      case ApplicationStatus.AWAITING_DOCS:
        return 'bg-orange-100 text-orange-800 border-orange-300';
      case ApplicationStatus.BACKGROUND_CHECK:
        return 'bg-purple-100 text-purple-800 border-purple-300';
      case ApplicationStatus.INTERVIEW:
        return 'bg-indigo-100 text-indigo-800 border-indigo-300';
      case ApplicationStatus.REJECTED:
        return 'bg-red-100 text-red-800 border-red-300';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-300';
    }
  };

  return (
    <div className="rounded-md border border-gray-200">
      <Table>
        <TableHeader>
          <TableRow className="bg-[#0A2240] hover:bg-[#0A2240]">
            <TableHead className="text-white font-semibold">Company Name</TableHead>
            <TableHead className="text-white font-semibold">Trade Type</TableHead>
            <TableHead className="text-white font-semibold">Applied Date</TableHead>
            <TableHead className="text-white font-semibold">Status</TableHead>
            <TableHead className="text-white font-semibold">Documents</TableHead>
            <TableHead className="text-white font-semibold text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {applications.map((app) => {
            const completionPercentage = (app.documentsComplete / app.documentsTotal) * 100;
            
            return (
              <TableRow key={app.id} className="hover:bg-gray-50">
                <TableCell className="font-semibold text-[#0A2240]">
                  {app.companyName}
                </TableCell>
                <TableCell className="text-gray-700">{app.tradeType}</TableCell>
                <TableCell className="text-gray-700">
                  {new Date(app.appliedDate).toLocaleDateString()}
                </TableCell>
                <TableCell>
                  <Badge className={getStatusColor(app.status)}>{app.status}</Badge>
                </TableCell>
                <TableCell>
                  <div className="space-y-1">
                    <div className="text-sm font-semibold text-[#0A2240]">
                      {app.documentsComplete}/{app.documentsTotal} Complete
                    </div>
                    <Progress value={completionPercentage} className="h-2" />
                  </div>
                </TableCell>
                <TableCell>
                  <div className="flex gap-2 justify-end">
                    <Button
                      onClick={() => onView?.(app.id)}
                      variant="ghost"
                      size="sm"
                      className="text-[#0A2240] hover:bg-[#0A2240]/10"
                    >
                      <Eye className="h-4 w-4" />
                    </Button>
                    {app.status === ApplicationStatus.BACKGROUND_CHECK && (
                      <Button
                        onClick={() => onApprove?.(app.id)}
                        variant="ghost"
                        size="sm"
                        className="text-green-600 hover:bg-green-50"
                      >
                        <CheckCircle className="h-4 w-4" />
                      </Button>
                    )}
                    {app.status === ApplicationStatus.AWAITING_DOCS && (
                      <Button
                        onClick={() => onRequestDocs?.(app.id)}
                        variant="ghost"
                        size="sm"
                        className="text-orange-600 hover:bg-orange-50"
                      >
                        <FileText className="h-4 w-4" />
                      </Button>
                    )}
                    <Button
                      onClick={() => onReject?.(app.id)}
                      variant="ghost"
                      size="sm"
                      className="text-red-600 hover:bg-red-50"
                    >
                      <XCircle className="h-4 w-4" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </div>
  );
};
