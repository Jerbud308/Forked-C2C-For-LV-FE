import { useState, useCallback } from 'react';
import { Upload, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface DocumentUploadZoneProps {
  onUpload: (file: File) => Promise<void>;
  uploading: boolean;
}

export const DocumentUploadZone = ({ onUpload, uploading }: DocumentUploadZoneProps) => {
  const [dragActive, setDragActive] = useState(false);

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  }, []);

  const handleDrop = useCallback(
    async (e: React.DragEvent) => {
      e.preventDefault();
      e.stopPropagation();
      setDragActive(false);

      if (e.dataTransfer.files && e.dataTransfer.files[0]) {
        await onUpload(e.dataTransfer.files[0]);
      }
    },
    [onUpload]
  );

  const handleFileInput = useCallback(
    async (e: React.ChangeEvent<HTMLInputElement>) => {
      if (e.target.files && e.target.files[0]) {
        await onUpload(e.target.files[0]);
      }
    },
    [onUpload]
  );

  return (
    <div
      className={`border-2 border-dashed rounded-lg p-6 text-center transition-colors ${
        dragActive
          ? 'border-[#FF6B1A] bg-[#FF6B1A]/5'
          : 'border-gray-300 hover:border-[#0E2C58]'
      }`}
      onDragEnter={handleDrag}
      onDragLeave={handleDrag}
      onDragOver={handleDrag}
      onDrop={handleDrop}
    >
      {uploading ? (
        <div className="flex flex-col items-center gap-2">
          <Loader2 className="h-8 w-8 text-[#FF6B1A] animate-spin" />
          <p className="text-sm text-gray-600">Uploading...</p>
        </div>
      ) : (
        <>
          <Upload className="h-8 w-8 text-gray-400 mx-auto mb-3" />
          <p className="text-sm text-gray-600 mb-2">
            Drag and drop files here, or click to browse
          </p>
          <p className="text-xs text-gray-500 mb-3">
            PDF, DOCX, XLSX, PNG, JPG (Max 10MB)
          </p>
          <input
            type="file"
            id="file-upload"
            className="hidden"
            onChange={handleFileInput}
            accept=".pdf,.docx,.xlsx,.png,.jpg,.jpeg"
          />
          <Button
            variant="outline"
            size="sm"
            onClick={() => document.getElementById('file-upload')?.click()}
            className="border-[#0E2C58] text-[#0E2C58] hover:bg-[#0E2C58] hover:text-white"
          >
            Choose File
          </Button>
        </>
      )}
    </div>
  );
};
