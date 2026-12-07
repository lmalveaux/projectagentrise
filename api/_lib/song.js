export function parseSongUrl(value) {
  if (typeof value !== 'string' || !value.trim()) return null;
  try {
    const url = new URL(value.trim());
    if (url.protocol !== 'https:' || url.username || url.password) return null;
    return { url: url.href, kind: /\.mp3$/i.test(url.pathname) ? 'mp3' : 'link' };
  } catch {
    return null;
  }
}

export const MUSIC_HUB_KEYS = [
  'SONG_URL', 'SONG_TITLE', 'SONG_COVER_URL',
  'NEW_MUSIC_TITLE', 'NEW_MUSIC_BLURB', 'NEW_MUSIC_SPOTIFY_URL',
  'COLLECTION_SPOTIFY_URL', 'MIXCLOUD_URL', 'KAYT_LIVE_URL'
];

export function parseSpotifyUrl(value, types) {
  const source = parseSongUrl(value);
  if (!source) return null;
  const url = new URL(source.url);
  if (url.port) return null;
  if (url.hostname === 'spotify.link' && /^\/[A-Za-z0-9]+\/?$/.test(url.pathname)) {
    return { url: url.href, embed_url: null };
  }
  if (url.hostname !== 'open.spotify.com') return null;
  const match = url.pathname.match(/^\/(?:intl-[a-z-]+\/)?(?:embed\/)?([a-z]+)\/([A-Za-z0-9]{22})\/?$/i);
  if (!match || !types.includes(match[1])) return null;
  const path = `/${match[1]}/${match[2]}`;
  return { url: `${url.origin}${path}`, embed_url: `${url.origin}/embed${path}` };
}

export const parseReleaseUrl = value => parseSpotifyUrl(value, ['track', 'album', 'playlist']);
export const parseCollectionUrl = value => parseSpotifyUrl(value, ['playlist', 'artist']);

export function parseStationUrl(value, domain) {
  const source = parseSongUrl(value);
  if (!source) return null;
  const { hostname, port } = new URL(source.url);
  return !port && (hostname === domain || hostname.endsWith(`.${domain}`)) ? source.url : null;
}
