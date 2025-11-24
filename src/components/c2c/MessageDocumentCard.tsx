import { FileText, Download, Trash2, FileSpreadsheet, Image } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { MessageDocument } from '@/hooks/c2c/useMessageDocuments';
import { formatDistanceToNow } from 'date-fns';

interface MessageDocumentCardProps {
  document: MessageDocument;
  onDownload: (document: MessageDocument) => void;
  onDelete: (document: MessageDocument) => void;
}

const getFileIcon = (fileType: string) => {
  if (fileType.includes('spreadsheet') || fileType.includes('excel')) {
    return <FileSpreadsheet className="h-6 w-6 text-green-600" />;
  }
  if (fileType.includes('image')) {
    return <Image className="h-6 w-6 text-blue-600" />;
  }
  return <FileText className="h-6 w-6 text-[#0E2C58]" />;
};

const formatFileSize = (bytes: number): string => {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + ' ' + sizes[i];
};

export const MessageDocumentCard = ({
  document,
  onDownload,
  onDelete,
}: MessageDocumentCardProps) => {
  return (
    <div className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
      <div className="flex items-start gap-3">
        <div className="flex-shrink-0 mt-1">
          {getFileIcon(document.file_type)}
        </div>
        
        <div className="flex-1 min-w-0">
          <h4 className="text-sm font-medium text-[#0E2C58] truncate mb-1">
            {document.file_name}
          </h4>
          
          <div className="flex flex-wrap items-center gap-2 text-xs text-gray-500 mb-2">
            <span>{formatFileSize(document.file_size)}</span>
            <span>•</span>
            <span>{formatDistanceToNow(new Date(document.created_at), { addSuffix: true })}</span>
          </div>
          
          <p className="text-xs text-gray-600 mb-3">
            Uploaded by <span className="font-medium">{document.uploaded_by}</span>
          </p>

          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => onDownload(document)}
              className="flex-1 text-[#0E2C58] border-[#0E2C58] hover:bg-[#0E2C58] hover:text-white"
            >
              <Download className="h-3.5 w-3.5 mr-1.5" />
              Download
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onDelete(document)}
              className="text-gray-400 hover:text-red-600 hover:bg-red-50"
            >
              <Trash2 className="h-3.5 w-3.5" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};
