-- Create bid-documents storage bucket (private)
INSERT INTO storage.buckets (id, name, public)
VALUES ('bid-documents', 'bid-documents', false);

-- Allow authenticated users to upload
CREATE POLICY "Allow authenticated uploads"
ON storage.objects FOR INSERT
TO authenticated
WITH CHECK (bucket_id = 'bid-documents');

-- Allow authenticated users to read
CREATE POLICY "Allow authenticated reads"
ON storage.objects FOR SELECT
TO authenticated
USING (bucket_id = 'bid-documents');

-- Allow service role full access
CREATE POLICY "Allow service role full access"
ON storage.objects FOR ALL
TO service_role
USING (bucket_id = 'bid-documents');