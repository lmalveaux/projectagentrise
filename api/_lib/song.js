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
