import { BOOKING_ORIGIN, CALLBACK, cookieName, expiredCookie, oauthConfig, verifyOAuthState, OWNER, storeRefreshToken } from './lib/doxa-booking';
function reply(message: string,status: number) {
  return new Response(message,{status,headers:{'Content-Type':'text/plain; charset=utf-8','Cache-Control':'no-store','Set-Cookie':expiredCookie,'Referrer-Policy':'no-referrer'}});
}
export default async function handler(req: Request) {
  const url = new URL(req.url);
  if(req.method!=='GET'||url.origin!==BOOKING_ORIGIN) return reply('Not allowed.',403);
  try {
    const code = url.searchParams.get('code'), state = url.searchParams.get('state');
    const cookie = (req.headers.get('cookie')||'').split(';').map(s=>s.trim()).find(s=>s.startsWith(cookieName+'='))?.slice(cookieName.length+1);
    if(!code||!state||!cookie) return reply('Authorization cancelled or expired. Start again from the Doxa connection page.',400);
    const verifier = verifyOAuthState(cookie,state);
    const {clientId,clientSecret}=oauthConfig();
    const tokenResponse=await fetch('https://oauth2.googleapis.com/token',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:new URLSearchParams({client_id:clientId,client_secret:clientSecret,grant_type:'authorization_code',redirect_uri:CALLBACK,code,code_verifier:verifier}),signal:AbortSignal.timeout(8000)});
    if(!tokenResponse.ok) return reply('Google authorization was not completed. Start again.',400);
    const tokens=await tokenResponse.json();
    if(typeof tokens.access_token!=='string'||typeof tokens.refresh_token!=='string') return reply('Google did not provide an offline authorization. Start again.',400);
    const identityResponse=await fetch('https://openidconnect.googleapis.com/v1/userinfo',{headers:{Authorization:'Bearer '+tokens.access_token},signal:AbortSignal.timeout(8000)});
    if(!identityResponse.ok) return reply('Unable to verify the Google account.',400);
    const identity=await identityResponse.json();
    if(identity.email_verified!==true||String(identity.email).toLowerCase()!==OWNER) return reply('Please authorize using the approved Doxa consulting Google account.',403);
    // Reject partial consent before storing tokens.
    const scopes=new Set(String(tokens.scope||'').split(' '));
    if(!scopes.has('https://www.googleapis.com/auth/calendar.events.freebusy')||!scopes.has('https://www.googleapis.com/auth/calendar.events.owned')) return reply('Both calendar permissions are required. Please start again.',400);
    await storeRefreshToken(tokens.refresh_token);
    return reply('Doxa consulting calendar authorization saved securely. You may close this window. Live booking will be enabled only after verification.',200);
  } catch {
    return reply('Authorization failed or expired. Please start again. No credentials were displayed.',400);
  }
}
export const config={path:'/api/booking/google/callback'};
