import { db, email, json, method, rateLimit } from './_lib/server.js';

export default async function handler(req, res) {
  if (!method(req, res, 'POST')) return;
  if (!rateLimit(req, 'claim', 12, 60000)) return json(res, 429, { error: 'Too many attempts. Please wait.' });
  const address = email(req.body?.email); const id = Number(req.body?.spin_log_id);
  if (!address || !Number.isInteger(id)) return json(res, 400, { error: 'Invalid claim.' });
  const client = db();
  const { data: spin } = await client.from('spin_log').select('id,email,tier,prize_type,claimed').eq('id', id).eq('email', address).maybeSingle();
  if (!spin) return json(res, 404, { error: 'Spin not found.' });
  if (spin.claimed) return json(res, 409, { error: 'This gift was already claimed.' });
  const personalization = req.body?.personalization || {};
  if (!String(personalization.name || '').trim()) return json(res, 400, { error: 'A name is required.' });
  if (spin.tier === 'premium') {
    if (!personalization.us_18) return json(res, 400, { error: 'Premium prizes require U.S. residency and age 18+.' });
    if (!['tshirt', 'cup', 'poster'].includes(personalization.item)) return json(res, 400, { error: 'Choose a T-shirt, cup, or poster.' });
    if (personalization.item === 'tshirt' && !String(personalization.size || '').trim()) return json(res, 400, { error: 'Choose a T-shirt size.' });
    if (!['street', 'city', 'state', 'zip'].every(key => String(personalization[key] || '').trim())) {
      return json(res, 400, { error: 'A complete shipping address is required.' });
    }
  }
  const { error: updateError } = await client.from('spin_log').update({ personalization_data: personalization, claimed: true }).eq('id', id).eq('claimed', false);
  if (updateError) return json(res, 500, { error: 'Could not save the claim.' });
  const { error: claimError } = await client.from('gift_claims').insert({ spin_log_id: id });
  if (claimError) return json(res, 500, { error: 'Could not finish the claim.' });
  let downloadUrl = null;
  if (spin.tier === 'download') {
    const { data: log } = await client.from('spin_log').select('spin_day').eq('id', id).single();
    const { data: gift } = await client.from('gift_pool').select('download_url').eq('spin_day', log.spin_day).eq('active', true).single();
    downloadUrl = gift?.download_url || null;
  }
  json(res, 200, { claimed: true, download_url: downloadUrl });
}


