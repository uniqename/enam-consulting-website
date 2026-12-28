/**
 * Availability probe for Doxa's approved consulting calendar.
 * No OAuth credentials, calendar event metadata or busy windows are returned.
 * In particular, an unavailable integration is NOT treated as an empty calendar.
 */
import { createClient } from '@supabase/supabase-js';

export const OWNER_CALENDAR = 'consulting.enam@gmail.com';
const ZONE = 'America/New_York';
const SLOTS = ['09:00', '10:00', '11:00', '13:00', '14:00', '15:00', '16:00'];
const DURATIONS = { strategy: 60, mvp: 60, retainer: 60, ai: 60, quick: 15, intro: 30, 'clarity-sprint': 30 } as const;
type MeetingType = keyof typeof DURATIONS;
type Interval = { start: string; end: string };
type CalendarResult = { busy?: Interval[]; errors?: unknown[] };

class CalendarUnavailable extends Error {
  readonly code: string;
  constructor(code: string) { super('Calendar unavailable'); this.code = code; }
}

function json(body: object, status = 200) {
  return Response.json(body, { status, headers: { 'Cache-Control': 'no-store' } });
}

// Convert a local Eastern date/time to the corresponding UTC instant, including DST.
export function easternInstant(date: string, time: string) {
  const [year, month, day] = date.split('-').map(Number);
  const [hour, minute] = time.split(':').map(Number);
  const desired = Date.UTC(year, month - 1, day, hour, minute);
  let instant = desired;
  const fmt = new Intl.DateTimeFormat('en-US', { timeZone: ZONE, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' });
  for (let i = 0; i < 3; i++) {
    const parts = Object.fromEntries(fmt.formatToParts(new Date(instant)).map(p => [p.type, p.value]));
    const displayed = Date.UTC(Number(parts.year), Number(parts.month) - 1, Number(parts.day), Number(parts.hour), Number(parts.minute));
    instant += desired - displayed;
  }
  return new Date(instant);
}

function easternDate(now = new Date()) {
  return new Intl.DateTimeFormat('en-CA', { timeZone: ZONE, year: 'numeric', month: '2-digit', day: '2-digit' }).format(now);
}

function validDate(date: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return false;
  const stamp = new Date(date + 'T00:00:00Z');
  return Number.isFinite(stamp.getTime()) && stamp.toISOString().slice(0, 10) === date;
}

export function candidateSlots(date: string, type: MeetingType, now = new Date()) {
  if (!validDate(date) || !Object.hasOwn(DURATIONS, type)) return [];
  const weekday = new Date(date + 'T12:00:00Z').getUTCDay();
  if (weekday === 0 || weekday === 6) return [];
  // Approved retreat absence: no reservations or new client meetings.
  if (date >= '2027-01-31' && date <= '2027-02-09') return [];
  const today = easternDate(now);
  const latest = new Date(new Date(today + 'T00:00:00Z').getTime() + 28 * 86400000).toISOString().slice(0, 10);
  if (date < today || date > latest) return [];
  return SLOTS.map(time => {
    const start = easternInstant(date, time);
    const end = new Date(start.getTime() + DURATIONS[type] * 60000);
    return { time, start: start.toISOString(), end: end.toISOString() };
  }).filter(s => Date.parse(s.start) >= now.getTime() + 3600000);
}

async function getCalendarAccessToken() {
  const clientId = process.env.GOOGLE_CLIENT_ID;
  const clientSecret = process.env.GOOGLE_CLIENT_SECRET;
  if (!clientId || !clientSecret) throw new CalendarUnavailable('oauth_setup_required');
  let refreshToken = process.env.GOOGLE_CALENDAR_REFRESH_TOKEN || process.env.GOOGLE_REFRESH_TOKEN;
  if (!refreshToken) {
    const url = process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL;
    const key = process.env.SUPABASE_SERVICE_KEY || process.env.VITE_SUPABASE_SERVICE_KEY;
    if (!url || !key) throw new CalendarUnavailable('calendar_connection_required');
    const db = createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } });
    const { data, error } = await db.from('calendar_integrations').select('refresh_token').eq('user_email', OWNER_CALENDAR).eq('calendar_email', OWNER_CALENDAR).eq('provider', 'google').eq('is_active', true).maybeSingle();
    if (error || !data?.refresh_token) throw new CalendarUnavailable('calendar_connection_required');
    refreshToken = data.refresh_token;
  }
  const result = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ client_id: clientId, client_secret: clientSecret, refresh_token: refreshToken!, grant_type: 'refresh_token' }),
    signal: AbortSignal.timeout(8000),
  });
  if (!result.ok) throw new CalendarUnavailable('calendar_reauthorization_required');
  const token = await result.json();
  if (typeof token.access_token !== 'string' || !token.access_token) throw new CalendarUnavailable('calendar_reauthorization_required');
  return token.access_token as string;
}

