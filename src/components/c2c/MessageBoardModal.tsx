import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogOverlay } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { MessageSquare, Send, X, Loader2, FileText } from 'lucide-react';
import c2cLogo from '@/assets/c2c-logo.png';
import { useMessages } from '@/hooks/c2c/useMessages';
import { useMessageDocuments } from '@/hooks/c2c/useMessageDocuments';
import { MessageCard } from './MessageCard';
import { DocumentUploadZone } from './DocumentUploadZone';
import { MessageDocumentCard } from './MessageDocumentCard';

interface MessageBoardModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export const MessageBoardModal = ({ open, onOpenChange }: MessageBoardModalProps) => {
  const [messageContent, setMessageContent] = useState('');
  const [authorName, setAuthorName] = useState('');
  const [posting, setPosting] = useState(false);

  // Only initialize hooks when modal is open to prevent errors on page load
  const { messages, loading: messagesLoading, postMessage, deleteMessage } = open 
    ? useMessages() 
    : { messages: [], loading: false, postMessage: async () => {}, deleteMessage: async () => {} };
  
  const {
    documents,
    loading: documentsLoading,
    uploading,
    uploadDocument,
    downloadDocument,
    deleteDocument,
  } = open 
    ? useMessageDocuments() 
    : { 
        documents: [], 
        loading: false, 
        uploading: false, 
        uploadDocument: async () => {}, 
        downloadDocument: async () => {}, 
        deleteDocument: async () => {} 
      };

  const handlePostMessage = async () => {
    if (!messageContent.trim() || !authorName.trim()) return;

    setPosting(true);
    try {
      await postMessage(messageContent, authorName);
      setMessageContent('');
    } finally {
      setPosting(false);
    }
  };

  const handleUpload = async (file: File) => {
    if (!authorName.trim()) {
      alert('Please enter your name before uploading documents');
      return;
    }
    await uploadDocument(file, authorName);
  };

  const getMessageDocumentCount = (messageId: string) => {
    return documents.filter((doc) => doc.message_id === messageId).length;
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogOverlay className="bg-black/40" />
      <DialogContent className="max-w-[1400px] h-[85vh] overflow-hidden flex flex-col p-0">
        <DialogHeader className="bg-[#0E2C58] text-white p-4 rounded-t-lg flex-shrink-0 relative">
          <DialogTitle className="flex items-center gap-2 text-xl">
            <img src={c2cLogo} alt="C2C" className="h-6 w-6" />
            <MessageSquare className="h-5 w-5 text-[#FF6B1A]" />
            Message Board
          </DialogTitle>
          <button
            onClick={() => onOpenChange(false)}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-white hover:text-[#FF6B1A] transition-colors"
            aria-label="Close"
          >
            <X className="h-6 w-6" />
          </button>
        </DialogHeader>

        <div className="flex-1 overflow-hidden flex flex-col lg:flex-row gap-4 p-4 bg-gray-50">
          {/* Messages Section */}
          <div className="flex-1 flex flex-col min-h-0 bg-white rounded-lg border border-gray-200 overflow-hidden">
            <div className="p-4 border-b border-gray-200 bg-gray-50">
              <h3 className="text-[#0E2C58] font-bold text-lg">Messages</h3>
            </div>

            <ScrollArea className="flex-1 p-4">
              {messagesLoading ? (
                <div className="flex items-center justify-center h-40">
                  <Loader2 className="h-8 w-8 text-[#FF6B1A] animate-spin" />
                </div>
              ) : messages.length === 0 ? (
                <div className="text-center py-12 text-gray-500">
                  <MessageSquare className="h-12 w-12 mx-auto mb-3 text-gray-300" />
                  <p>No messages yet. Be the first to post!</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {messages.map((message) => (
                    <MessageCard
                      key={message.id}
                      message={message}
                      onDelete={deleteMessage}
                      documentCount={getMessageDocumentCount(message.id)}
                    />
                  ))}
                </div>
              )}
            </ScrollArea>

            {/* Message Input */}
            <div className="p-4 border-t border-gray-200 bg-white">
              <div className="space-y-3">
                <Input
                  placeholder="Your name"
                  value={authorName}
                  onChange={(e) => setAuthorName(e.target.value)}
                  className="border-gray-300 focus:border-[#0E2C58]"
                />
                <Textarea
                  placeholder="Type your message here..."
                  value={messageContent}
                  onChange={(e) => setMessageContent(e.target.value)}
                  className="min-h-[80px] resize-none border-gray-300 focus:border-[#0E2C58]"
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault();
                      handlePostMessage();
                    }
                  }}
                />
                <Button
                  onClick={handlePostMessage}
                  disabled={!messageContent.trim() || !authorName.trim() || posting}
                  className="w-full bg-[#0E2C58] hover:bg-[#0E2C58]/90 text-white"
                >
                  {posting ? (
                    <>
                      <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                      Posting...
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4 mr-2" />
                      Post Message
                    </>
                  )}
                </Button>
              </div>
            </div>
          </div>

          {/* Documents Section */}
          <div className="lg:w-[400px] flex flex-col min-h-0 bg-white rounded-lg border border-gray-200 overflow-hidden">
            <div className="p-4 border-b border-gray-200 bg-gray-50">
              <h3 className="text-[#0E2C58] font-bold text-lg">Documents</h3>
            </div>

            <div className="p-4 border-b border-gray-200">
              <DocumentUploadZone onUpload={handleUpload} uploading={uploading} />
            </div>

            <ScrollArea className="flex-1 p-4">
              {documentsLoading ? (
                <div className="flex items-center justify-center h-40">
                  <Loader2 className="h-8 w-8 text-[#FF6B1A] animate-spin" />
                </div>
              ) : documents.length === 0 ? (
                <div className="text-center py-12 text-gray-500">
                  <FileText className="h-12 w-12 mx-auto mb-3 text-gray-300" />
                  <p className="text-sm">No documents uploaded yet</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {documents.map((document) => (
                    <MessageDocumentCard
                      key={document.id}
                      document={document}
                      onDownload={downloadDocument}
                      onDelete={deleteDocument}
                    />
                  ))}
                </div>
              )}
            </ScrollArea>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};
