# Doxa booking: one-time authorization and launch checklist

The public URL /booking and all seven consultation types and prices are unchanged in this stage. The Doxa-owned booking ledger and Google conflict checking are additive. No credentials may be committed to GitHub. Do not activate confirmations until the owner verifies both calendars, database locking, email delivery, payment workflow (paid sessions only) and real Meet link creation.

## Existing services only
- Hosting: existing doxaandcollc Netlify project, production domain https://doxaandco.co.
- Google account approved for booking creation: consulting.enam@gmail.com.
- Database: existing Doxa Supabase project, not a new project and not another app's database.
- Email: existing Resend integration.
- Payments: preserve current consultation prices and existing Stripe account; auto-confirm paid sessions only after trusted server-side payment verification.

## Google Cloud setup
1. Open the existing Doxa Google Cloud project. Enable Google Calendar API, configure OAuth consent for the consulting account, using only the required scopes.
2. Create or reuse an OAuth 2.0 **web application** credential. Register the authorized redirect URI exactly:
   https://doxaandco.co/api/booking/google/callback
3. The authorization uses OpenID/email solely to verify the account, calendar.events.freebusy to read availability without personal event details, and calendar.events.owned to create events on owned calendars. An external app kept in Testing can have short-lived refresh tokens; verify Google publishing/verification requirements for the actual app and audience before treating the connection as persistent.
4. Do not paste the client secret or a refresh token into GitHub, a chat, client-side code or a VITE_ variable.

## Server-only configuration
Set in the **existing** Netlify site's server-side Functions environment:
- GOOGLE_CLIENT_ID: actual Google OAuth web client ID.
- GOOGLE_CLIENT_SECRET: actual OAuth web client secret.
- DOXA_BOOKING_SECRET: a newly generated 32-byte random secret represented as exactly 64 hexadecimal characters (generate locally with `openssl rand -hex 32`; keep private).
- SUPABASE_SERVICE_KEY: existing valid Doxa server-side service role key. Never use a VITE_ secret for the new code.
- SUPABASE_URL or existing VITE_SUPABASE_URL: existing Doxa project URL.
- Optional DOXA_BOOKING_BUSY_CALENDARS: comma-separated calendar IDs whose *busy/free* permission already belongs to the consulting account. If any configured calendar is not available, the scheduler must fail closed. Do not make other calendars public.

## Existing database migration
Apply database/migrations/003-doxa-booking-ledger.sql in the verified Doxa project. Run database/tests/003-doxa-booking-ledger-check.sql afterwards (transaction uses a temporary table only and rolls back). Verify that anonymous and authenticated website clients cannot access the token or reservation tables. Verify that overlapping reservations are rejected. Do not apply a migration to a different project's database.

## Authorization
After reviewed code is deployed with the above configuration, open https://doxaandco.co/api/booking/google/connect. Sign into only the approved consulting account, and approve the two calendar scopes. The server checks the account email, validates state and PKCE, and encrypts the refresh token in the server-only credentials table.
Verify that /api/booking/availability?type=intro reports connected:true with real slots. Confirm that busy times from both Doxa ledger and Google's free/busy result are filtered out; Google or database failure must return no slots with HTTP 503.

## Before activating actual appointments
- Finish and verify the booking submission flow: customer verification, atomic ledger claim, Google conflict recheck immediately before insertion, stable request ID, real Meet link, owner/client notifications, and paid-session verification using existing Stripe.
- Stop fake calendar availability when a verified connection cannot be reached; retain a clearly marked manual request option.
- Confirm recovery and rescheduling/cancellation logic, notification/reminder delivery, and simultaneous booking behavior. External calendar edits concurrent with API insertion are not transactionally lockable by Doxa, so recheck conflicts and reconcile; do not promise absolute prevention across independent systems.
- No Sunday/Saturday time slots; existing weekday windows, Eastern time, and the Jan 31–Feb 9 retreat blackout. UK/Ghana dates should be added to the calendar when confirmed.
- Test in a preview and mock providers without sending emails or making real charges. Obtain explicit approval before enabling automatic confirmation in production.
