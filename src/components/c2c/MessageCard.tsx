import { formatDistanceToNow } from 'date-fns';
import { Pin, Trash2, FileText } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Message } from '@/hooks/c2c/useMessages';

interface MessageCardProps {
  message: Message;
  onDelete?: (messageId: string) => void;
  documentCount?: number;
}

export const MessageCard = ({ message, onDelete, documentCount = 0 }: MessageCardProps) => {
  return (
    <div className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-2">
            <span className="font-semibold text-[#0E2C58] text-sm">
              {message.author_name}
            </span>
            {message.is_pinned && (
              <Pin className="h-4 w-4 text-[#FF6B1A] fill-[#FF6B1A]" />
            )}
            <span className="text-xs text-gray-500">
              {formatDistanceToNow(new Date(message.created_at), { addSuffix: true })}
            </span>
          </div>
          
          <p className="text-gray-700 text-sm leading-relaxed whitespace-pre-wrap break-words">
            {message.content}
          </p>

          {documentCount > 0 && (
            <div className="mt-2 flex items-center gap-1.5 text-xs text-gray-500">
              <FileText className="h-3.5 w-3.5" />
              <span>{documentCount} document{documentCount !== 1 ? 's' : ''} attached</span>
            </div>
          )}

          {message.category && (
            <span className="inline-block mt-2 px-2 py-1 bg-[#0E2C58]/10 text-[#0E2C58] text-xs rounded">
              {message.category}
            </span>
          )}
        </div>

        {onDelete && (
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onDelete(message.id)}
            className="text-gray-400 hover:text-red-600 hover:bg-red-50 h-8 w-8 p-0"
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        )}
      </div>
    </div>
  );
};
