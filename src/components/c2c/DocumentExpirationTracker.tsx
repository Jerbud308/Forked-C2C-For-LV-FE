import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { VendorDocument } from '@/lib/c2c/vendorsData';
import { AlertTriangle, CheckCircle, XCircle, Bell, Download } from 'lucide-react';

interface DocumentExpirationTrackerProps {
  documents: VendorDocument[];
  onRequestUpdate?: (documentId: string) => void;
  onNotify?: (documentId: string) => void;
  onDownload?: (documentId: string) => void;
}

export const DocumentExpirationTracker = ({
  documents,
  onRequestUpdate,
  onNotify,
  onDownload
}: DocumentExpirationTrackerProps) => {
  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Current':
        return <CheckCircle className="h-5 w-5 text-green-600" />;
      case 'Expiring Soon':
        return <AlertTriangle className="h-5 w-5 text-yellow-600" />;
      case 'Expired':
        return <XCircle className="h-5 w-5 text-red-600" />;
      default:
        return null;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Current':
        return 'bg-green-100 text-green-800 border-green-300';
      case 'Expiring Soon':
        return 'bg-yellow-100 text-yellow-800 border-yellow-300';
      case 'Expired':
        return 'bg-red-100 text-red-800 border-red-300';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-300';
    }
  };

  const sortedDocuments = [...documents].sort((a, b) => {
    if (!a.expirationDate) return 1;
    if (!b.expirationDate) return -1;
    return new Date(a.expirationDate).getTime() - new Date(b.expirationDate).getTime();
  });

  const expiringCount = documents.filter(d => d.status === 'Expiring Soon' || d.status === 'Expired').length;

  return (
    <div className="space-y-4">
      {expiringCount > 0 && (
        <div className="flex gap-2 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
          <AlertTriangle className="h-5 w-5 text-yellow-600 flex-shrink-0 mt-0.5" />
          <div className="flex-1">
            <p className="text-sm font-semibold text-yellow-900">
              {expiringCount} document{expiringCount > 1 ? 's' : ''} need{expiringCount === 1 ? 's' : ''} attention
            </p>
            <p className="text-xs text-yellow-700 mt-1">
              Review expiring or expired documents and request updates from vendors.
            </p>
          </div>
        </div>
      )}

      <div className="flex gap-2 mb-4">
        <Button
          variant="outline"
          size="sm"
          className="border-[#FF6B1A] text-[#FF6B1A] hover:bg-[#FF6B1A] hover:text-white"
        >
          <Bell className="h-4 w-4 mr-2" />
          Send Renewal Reminders ({expiringCount})
        </Button>
        <Button
          variant="outline"
          size="sm"
          className="border-[#0A2240] text-[#0A2240] hover:bg-[#0A2240] hover:text-white"
        >
          <Download className="h-4 w-4 mr-2" />
          Download All Current Docs
        </Button>
        <Button
          variant="outline"
          size="sm"
          className="border-[#0A2240] text-[#0A2240] hover:bg-[#0A2240] hover:text-white"
        >
          Generate Compliance Report
        </Button>
      </div>

      <div className="rounded-md border border-gray-200">
        <Table>
          <TableHeader>
            <TableRow className="bg-[#0A2240] hover:bg-[#0A2240]">
              <TableHead className="text-white font-semibold">Vendor Name</TableHead>
              <TableHead className="text-white font-semibold">Document Type</TableHead>
              <TableHead className="text-white font-semibold">Expiration Date</TableHead>
              <TableHead className="text-white font-semibold">Status</TableHead>
              <TableHead className="text-white font-semibold text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {sortedDocuments.map((doc) => (
              <TableRow key={doc.id} className="hover:bg-gray-50">
                <TableCell className="font-semibold text-[#0A2240]">
                  {doc.vendorName}
                </TableCell>
                <TableCell className="text-gray-700">{doc.type}</TableCell>
                <TableCell className="text-gray-700">
                  {doc.expirationDate
                    ? new Date(doc.expirationDate).toLocaleDateString()
                    : 'N/A'}
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    {getStatusIcon(doc.status)}
                    <Badge className={getStatusColor(doc.status)}>{doc.status}</Badge>
                  </div>
                </TableCell>
                <TableCell>
                  <div className="flex gap-2 justify-end">
                    {(doc.status === 'Expiring Soon' || doc.status === 'Expired') && (
                      <Button
                        onClick={() => onRequestUpdate?.(doc.id)}
                        variant="outline"
                        size="sm"
                        className="border-orange-500 text-orange-600 hover:bg-orange-50"
                      >
                        Request Update
                      </Button>
                    )}
                    <Button
                      onClick={() => onNotify?.(doc.id)}
                      variant="ghost"
                      size="sm"
                      className="text-[#0A2240] hover:bg-[#0A2240]/10"
                    >
                      <Bell className="h-4 w-4" />
                    </Button>
                    <Button
                      onClick={() => onDownload?.(doc.id)}
                      variant="ghost"
                      size="sm"
                      className="text-[#0A2240] hover:bg-[#0A2240]/10"
                    >
                      <Download className="h-4 w-4" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
};
