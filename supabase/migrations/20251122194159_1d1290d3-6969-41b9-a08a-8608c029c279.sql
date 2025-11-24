-- Create opportunities table
CREATE TABLE opportunities (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  solicitation_number TEXT UNIQUE,
  title TEXT NOT NULL,
  agency TEXT,
  naics_code TEXT,
  set_aside_type TEXT,
  location TEXT,
  posted_date DATE,
  deadline_date DATE,
  estimated_value DECIMAL(12,2),
  status TEXT DEFAULT 'new' CHECK (status IN ('new', 'analyzing', 'reviewed', 'bidding', 'submitted', 'won', 'lost', 'pass')),
  notes TEXT,
  assigned_to TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create bid_documents table
CREATE TABLE bid_documents (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  opportunity_id UUID REFERENCES opportunities(id) ON DELETE CASCADE,
  file_name TEXT NOT NULL,
  file_path TEXT NOT NULL,
  file_size INTEGER,
  mime_type TEXT,
  page_count INTEGER,
  upload_date TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  processing_status TEXT DEFAULT 'pending' CHECK (processing_status IN ('pending', 'ocr_processing', 'ocr_completed', 'ai_processing', 'completed', 'failed')),
  ocr_completed_at TIMESTAMP WITH TIME ZONE,
  analysis_completed_at TIMESTAMP WITH TIME ZONE,
  error_message TEXT
);

-- Create bid_analysis table
CREATE TABLE bid_analysis (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  opportunity_id UUID REFERENCES opportunities(id) ON DELETE CASCADE,
  document_id UUID REFERENCES bid_documents(id) ON DELETE CASCADE,
  
  -- Extracted fields
  scope_summary TEXT,
  technical_requirements JSONB DEFAULT '[]'::jsonb,
  submission_requirements JSONB DEFAULT '[]'::jsonb,
  qualifications_required JSONB DEFAULT '[]'::jsonb,
  timeline_schedule JSONB DEFAULT '{}'::jsonb,
  insurance_bonding JSONB DEFAULT '{}'::jsonb,
  pricing_structure JSONB DEFAULT '{}'::jsonb,
  prevailing_wage BOOLEAN,
  site_conditions TEXT,
  questions_flagged JSONB DEFAULT '[]'::jsonb,
  
  -- Fit scoring
  fit_score INTEGER CHECK (fit_score >= 0 AND fit_score <= 100),
  confidence_level TEXT CHECK (confidence_level IN ('high', 'medium', 'low')),
  red_flags JSONB DEFAULT '[]'::jsonb,
  
  -- Processing metadata
  raw_ocr_text TEXT,
  analysis_timestamp TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  processing_time_seconds INTEGER,
  
  UNIQUE(opportunity_id, document_id)
);

-- Create indexes for performance
CREATE INDEX idx_opportunities_status ON opportunities(status);
CREATE INDEX idx_opportunities_deadline ON opportunities(deadline_date);
CREATE INDEX idx_bid_documents_opportunity ON bid_documents(opportunity_id);
CREATE INDEX idx_bid_documents_status ON bid_documents(processing_status);
CREATE INDEX idx_bid_analysis_opportunity ON bid_analysis(opportunity_id);

-- Add trigger to opportunities table for updated_at
CREATE TRIGGER update_opportunities_updated_at
    BEFORE UPDATE ON opportunities
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

-- Enable Row Level Security (RLS)
ALTER TABLE opportunities ENABLE ROW LEVEL SECURITY;
ALTER TABLE bid_documents ENABLE ROW LEVEL SECURITY;
ALTER TABLE bid_analysis ENABLE ROW LEVEL SECURITY;

-- Create policies for authenticated access
CREATE POLICY "Allow all access for everyone" ON opportunities
    FOR ALL USING (true);

CREATE POLICY "Allow all access for everyone" ON bid_documents
    FOR ALL USING (true);

CREATE POLICY "Allow all access for everyone" ON bid_analysis
    FOR ALL USING (true);