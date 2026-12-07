import { db, email, json, rateLimit } from './_lib/server.js';
import { parseSongUrl } from './_lib/song.js';

export default async function handler(req, res) {
  if (req.method === 'GET') {
    const { data, error } = await db().from('app_settings').select('value').eq('key', 'SONG_URL').maybeSingle();
    if (error) return json(res, 500, { error: 'The song link is temporarily unavailable.' });
    return json(res, 200, parseSongUrl(data?.value) || { url: null, kind: null });
  }
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'GET, POST');
    return json(res, 405, { error: 'Method not allowed.' });
  }
  if (!rateLimit(req, 'song-signup', 8, 60000)) return json(res, 429, { error: 'Too many attempts. Please wait.' });
  const address = email(req.body?.email);
  if (!address || req.body?.subscribe !== true) {
    return json(res, 400, { error: 'Enter your email and check the consent box to sign up.' });
  }
  const { error } = await db().from('email_subscribers').upsert({
    email: address,
    consented_at: new Date().toISOString(),
    unsubscribed_at: null
  });
  if (error) return json(res, 500, { error: 'Could not save your signup. Please try again.' });
  return json(res, 200, { subscribed: true });
}
