import { db, email, json, method, rateLimit } from './_lib/server.js';

export default async function handler(req, res) {
  if (!method(req, res, 'POST')) return;
  if (!rateLimit(req, 'mystery-claim', 8, 60000)) return json(res, 429, { error: 'Too many attempts. Please wait.' });
  const address = email(req.body?.email);
  const name = String(req.body?.name || '').trim();
  if (!address || !name) return json(res, 400, { error: 'Name and email are required.' });
  const client = db();
  const { data: draw } = await client.from('grand_draw').select('id').eq('winner_email', address).order('drawn_at', { ascending: false }).limit(1).maybeSingle();
  if (!draw) return json(res, 404, { error: 'That email is not a drawn Mystery Santa winner.' });
  const { error } = await client.from('grand_draw_claims').insert({
    grand_draw_id: draw.id,
    name,
    email: address,
    phone: String(req.body?.phone || '').trim() || null,
    mailing_address: String(req.body?.mailing_address || '').trim() || null
  });
  if (error?.code === '23505') return json(res, 409, { error: 'This Mystery Santa prize was already claimed.' });
  if (error) return json(res, 500, { error: 'Could not save the claim.' });
  json(res, 200, { claimed: true });
}

