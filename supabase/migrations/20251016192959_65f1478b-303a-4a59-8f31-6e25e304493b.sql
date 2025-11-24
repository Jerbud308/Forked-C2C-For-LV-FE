-- Add status tracking columns to waterwise_customers_v2
ALTER TABLE waterwise_customers_v2 
ADD COLUMN status text CHECK (status IN ('interested', 'not_interested')),
ADD COLUMN status_updated_at timestamp with time zone,
ADD COLUMN status_updated_by text;

-- Add UPDATE policy to allow updating status and notes
CREATE POLICY "Allow public updates to status and notes" 
ON waterwise_customers_v2
FOR UPDATE 
USING (true)
WITH CHECK (true);