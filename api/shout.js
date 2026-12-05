import { db, email, json, method, rateLimit } from './_lib/server.js';

export default async function handler(req, res) {
  if (!method(req, res, 'POST')) return;
  if (!rateLimit(req, 'shout', 5, 300000)) return json(res, 429, { error: 'Please wait before sending another shout-out.' });
  if (req.body?.company) return json(res, 200, { accepted: true });
  const address = email(req.body?.email);
  if (!address || !req.body?.artist_name || !req.body?.event_name || !req.body?.event_date || !req.body?.venue) return json(res, 400, { error: 'Complete all required fields.' });
  if (!req.body?.consent) return json(res, 400, { error: 'Broadcast consent is required.' });
  if (String(req.body?.message || '').length > 300) return json(res, 400, { error: 'Message must be 300 characters or less.' });
  const payload = {
    shout_type: 'event', artist_name: String(req.body.artist_name).trim(), email: address,
    submitter_role: req.body.submitter_role, organization: req.body.organization || null,
    event_name: req.body.event_name, event_date: req.body.event_date, event_time: req.body.event_time || null,
    venue: req.body.venue, link: req.body.link || null, message: req.body.message || null,
    spoken_link: req.body.spoken_link || null, consent: true, source: 'public'
  };
  const { error } = await db().from('shout_outs').insert(payload);
  if (error) return json(res, 500, { error: 'Could not save your shout-out.' });
  json(res, 201, { accepted: true });
}
