-- Create c2c_messages table
CREATE TABLE public.c2c_messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  content TEXT NOT NULL,
  author_name TEXT NOT NULL,
  is_pinned BOOLEAN DEFAULT false,
  category TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Create c2c_message_documents table
CREATE TABLE public.c2c_message_documents (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  message_id UUID REFERENCES public.c2c_messages(id) ON DELETE CASCADE,
  file_name TEXT NOT NULL,
  file_path TEXT NOT NULL,
  file_size INTEGER NOT NULL,
  file_type TEXT NOT NULL,
  uploaded_by TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Create storage bucket for message documents
INSERT INTO storage.buckets (id, name, public)
VALUES ('c2c-message-board', 'c2c-message-board', true)
ON CONFLICT (id) DO NOTHING;

-- Enable RLS on c2c_messages
ALTER TABLE public.c2c_messages ENABLE ROW LEVEL SECURITY;

-- Enable RLS on c2c_message_documents
ALTER TABLE public.c2c_message_documents ENABLE ROW LEVEL SECURITY;

-- Create policies for c2c_messages (public read/write since this is a password-protected app)
CREATE POLICY "Anyone can view messages"
  ON public.c2c_messages
  FOR SELECT
  USING (true);

CREATE POLICY "Anyone can insert messages"
  ON public.c2c_messages
  FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Anyone can delete messages"
  ON public.c2c_messages
  FOR DELETE
  USING (true);

-- Create policies for c2c_message_documents
CREATE POLICY "Anyone can view documents"
  ON public.c2c_message_documents
  FOR SELECT
  USING (true);

CREATE POLICY "Anyone can insert documents"
  ON public.c2c_message_documents
  FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Anyone can delete documents"
  ON public.c2c_message_documents
  FOR DELETE
  USING (true);

-- Storage policies for c2c-message-board bucket
CREATE POLICY "Public read access"
  ON storage.objects FOR SELECT
  USING (bucket_id = 'c2c-message-board');

CREATE POLICY "Public insert access"
  ON storage.objects FOR INSERT
  WITH CHECK (bucket_id = 'c2c-message-board');

CREATE POLICY "Public delete access"
  ON storage.objects FOR DELETE
  USING (bucket_id = 'c2c-message-board');

-- Create trigger for updated_at
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_c2c_messages_updated_at
  BEFORE UPDATE ON public.c2c_messages
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();

-- Enable realtime for messages
ALTER PUBLICATION supabase_realtime ADD TABLE public.c2c_messages;
ALTER PUBLICATION supabase_realtime ADD TABLE public.c2c_message_documents;