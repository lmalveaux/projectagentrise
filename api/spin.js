import { db, email, FINAL_CLOSE_MS, FIRST_OPEN_MS, json, method, nextReset, rateLimit, spinDay } from './_lib/server.js';

export default async function handler(req, res) {
  if (!method(req, res, 'POST')) return;
  if (!rateLimit(req, 'spin', 8, 60000)) return json(res, 429, { error: 'Too many attempts. Please wait a minute.' });
  const address = email(req.body?.email);
  if (!address) return json(res, 400, { error: 'Enter a valid email address.' });
  const now = Date.now();
  if (now < FIRST_OPEN_MS) return json(res, 403, { error: 'The Gift Vault opens December 13 at 8 PM CT.' });
  if (now >= FINAL_CLOSE_MS) return json(res, 403, { error: 'The Gift Vault is closed for the season.' });
  const day = spinDay(); const client = db();
  const { data, error } = await client.rpc('perform_spin', { p_email: address, p_spin_day: day });
  if (error) {
    if (error.code === '23505' || /already spun/i.test(error.message)) return json(res, 409, { error: 'You already spun today. Come back at 8 PM CT.', already_spun: true, next_unlock: nextReset() });
    return json(res, 500, { error: 'The vault could not complete that spin.' });
  }
  const result = Array.isArray(data) ? data[0] : data;
  const { data: premium } = await client.from('premium_rounds').select('prize_name,prize_type').eq('spin_day', day).maybeSingle();
  json(res, 200, { ...result, premium_prize_name: result.tier === 'download' ? premium?.prize_name : null, premium_prize_type: result.tier === 'download' ? premium?.prize_type : null });
}
