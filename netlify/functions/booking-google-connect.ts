import { oauthConfig, createOAuthState, CALLBACK, SCOPE, OWNER, BOOKING_ORIGIN, cookieName, cookieAttributes, response } from './lib/doxa-booking';
export default async function handler(req: Request) {
  if (req.method !== 'GET') return response({error:'method_not_allowed'},405);
  if (new URL(req.url).origin !== BOOKING_ORIGIN) return response({error:'Connect on the production Doxa domain only'},403);
  try {
    const {clientId} = oauthConfig();
    const {state,challenge,cookie} = createOAuthState();
    const url = new URL('https://accounts.google.com/o/oauth2/v2/auth');
    url.search = new URLSearchParams({
      client_id: clientId, redirect_uri: CALLBACK, response_type: 'code', scope: SCOPE,
      access_type: 'offline', prompt: 'consent', login_hint: OWNER, state,
      code_challenge: challenge, code_challenge_method: 'S256',
    }).toString();
    return new Response(null,{status:302,headers:{Location:url.toString(),'Set-Cookie':cookieName+'='+cookie+'; Max-Age=600'+cookieAttributes,'Cache-Control':'no-store'}});
  } catch {
    return response({error:'Calendar authorization setup required'},503);
  }
}
export const config={path:'/api/booking/google/connect'};
