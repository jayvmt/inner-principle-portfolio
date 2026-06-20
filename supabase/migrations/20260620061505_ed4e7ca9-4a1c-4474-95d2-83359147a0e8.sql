CREATE TABLE public.early_readers (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  first_name TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

GRANT INSERT ON public.early_readers TO anon, authenticated;
GRANT ALL ON public.early_readers TO service_role;

ALTER TABLE public.early_readers ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can sign up" ON public.early_readers
  FOR INSERT TO anon, authenticated
  WITH CHECK (true);