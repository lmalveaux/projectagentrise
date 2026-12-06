import { db, email, entryCutoffMs, FINAL_CLOSE_MS, FIRST_OPEN_MS, json, method, nextReset, rateLimit, requireAdmin, spinDay } from './_lib/server.js';

const notOpen = { error: 'Opens Dec 13 at 8 PM CT' };
const closed = { error: 'The Gift Vault is closed for the season.' };

export default async function handler(req, res) {
  if (!method(req, res, 'POST')) return;
  if (!rateLimit(req, 'spin', 8, 60000)) return json(res, 429, { error: 'Too many attempts. Please wait a minute.' });
  const address = email(req.body?.email);
  if (!address) return json(res, 400, { error: 'Enter a valid email address.' });
  const now = Date.now();
  const isTest = req.body?.test === true;
  if (now >= FINAL_CLOSE_MS) return json(res, 403, closed);
  if (!isTest && now < FIRST_OPEN_MS) return json(res, 403, notOpen);
  const client = isTest ? await requireAdmin(req, res) : db();
  if (!client) return;
  const { data, error } = await client.rpc('perform_spin', {
    p_email: address,
    p_is_test: isTest,
    p_premium_code: String(req.body?.premium_code || '').trim()
  });
  if (error) {
    if (error.code === 'GV001') return json(res, 403, closed);
    if (error.code === 'GV002') return json(res, 403, notOpen);
    if (error.code === 'GV003') return json(res, 403, { error: 'Turn on Test mode in Gift Vault Admin first.' });
    if (error.code === '23505' || /already spun/i.test(error.message)) return json(res, 409, { error: 'You already spun today. Come back at 8 PM CT.', already_spun: true, next_unlock: nextReset() });
    return json(res, 500, { error: 'The vault could not complete that spin.' });
  }
  const result = Array.isArray(data) ? data[0] : data;
  if (!result) return json(res, 500, { error: 'The vault did not return a gift.' });
  if (!isTest && req.body?.subscribe === true) {
    await client.from('email_subscribers').upsert({ email: address, consented_at: new Date(now).toISOString(), unsubscribed_at: null });
  }
  const mysterySantaEntered = !isTest && now >= FIRST_OPEN_MS && now <= entryCutoffMs();
  if (result.is_test || result.tier === 'premium') return json(res, 200, { ...result, mystery_santa_entered: mysterySantaEntered });
  const { data: premium } = await client.from('premium_rounds').select('prize_name,prize_type').eq('spin_day', spinDay(new Date(now))).maybeSingle();
  json(res, 200, { ...result, premium_prize_name: premium?.prize_name, premium_prize_type: premium?.prize_type, mystery_santa_entered: mysterySantaEntered });
}


