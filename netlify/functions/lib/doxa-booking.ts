import { createClient } from '@supabase/supabase-js';
import { createCipheriv, createDecipheriv, createHash, createHmac, randomBytes, timingSafeEqual } from 'node:crypto';

export const OWNER = 'consulting.enam@gmail.com';
export const BOOKING_ORIGIN = 'https://doxaandco.co';
export const CALLBACK = BOOKING_ORIGIN + '/api/booking/google/callback';
export const SCOPE = 'openid email https://www.googleapis.com/auth/calendar.events.freebusy https://www.googleapis.com/auth/calendar.events.owned';
export const response = (body: object, status = 200) => Response.json(body, { status, headers: { 'Cache-Control': 'no-store' } });

export function database() {
  const url = process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_KEY;
  if (!url || !key) throw new Error('Database not configured');
  return createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } });
}
export function oauthConfig() {
  const clientId = process.env.GOOGLE_CLIENT_ID;
  const clientSecret = process.env.GOOGLE_CLIENT_SECRET;
  if (!clientId || !clientSecret) throw new Error('Google OAuth setup required');
  return { clientId, clientSecret };
}
function key() {
  const secret = process.env.DOXA_BOOKING_SECRET;
  if (!secret || !/^[0-9a-f]{64}$/i.test(secret)) throw new Error('Booking encryption key missing');
  return Buffer.from(secret, 'hex');
}
export function encryptToken(token: string) {
  const iv = randomBytes(12);
  const cipher = createCipheriv('aes-256-gcm', key(), iv);
  cipher.setAAD(Buffer.from('doxa-booking-google:' + OWNER));
  return [iv, cipher.update(token, 'utf8'), cipher.final(), cipher.getAuthTag()].map(b => b.toString('base64url')).join('.');
}
export function decryptToken(ciphertext: string) {
  const parts = ciphertext.split('.').map(s => Buffer.from(s, 'base64url'));
  if (parts.length !== 4) throw new Error('Invalid token storage');
  const decipher = createDecipheriv('aes-256-gcm', key(), parts[0]);
  decipher.setAAD(Buffer.from('doxa-booking-google:' + OWNER));
  decipher.setAuthTag(parts[3]);
  return Buffer.concat([decipher.update(Buffer.concat([parts[1], parts[2]])), decipher.final()]).toString('utf8');
}
const sign = (value: string) => createHmac('sha256', key()).update(value).digest('base64url');
export function createOAuthState() {
  const state = randomBytes(32).toString('base64url');
  const verifier = randomBytes(48).toString('base64url');
  const exp = Date.now() + 600000;
  const body = Buffer.from(JSON.stringify({ state, verifier, exp })).toString('base64url');
  const cookie = body + '.' + sign(body);
  return { state, verifier, cookie, challenge: createHash('sha256').update(verifier).digest('base64url') };
}
export function verifyOAuthState(cookie: string, state: string) {
  const [body, mac, extra] = cookie.split('.');
  if (!body || !mac || extra) throw new Error('Invalid state');
  const a = Buffer.from(mac), b = Buffer.from(sign(body));
  if (a.length !== b.length || !timingSafeEqual(a, b)) throw new Error('Invalid state');
  const data = JSON.parse(Buffer.from(body, 'base64url').toString('utf8'));
  if (!state || data.state !== state || !Number.isFinite(data.exp) || data.exp <= Date.now() || typeof data.verifier !== 'string') throw new Error('Invalid or expired state');
  return data.verifier as string;
}
export const cookieName = '__Host-doxa-google-state';
export const cookieAttributes = '; Path=/; Secure; HttpOnly; SameSite=Lax';
export const expiredCookie = cookieName + '=; Max-Age=0' + cookieAttributes;

export async function storeRefreshToken(token: string) {
  const {error} = await database().from('doxa_booking_calendar_credentials').upsert({account: OWNER, refresh_token_ciphertext: encryptToken(token), connected_at: new Date().toISOString()}, {onConflict:'account'});
  if (error) throw new Error('Cannot save calendar authorization');
}
export async function loadRefreshToken() {
  // Optional preconfigured server-only token, not exposed to the client bundle.
  if (process.env.GOOGLE_CALENDAR_REFRESH_TOKEN) return process.env.GOOGLE_CALENDAR_REFRESH_TOKEN;
  const {data,error} = await database().from('doxa_booking_calendar_credentials').select('refresh_token_ciphertext').eq('account',OWNER).maybeSingle();
  if (error || !data?.refresh_token_ciphertext) throw new Error('Calendar connection required');
  return decryptToken(data.refresh_token_ciphertext);
}
