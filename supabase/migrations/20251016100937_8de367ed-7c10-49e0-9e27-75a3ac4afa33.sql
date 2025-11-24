-- Create waterwise_customers table
CREATE TABLE waterwise_customers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  display_name TEXT NOT NULL,
  mobile_number TEXT,
  email TEXT,
  customer_type TEXT, -- 'homeowner' or 'business'
  lead_source TEXT,
  last_service_date TIMESTAMP WITH TIME ZONE,
  lifetime_value NUMERIC(10, 2) DEFAULT 0,
  street_line_1 TEXT,
  street_line_2 TEXT,
  city TEXT,
  state TEXT,
  postal_code TEXT,
  notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create index for better query performance
CREATE INDEX idx_waterwise_customers_display_name ON waterwise_customers(display_name);
CREATE INDEX idx_waterwise_customers_lifetime_value ON waterwise_customers(lifetime_value);
CREATE INDEX idx_waterwise_customers_last_service_date ON waterwise_customers(last_service_date);

-- Enable Row Level Security
ALTER TABLE waterwise_customers ENABLE ROW LEVEL SECURITY;

-- Create policy for public read access (password-protected at app level)
CREATE POLICY "Allow public read access" 
ON waterwise_customers 
FOR SELECT 
TO public 
USING (true);

-- Create policy for public insert (for data import)
CREATE POLICY "Allow public insert" 
ON waterwise_customers 
FOR INSERT 
TO public 
WITH CHECK (true);

-- Add trigger for updated_at
CREATE OR REPLACE FUNCTION update_waterwise_customers_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_waterwise_customers_updated_at
BEFORE UPDATE ON waterwise_customers
FOR EACH ROW
EXECUTE FUNCTION update_waterwise_customers_updated_at();