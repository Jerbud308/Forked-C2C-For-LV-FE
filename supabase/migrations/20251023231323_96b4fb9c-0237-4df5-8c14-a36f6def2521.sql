-- Create app_role enum for RBAC
CREATE TYPE public.app_role AS ENUM ('admin', 'user');

-- Create user_roles table for role-based access control
CREATE TABLE public.user_roles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  role app_role NOT NULL,
  UNIQUE (user_id, role)
);

-- Enable RLS on user_roles
ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;

-- Create security definer function to check roles (prevents recursive RLS)
CREATE OR REPLACE FUNCTION public.has_role(_user_id uuid, _role app_role)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.user_roles
    WHERE user_id = _user_id
      AND role = _role
  )
$$;

-- RLS policies for user_roles
CREATE POLICY "Users can view their own roles"
  ON public.user_roles FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Only admins can insert roles"
  ON public.user_roles FOR INSERT
  TO authenticated
  WITH CHECK (public.has_role(auth.uid(), 'admin'));

-- Create varsity_votes table with fraud detection columns
CREATE TABLE public.varsity_votes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  voter_name text NOT NULL,
  jersey_number text NOT NULL UNIQUE,
  queen_of_court text NOT NULL,
  funniest text NOT NULL,
  best_dancer text NOT NULL,
  best_cheerleader text NOT NULL,
  team_mom text NOT NULL,
  ip_address text,
  device_fingerprint text,
  is_flagged_ip boolean DEFAULT false,
  is_flagged_device boolean DEFAULT false,
  flag_reason text,
  created_at timestamp with time zone DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.varsity_votes ENABLE ROW LEVEL SECURITY;

-- RLS policy for public read access
CREATE POLICY "Allow public read access"
  ON public.varsity_votes FOR SELECT
  TO public
  USING (true);

-- Create jv_votes table with same structure
CREATE TABLE public.jv_votes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  voter_name text NOT NULL,
  jersey_number text NOT NULL UNIQUE,
  queen_of_court text NOT NULL,
  funniest text NOT NULL,
  best_dancer text NOT NULL,
  best_cheerleader text NOT NULL,
  team_mom text NOT NULL,
  ip_address text,
  device_fingerprint text,
  is_flagged_ip boolean DEFAULT false,
  is_flagged_device boolean DEFAULT false,
  flag_reason text,
  created_at timestamp with time zone DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.jv_votes ENABLE ROW LEVEL SECURITY;

-- RLS policy for public read access
CREATE POLICY "Allow public read access"
  ON public.jv_votes FOR SELECT
  TO public
  USING (true);