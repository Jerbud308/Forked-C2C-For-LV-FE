-- Enable Row Level Security on waterwise_customers_v2
ALTER TABLE public.waterwise_customers_v2 ENABLE ROW LEVEL SECURITY;

-- Create RLS policies for waterwise_customers_v2 (same as original table)
CREATE POLICY "Allow public read access" 
ON public.waterwise_customers_v2 
FOR SELECT 
USING (true);

CREATE POLICY "Allow public insert" 
ON public.waterwise_customers_v2 
FOR INSERT 
WITH CHECK (true);

-- Add timestamps for consistency
ALTER TABLE public.waterwise_customers_v2 
ADD COLUMN IF NOT EXISTS created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
ADD COLUMN IF NOT EXISTS updated_at TIMESTAMP WITH TIME ZONE DEFAULT now();

-- Add trigger for updated_at
CREATE TRIGGER update_waterwise_customers_v2_updated_at
BEFORE UPDATE ON public.waterwise_customers_v2
FOR EACH ROW
EXECUTE FUNCTION public.update_waterwise_customers_updated_at();