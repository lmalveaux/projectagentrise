import { db, email, json, rateLimit } from './_lib/server.js';
import { decodeMessageSettings, messageAvailability, MESSAGE_SETTING, normalizePhone } from './_lib/message-hours.js';
import { notifyNewMessage } from './_lib/message-notify.js';

export default async function handler(req, res) {
  if (req.method === 'GET') {
    try {
      const { data, error } = await db().from('app_settings').select('value').eq('key', MESSAGE_SETTING).maybeSingle();
      if (error) throw error;
      return json(res, 200, messageAvailability(decodeMessageSettings(data?.value)));
    } catch (error) {
      console.warn('Message availability lookup failed', error.code || 'configuration');
      return json(res, 503, { error: 'Message hours are temporarily unavailable.' });
    }
  }
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'GET, POST');
    return json(res, 405, { error: 'Method not allowed.' });
  }
  if (!rateLimit(req, 'listener-message', 4, 600000)) {
    return json(res, 429, { error: 'Too many messages. Please try again in a few minutes.' });
  }
  if (req.body?.website) return json(res, 200, { saved: true });

  const name = typeof req.body?.name === 'string' ? req.body.name.trim() : '';
  const input = typeof req.body?.contact === 'string' ? req.body.contact.trim() : '';
  const contact = input.length <= 254 ? email(input) || normalizePhone(input) : '';
  const message = typeof req.body?.message === 'string' ? req.body.message.trim() : '';
  if (!name || name.length > 120 || !contact || !message || message.length > 1000) {
    return json(res, 400, { error: 'Enter your name, one valid email or phone number, and a message of up to 1,000 characters.' });
  }
  const { data, error } = await db().from('messages').insert({
    name, contact, message, consent: req.body?.consent === true
  }).select('id').single();
  if (error) return json(res, 503, { error: 'Your message could not be saved. Please try again later.' });
  await notifyNewMessage(data.id);
  return json(res, 201, { saved: true });
}
