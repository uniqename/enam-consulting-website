-- Isolated Doxa booking ledger. Apply ONLY to the existing Doxa Supabase project.
-- No modifications to legacy meetings, contacts, private links, or app databases.
BEGIN;

CREATE TABLE IF NOT EXISTS public.doxa_booking_calendar_credentials (
  account text PRIMARY KEY CHECK (account = 'consulting.enam@gmail.com'),
  refresh_token_ciphertext text NOT NULL,
  connected_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE public.doxa_booking_calendar_credentials ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.doxa_booking_calendar_credentials FROM PUBLIC, anon, authenticated;
GRANT SELECT, INSERT, UPDATE ON public.doxa_booking_calendar_credentials TO service_role;

CREATE TABLE IF NOT EXISTS public.doxa_booking_reservations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  request_id uuid NOT NULL UNIQUE,
  meeting_type text NOT NULL CHECK (meeting_type IN ('strategy','mvp','retainer','ai','quick','intro','clarity-sprint')),
  start_at timestamptz NOT NULL,
  end_at timestamptz NOT NULL,
  customer_name text NOT NULL CHECK (char_length(customer_name) BETWEEN 1 AND 150),
  customer_email text NOT NULL CHECK (char_length(customer_email) BETWEEN 3 AND 254),
  phone text NOT NULL DEFAULT '',
  company text NOT NULL DEFAULT '',
  agenda text NOT NULL DEFAULT '',
  guest_emails text[] NOT NULL DEFAULT '{}',
  fee_cents integer NOT NULL,
  status text NOT NULL DEFAULT 'held' CHECK (status IN ('held','payment_pending','syncing','confirmed','attention','expired','cancelled')),
  hold_until timestamptz,
  google_event_id text UNIQUE,
  google_meet_url text,
  stripe_session_id text UNIQUE,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  CHECK (end_at > start_at),
  CHECK (end_at - start_at =
    CASE meeting_type WHEN 'quick' THEN interval '15 minutes' WHEN 'intro' THEN interval '30 minutes' WHEN 'clarity-sprint' THEN interval '30 minutes' ELSE interval '60 minutes' END),
  CHECK (fee_cents = CASE meeting_type WHEN 'strategy' THEN 35000 WHEN 'mvp' THEN 50000 WHEN 'ai' THEN 25000 WHEN 'quick' THEN 7500 ELSE 0 END),
  CHECK (status <> 'confirmed' OR google_event_id IS NOT NULL),
  EXCLUDE USING gist (tstzrange(start_at,end_at,'[)') WITH &&)
    WHERE (status IN ('held','payment_pending','syncing','confirmed','attention'))
);
ALTER TABLE public.doxa_booking_reservations ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.doxa_booking_reservations FROM PUBLIC, anon, authenticated;
GRANT SELECT, INSERT, UPDATE ON public.doxa_booking_reservations TO service_role;
CREATE INDEX IF NOT EXISTS doxa_booking_reservations_start_idx ON public.doxa_booking_reservations(start_at);

-- Server-only availability, never returns client names, emails, agenda or notes.
CREATE OR REPLACE FUNCTION public.doxa_booking_busy(p_start timestamptz, p_end timestamptz)
RETURNS TABLE(start_at timestamptz, end_at timestamptz)
LANGUAGE sql STABLE SECURITY INVOKER SET search_path = ''
AS $$
  SELECT r.start_at, r.end_at FROM public.doxa_booking_reservations r
  WHERE r.start_at < p_end AND r.end_at > p_start
    AND (r.status IN ('payment_pending','syncing','confirmed','attention')
      OR (r.status = 'held' AND (r.hold_until IS NULL OR r.hold_until > now())))
$$;
REVOKE ALL ON FUNCTION public.doxa_booking_busy(timestamptz,timestamptz) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.doxa_booking_busy(timestamptz,timestamptz) TO service_role;

-- Claim a range atomically after email verification by the booking application.
-- Only uncommitted held rows may expire automatically. Paid or syncing bookings
-- must be reconciled, not silently released if a provider response is uncertain.
CREATE OR REPLACE FUNCTION public.doxa_booking_claim(
  p_request_id uuid, p_type text, p_start timestamptz, p_end timestamptz,
  p_name text, p_email text, p_phone text, p_company text, p_agenda text, p_guests text[], p_fee integer)
RETURNS uuid
LANGUAGE plpgsql SECURITY INVOKER SET search_path = ''
AS $$
DECLARE booking_id uuid;
BEGIN
  PERFORM pg_catalog.pg_advisory_xact_lock(62851228);
  SELECT id INTO booking_id FROM public.doxa_booking_reservations WHERE request_id=p_request_id;
  IF booking_id IS NOT NULL THEN RETURN booking_id; END IF;
  IF p_start < now() + interval '1 hour' OR p_start > now() + interval '29 days' THEN
    RAISE EXCEPTION 'outside booking horizon' USING ERRCODE='22023';
  END IF;
  IF extract(isodow FROM p_start AT TIME ZONE 'America/New_York') NOT BETWEEN 1 AND 5
    OR (p_start AT TIME ZONE 'America/New_York')::time NOT IN ('09:00','10:00','11:00','13:00','14:00','15:00','16:00')
    OR (p_start AT TIME ZONE 'America/New_York')::date BETWEEN DATE '2027-01-31' AND DATE '2027-02-09' THEN
    RAISE EXCEPTION 'outside business availability' USING ERRCODE='22023';
  END IF;
  UPDATE public.doxa_booking_reservations SET status='expired',updated_at=now()
    WHERE status='held' AND hold_until <= now();
  INSERT INTO public.doxa_booking_reservations(request_id,meeting_type,start_at,end_at,customer_name,customer_email,phone,company,agenda,guest_emails,fee_cents,hold_until)
  VALUES(p_request_id,p_type,p_start,p_end,p_name,p_email,p_phone,p_company,p_agenda,p_guests,p_fee,now()+interval '15 minutes')
  RETURNING id INTO booking_id;
  RETURN booking_id;
END;
$$;
REVOKE ALL ON FUNCTION public.doxa_booking_claim(uuid,text,timestamptz,timestamptz,text,text,text,text,text,text[],integer) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.doxa_booking_claim(uuid,text,timestamptz,timestamptz,text,text,text,text,text,text[],integer) TO service_role;
COMMIT;
