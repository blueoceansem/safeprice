CREATE TABLE public.trial_signups (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  whatsapp text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT ALL ON public.trial_signups TO service_role;
ALTER TABLE public.trial_signups ENABLE ROW LEVEL SECURITY;
CREATE INDEX trial_signups_created_at_idx ON public.trial_signups (created_at DESC);