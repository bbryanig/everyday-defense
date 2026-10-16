CREATE TABLE public.members (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text NOT NULL UNIQUE,
  name text,
  access_token text NOT NULL UNIQUE DEFAULT encode(extensions.gen_random_bytes(24), 'hex'),
  has_basic boolean NOT NULL DEFAULT false,
  has_premium boolean NOT NULL DEFAULT false,
  has_progress boolean NOT NULL DEFAULT false,
  has_rewards boolean NOT NULL DEFAULT false,
  has_curriculum12 boolean NOT NULL DEFAULT false,
  has_fasttrack4 boolean NOT NULL DEFAULT false,
  has_custom_app boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE public.purchases (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  transaction_code text NOT NULL UNIQUE,
  member_id uuid NOT NULL REFERENCES public.members(id) ON DELETE CASCADE,
  product_id text,
  product_name text,
  entitlement text NOT NULL,
  status text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE public.custom_app_requests (
  member_id uuid PRIMARY KEY REFERENCES public.members(id) ON DELETE CASCADE,
  gym_name text NOT NULL,
  logo_url text,
  primary_color text,
  secondary_color text,
  contact_email text NOT NULL,
  notes text,
  status text NOT NULL DEFAULT 'received',
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT ALL ON public.members TO service_role;
GRANT ALL ON public.purchases TO service_role;
GRANT ALL ON public.custom_app_requests TO service_role;
ALTER TABLE public.members ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.purchases ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.custom_app_requests ENABLE ROW LEVEL SECURITY;