import { db, email, json, rateLimit } from './_lib/server.js';
import { MUSIC_HUB_KEYS, parseCollectionUrl, parseReleaseUrl, parseSongUrl, parseStationUrl } from './_lib/song.js';

export default async function handler(req, res) {
  if (req.method === 'GET') {
    const { data, error } = await db().from('app_settings').select('key,value')
      .in('key', MUSIC_HUB_KEYS);
    if (error) {
      console.error('Music hub settings read failed', error.code);
      return json(res, 500, { error: 'Music links are temporarily unavailable.' });
    }
    const settings = Object.fromEntries(data.map(({ key, value }) => [key, value]));
    const song = parseSongUrl(settings.SONG_URL) || { url: null, kind: null };
    const release = parseReleaseUrl(settings.NEW_MUSIC_SPOTIFY_URL);
    return json(res, 200, {
      ...song,
      title: settings.SONG_TITLE || null,
      cover_url: parseSongUrl(settings.SONG_COVER_URL)?.url || null,
      new_music: release ? { url: release.url, title: settings.NEW_MUSIC_TITLE, blurb: settings.NEW_MUSIC_BLURB } : null,
      collection: parseCollectionUrl(settings.COLLECTION_SPOTIFY_URL),
      mixcloud_url: parseStationUrl(settings.MIXCLOUD_URL, 'mixcloud.com'),
      kayt_live_url: parseStationUrl(settings.KAYT_LIVE_URL, 'kaytfm.com')
    });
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