export async function getBusy(start: string, end: string) {
  const accessToken = await getCalendarAccessToken();
  // Explicitly allowlisted calendar IDs only. No caller-directed calendar reads.
  const additional = (process.env.DOXA_BOOKING_BUSY_CALENDARS || '').split(',').map(s => s.trim()).filter(Boolean);
  const ids = [...new Set([OWNER_CALENDAR, ...additional])].slice(0, 10);
  const res = await fetch('https://www.googleapis.com/calendar/v3/freeBusy', {
    method: 'POST', headers: { Authorization: `Bearer ${accessToken}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ timeMin: start, timeMax: end, timeZone: ZONE, items: ids.map(id => ({ id })) }),
    signal: AbortSignal.timeout(8000),
  });
  if (!res.ok) throw new CalendarUnavailable('calendar_unavailable');
  const data = await res.json();
  const calendars = data.calendars as Record<string, CalendarResult> | undefined;
  if (!calendars || ids.some(id => !calendars[id] || calendars[id].errors?.length || !Array.isArray(calendars[id].busy))) throw new CalendarUnavailable('calendar_unavailable');
  return ids.flatMap(id => calendars[id].busy!);
}

export function freeSlots<T extends Interval>(slots: T[], busy: Interval[]) {
  if (busy.some(b => !Number.isFinite(Date.parse(b.start)) || !Number.isFinite(Date.parse(b.end)))) throw new CalendarUnavailable('calendar_unavailable');
  return slots.filter(slot => !busy.some(b => Date.parse(b.start) < Date.parse(slot.end) && Date.parse(b.end) > Date.parse(slot.start)));
}

export default async function handler(req: Request) {
  if (req.method !== 'GET') return json({ error: 'method_not_allowed' }, 405);
  const params = new URL(req.url).searchParams;
  const date = params.get('date') || easternDate();
  const type = (params.get('type') || 'intro') as MeetingType;
  if (!validDate(date) || !Object.hasOwn(DURATIONS, type)) return json({ error: 'invalid_request' }, 400);
  const today = easternDate();
  const latest = new Date(new Date(today + 'T00:00:00Z').getTime() + 28 * 86400000).toISOString().slice(0, 10);
  if (date < today || date > latest) return json({ error: 'outside_booking_horizon' }, 400);
  const dates = candidateSlots(date, type);
  try {
    // Even on closed days, check connection independently before reporting it as live.
    const start = easternInstant(date, '00:00').toISOString();
    const end = new Date(Date.parse(start) + 25 * 3600000).toISOString();
    const busy = await getBusy(start, end);
    const available = freeSlots(dates, busy);
    return json({ connected: true, date, timeZone: ZONE, available });
  } catch (error) {
    const code = error instanceof CalendarUnavailable ? error.code : 'calendar_unavailable';
    return json({ connected: false, error: code, available: [] }, 503);
  }
}

export const config = { path: '/api/booking/availability' };
