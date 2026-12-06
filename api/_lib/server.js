import { createClient } from '@supabase/supabase-js';

const buckets = new Map();
export const FIRST_OPEN_MS = Date.parse('2026-12-13T20:00:00-06:00');
export const FINAL_CLOSE_MS = Date.parse('2026-12-25T20:00:00-06:00');
export const MYSTERY_TEASER_END_MS = Date.parse('2026-12-24T20:00:00-06:00');
export const entryCutoffMs = () => Date.parse(process.env.ENTRY_CUTOFF || '2026-12-24T21:00:00-06:00');

export function db() {
  if (!process.env.SUPABASE_URL || !process.env.SUPABASE_SERVICE_ROLE_KEY) throw new Error('Server database environment is not configured.');
  return createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY, { auth: { persistSession: false, autoRefreshToken: false } });
}

export function json(res, status, body) {
  res.status(status).setHeader('Cache-Control', 'no-store').json(body);
}

export function method(req, res, allowed) {
  if (req.method !== allowed) { res.setHeader('Allow', allowed); json(res, 405, { error: 'Method not allowed.' }); return false; }
  return true;
}

export function email(value) {
  const normalized = String(value || '').trim().toLowerCase();
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalized) ? normalized : null;
}

export function ip(req) {
  return String(req.headers['x-forwarded-for'] || req.socket?.remoteAddress || 'unknown').split(',')[0].trim();
}

export function rateLimit(req, scope, limit = 12, windowMs = 60000) {
  const key = `${scope}:${ip(req)}`; const now = Date.now();
  const current = buckets.get(key) || { start: now, count: 0 };
  if (now - current.start > windowMs) { current.start = now; current.count = 0; }
  current.count += 1; buckets.set(key, current);
  return current.count <= limit;
}

function ctParts(now = new Date()) {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'America/Chicago', year: 'numeric', month: '2-digit', day: '2-digit',
    hour: '2-digit', minute: '2-digit', second: '2-digit', hourCycle: 'h23'
  }).formatToParts(now);
  return Object.fromEntries(parts.filter(p => p.type !== 'literal').map(p => [p.type, Number(p.value)]));
}

export function spinDay(now = new Date()) {
  const p = ctParts(now);
  return new Date(Date.UTC(p.year, p.month - 1, p.day, p.hour - 20, p.minute, p.second)).toISOString().slice(0, 10);
}

export function nextReset(now = new Date()) {
  const p = ctParts(now); const today = `${p.year}-${String(p.month).padStart(2, '0')}-${String(p.day).padStart(2, '0')}`;
  const currentOffset = new Intl.DateTimeFormat('en-US', { timeZone: 'America/Chicago', timeZoneName: 'longOffset' }).formatToParts(now).find(x => x.type === 'timeZoneName').value.replace('GMT', '');
  const candidate = new Date(`${today}T20:00:00${currentOffset}`);
  if (now < candidate) return candidate.toISOString();
  const tomorrow = new Date(Date.UTC(p.year, p.month - 1, p.day + 1));
  const date = tomorrow.toISOString().slice(0, 10);
  return new Date(`${date}T20:00:00${currentOffset}`).toISOString();
}

export async function requireAdmin(req, res) {
  const token = String(req.headers.authorization || '').replace(/^Bearer\s+/i, '');
  if (!token) { json(res, 401, { error: 'Sign in required.' }); return null; }
  const client = db(); const { data, error: authError } = await client.auth.getUser(token);
  const allowed = String(process.env.ADMIN_EMAIL || '').trim().toLowerCase();
  if (authError || !data.user?.email || data.user.email.toLowerCase() !== allowed) { json(res, 403, { error: 'This account is not authorized.' }); return null; }
  return client;
}


