import { DashboardLayout } from '@/components/c2c/DashboardLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Progress } from '@/components/ui/progress';
import { FileText, Upload, Download, ExternalLink } from 'lucide-react';
import { DOCUMENT_CATEGORIES, REQUIRED_DOCUMENTS, getDocumentsByCategory } from '@/lib/c2c/documents';
import { supabase } from '@/integrations/supabase/client';
import { useState, useEffect } from 'react';
import { useToast } from '@/hooks/use-toast';

const Docs = () => {
  const categoryGroups = Object.entries(DOCUMENT_CATEGORIES);
  const { toast } = useToast();
  
  // Local state for checkboxes and uploaded files (persisted in localStorage)
  const [checkedDocuments, setCheckedDocuments] = useState<Record<string, boolean>>(() => {
    const saved = localStorage.getItem('c2c-checked-docs');
    return saved ? JSON.parse(saved) : {};
  });
  
  const [uploadedFiles, setUploadedFiles] = useState<Record<string, string>>(() => {
    const saved = localStorage.getItem('c2c-uploaded-files');
    return saved ? JSON.parse(saved) : {};
  });

  // Persist checkbox state to localStorage
  useEffect(() => {
    localStorage.setItem('c2c-checked-docs', JSON.stringify(checkedDocuments));
  }, [checkedDocuments]);

  // Persist uploaded files to localStorage
  useEffect(() => {
    localStorage.setItem('c2c-uploaded-files', JSON.stringify(uploadedFiles));
  }, [uploadedFiles]);

  const handleCheckboxToggle = (docKey: string) => {
    setCheckedDocuments(prev => ({
      ...prev,
      [docKey]: !prev[docKey]
    }));
  };

  const handleFileUpload = async (docKey: string, category: string) => {
    const input = document.createElement('input');
    input.type = 'file';
    input.onchange = async (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (!file) return;

      try {
        const filePath = `c2c-restoration/${category}/${docKey}/${file.name}`;
        
        const { error: uploadError } = await supabase.storage
          .from('c2c-documents')
          .upload(filePath, file, { upsert: true });

        if (uploadError) throw uploadError;

        // Update local state
        setUploadedFiles(prev => ({ ...prev, [docKey]: filePath }));
        setCheckedDocuments(prev => ({ ...prev, [docKey]: true }));

        toast({
          title: "Success",
          description: "File uploaded successfully",
        });
      } catch (error) {
        console.error('Error uploading file:', error);
        toast({
          title: "Error",
          description: "Failed to upload file",
          variant: "destructive"
        });
      }
    };
    input.click();
  };

  const getCompletionCount = (category: string) => {
    const categoryDocs = getDocumentsByCategory(category);
    const completed = categoryDocs.filter(doc => checkedDocuments[doc.key]).length;
    return { completed, total: categoryDocs.length };
  };

  const getOverallProgress = () => {
    const totalDocs = REQUIRED_DOCUMENTS.length;
    const completedDocs = REQUIRED_DOCUMENTS.filter(doc => checkedDocuments[doc.key]).length;
    return { completed: completedDocs, total: totalDocs, percentage: (completedDocs / totalDocs) * 100 };
  };

  const getProgressColor = (percentage: number) => {
    if (percentage === 0) return 'bg-gray-300';
    if (percentage < 30) return 'bg-slate-400';
    if (percentage < 70) return 'bg-blue-500';
    if (percentage < 100) return 'bg-amber-500';
    return 'bg-[#FF6B1A]'; // Orange when complete
  };

  const overallProgress = getOverallProgress();

  return (
    <DashboardLayout activePage="docs">
      <div className="space-y-6">
        {/* Hero Section */}
        <div className="bg-gradient-to-br from-[#0A2240] to-[#1e3a8a] text-white py-8 px-6 rounded-lg shadow-xl">
          <h1 className="text-3xl font-bold mb-2">Bid-Ready Documents</h1>
          <p className="text-lg text-blue-100 mb-4">
            Track and manage all required documents for government contract bidding eligibility
          </p>
          
          {/* Overall Progress */}
          <div className="bg-white/10 backdrop-blur rounded-lg p-4 border border-white/20">
            <div className="flex justify-between items-center mb-2">
              <span className="font-semibold">Overall Progress</span>
              <span className="text-2xl font-bold">{Math.round(overallProgress.percentage)}%</span>
            </div>
            <Progress 
              value={overallProgress.percentage} 
              className="h-3 bg-white/20"
              indicatorClassName="bg-[#FF6B1A]"
            />
          </div>
        </div>

        <Card className="border-[#FF6B1A]/20 shadow-lg">
          <CardHeader className="bg-gradient-to-r from-[#0A2240] to-[#0A2240]/90 text-white">
            <CardTitle className="text-2xl">Pre-Bid Mission Checklist</CardTitle>
            <CardDescription className="text-[#4A90E2]">
              Complete these steps to activate your bidding eligibility.
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-6">
            <p className="text-[#6B7280] mb-4 font-semibold">
              Must complete this checklist before bidding on government contracts.
            </p>
            <p className="text-[#6B7280] mb-4">
              Below is a comprehensive list of all documents required for proper business operations and compliance. 
              Check off documents as you complete them, or upload them directly if needed.
            </p>
            
            {/* Overall Progress Bar */}
            <div className="mb-6 p-4 bg-gradient-to-r from-[#F3F4F6] to-[#E5E7EB] rounded-lg border border-[#E5E7EB]">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-semibold text-[#0A2240]">Overall Progress</span>
                <span className="text-sm font-bold text-[#0A2240]">
                  {getOverallProgress().completed}/{getOverallProgress().total} documents ({Math.round(getOverallProgress().percentage)}%)
                </span>
              </div>
              <Progress 
                value={getOverallProgress().percentage} 
                className="h-3"
                indicatorClassName={getProgressColor(getOverallProgress().percentage)}
              />
            </div>
            
            <Accordion type="multiple" className="space-y-4">
              {categoryGroups.map(([key, title]) => {
                const categoryDocs = getDocumentsByCategory(key);
                const { completed, total } = getCompletionCount(key);
                
                return (
                  <AccordionItem key={key} value={key} className="border border-[#E5E7EB] rounded-lg">
                    <AccordionTrigger className="px-6 hover:no-underline bg-gradient-to-r from-[#F3F4F6] to-[#E5E7EB] rounded-t-lg">
                      <div className="flex flex-col gap-2 w-full">
                        <div className="flex items-center gap-3 w-full">
                          <FileText className="h-5 w-5 text-[#FF6B1A]" />
                          <span className="text-lg font-semibold text-[#0A2240]">{title}</span>
                          <span className="ml-auto text-sm text-[#6B7280] mr-4">
                            {completed}/{total} ({Math.round((completed / total) * 100)}%)
                          </span>
                        </div>
                        <div className="w-full pr-4">
                          <Progress 
                            value={(completed / total) * 100} 
                            className="h-2"
                            indicatorClassName={getProgressColor((completed / total) * 100)}
                          />
                        </div>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent className="px-6 pt-4 pb-4">
                      <div className="space-y-3">
                        {categoryDocs.map((doc) => (
                          <div 
                            key={doc.key}
                            className="flex items-start gap-4 p-4 bg-white border border-[#E5E7EB] rounded-lg hover:border-[#FF6B1A] transition-colors"
                          >
                            <Checkbox
                              checked={checkedDocuments[doc.key] || false}
                              onCheckedChange={() => handleCheckboxToggle(doc.key)}
                              className="mt-1"
                            />
                            <div className="flex-1">
                              <p className="font-semibold text-[#0A2240]">{doc.name}</p>
                              <p className="text-sm text-[#6B7280] mt-1">{doc.description}</p>
                            </div>
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => handleFileUpload(doc.key, doc.category)}
                              className="border-[#4A90E2] text-[#4A90E2] hover:bg-[#4A90E2] hover:text-white"
                            >
                              <Upload className="h-4 w-4 mr-2" />
                              Upload
                            </Button>
                          </div>
                        ))}
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                );
              })}
            </Accordion>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default Docs;
