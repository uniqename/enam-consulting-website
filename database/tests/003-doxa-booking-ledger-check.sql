-- Run after migration 003 in the existing Doxa database. No actual bookings are created.
BEGIN;
CREATE TEMP TABLE booking_ledger_check (LIKE public.doxa_booking_reservations INCLUDING ALL);
INSERT INTO booking_ledger_check(request_id,meeting_type,start_at,end_at,customer_name,customer_email,fee_cents,status)
VALUES(gen_random_uuid(),'intro','2099-02-02T14:00Z','2099-02-02T14:30Z','QA mock','qa@example.invalid',0,'held');
DO $$
BEGIN
  BEGIN
    INSERT INTO booking_ledger_check(request_id,meeting_type,start_at,end_at,customer_name,customer_email,fee_cents,status)
    VALUES(gen_random_uuid(),'intro','2099-02-02T14:15Z','2099-02-02T14:45Z','QA mock','qa@example.invalid',0,'held');
    RAISE EXCEPTION 'ERROR: overlapping range accepted';
  EXCEPTION WHEN exclusion_violation THEN NULL;
  END;
  IF has_table_privilege('anon','public.doxa_booking_reservations','SELECT') OR
     has_table_privilege('authenticated','public.doxa_booking_reservations','SELECT') OR
     has_table_privilege('anon','public.doxa_booking_calendar_credentials','SELECT') OR
     has_table_privilege('authenticated','public.doxa_booking_calendar_credentials','SELECT') THEN
    RAISE EXCEPTION 'ERROR: private booking or credential data exposed';
  END IF;
END $$;
INSERT INTO booking_ledger_check(request_id,meeting_type,start_at,end_at,customer_name,customer_email,fee_cents,status)
VALUES(gen_random_uuid(),'intro','2099-02-02T14:30Z','2099-02-02T15:00Z','QA mock','qa@example.invalid',0,'held');
ROLLBACK;
