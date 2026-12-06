import { db, email, json, method, rateLimit } from './_lib/server.js';

export default async function handler(req, res) {
  if (!method(req, res, 'POST')) return;
  if (!rateLimit(req, 'unsubscribe', 8, 60000)) return json(res, 429, { error: 'Too many attempts. Please wait.' });
  const address = email(req.body?.email);
  if (!address) return json(res, 400, { error: 'Enter a valid email address.' });
  const { error } = await db().from('email_subscribers').update({ unsubscribed_at: new Date().toISOString() }).eq('email', address);
  if (error) return json(res, 500, { error: 'Could not save your unsubscribe request.' });
  json(res, 200, { ok: true });
}

