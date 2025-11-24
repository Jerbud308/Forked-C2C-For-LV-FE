-- Create storage bucket for C2C documents
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'c2c-documents',
  'c2c-documents',
  false,
  52428800, -- 50MB limit
  ARRAY[
    'application/pdf',
    'application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    'application/vnd.ms-excel',
    'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    'image/jpeg',
    'image/png',
    'image/webp'
  ]
);

-- Create consultants table
CREATE TABLE public.c2c_consultants (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE,
  phone TEXT,
  company_name TEXT NOT NULL,
  industry TEXT,
  onboarding_date DATE DEFAULT CURRENT_DATE,
  status TEXT DEFAULT 'active' CHECK (status IN ('active', 'inactive', 'completed')),
  notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create documents table
CREATE TABLE public.c2c_documents (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  consultant_id UUID REFERENCES public.c2c_consultants(id) ON DELETE CASCADE NOT NULL,
  document_key TEXT NOT NULL, -- e.g., 'articles_incorporation', 'operating_agreement'
  document_name TEXT NOT NULL,
  category TEXT NOT NULL, -- 'entity', 'operations', 'employee', 'financial', 'marketing'
  status TEXT DEFAULT 'not_started' CHECK (status IN ('not_started', 'in_progress', 'completed', 'not_applicable')),
  file_path TEXT, -- storage path if uploaded
  uploaded_at TIMESTAMP WITH TIME ZONE,
  completed_at TIMESTAMP WITH TIME ZONE,
  notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(consultant_id, document_key)
);

-- Enable RLS
ALTER TABLE public.c2c_consultants ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.c2c_documents ENABLE ROW LEVEL SECURITY;

-- RLS Policies for consultants (authenticated users can manage)
CREATE POLICY "Authenticated users can view consultants"
  ON public.c2c_consultants FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can insert consultants"
  ON public.c2c_consultants FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can update consultants"
  ON public.c2c_consultants FOR UPDATE
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can delete consultants"
  ON public.c2c_consultants FOR DELETE
  TO authenticated
  USING (true);

-- RLS Policies for documents
CREATE POLICY "Authenticated users can view documents"
  ON public.c2c_documents FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can insert documents"
  ON public.c2c_documents FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can update documents"
  ON public.c2c_documents FOR UPDATE
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can delete documents"
  ON public.c2c_documents FOR DELETE
  TO authenticated
  USING (true);

-- Storage policies for c2c-documents bucket
CREATE POLICY "Authenticated users can upload documents"
  ON storage.objects FOR INSERT
  TO authenticated
  WITH CHECK (bucket_id = 'c2c-documents');

CREATE POLICY "Authenticated users can view documents"
  ON storage.objects FOR SELECT
  TO authenticated
  USING (bucket_id = 'c2c-documents');

CREATE POLICY "Authenticated users can update documents"
  ON storage.objects FOR UPDATE
  TO authenticated
  USING (bucket_id = 'c2c-documents');

CREATE POLICY "Authenticated users can delete documents"
  ON storage.objects FOR DELETE
  TO authenticated
  USING (bucket_id = 'c2c-documents');

-- Trigger to update updated_at timestamp
CREATE TRIGGER update_c2c_consultants_updated_at
  BEFORE UPDATE ON public.c2c_consultants
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_c2c_documents_updated_at
  BEFORE UPDATE ON public.c2c_documents
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();

-- Create indexes for performance
CREATE INDEX idx_c2c_documents_consultant_id ON public.c2c_documents(consultant_id);
CREATE INDEX idx_c2c_documents_status ON public.c2c_documents(status);
CREATE INDEX idx_c2c_consultants_status ON public.c2c_consultants(status);