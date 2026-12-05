import Busboy from 'busboy';
import crypto from 'node:crypto';
import { db, email, json, method, rateLimit } from './_lib/server.js';

export const config = { api: { bodyParser: false } };
const allowed = new Map([
  ['audio/mpeg', '.mp3'], ['audio/mp4', '.m4a'], ['audio/x-m4a', '.m4a'],
  ['audio/wav', '.wav'], ['audio/x-wav', '.wav'], ['video/mp4', '.mp4']
]);

function parse(req) {
  return new Promise((resolve, reject) => {
    const fields = {}; let upload = null; let tooLarge = false;
    const busboy = Busboy({ headers: req.headers, limits: { fileSize: 25 * 1024 * 1024, files: 1, fields: 30 } });
    busboy.on('field', (name, value) => { fields[name] = value; });
    busboy.on('file', (_name, stream, info) => {
      const chunks = []; const ext = allowed.get(info.mimeType);
      stream.on('limit', () => { tooLarge = true; });
      stream.on('data', chunk => chunks.push(chunk));
      stream.on('end', () => { if (ext) upload = { buffer: Buffer.concat(chunks), ext, mime: info.mimeType }; else if (info.filename) upload = { invalid: true }; });
    });
    busboy.on('error', reject);
    busboy.on('finish', () => tooLarge ? reject(new Error('File is larger than 25 MB.')) : resolve({ fields, upload }));
    req.pipe(busboy);
  });
}

export default async function handler(req, res) {
  if (!method(req, res, 'POST')) return;
  if (!rateLimit(req, 'drop', 4, 300000)) return json(res, 429, { error: 'Please wait before sending another recording.' });
  try {
    const { fields, upload } = await parse(req);
    if (fields.company) return json(res, 200, { accepted: true });
    const address = email(fields.email); const consent = fields.consent === 'true';
    const scriptIds = JSON.parse(fields.script_ids || '[]').map(Number).filter(Number.isInteger);
    if (!address || !fields.artist_name || !consent || !scriptIds.length) return json(res, 400, { error: 'Name, email, script, and consent are required.' });
    if (upload?.invalid) return json(res, 400, { error: 'Use MP3, M4A, WAV, or MP4.' });
    if (!upload && !fields.media_link) return json(res, 400, { error: 'Upload a recording or paste a media link.' });
    const client = db(); let mediaPath = null;
    if (upload) {
      mediaPath = `${new Date().toISOString().slice(0, 10)}/${crypto.randomUUID()}${upload.ext}`;
      const { error: uploadError } = await client.storage.from('drops').upload(mediaPath, upload.buffer, { contentType: upload.mime, upsert: false });
      if (uploadError) return json(res, 500, { error: 'Could not store the recording.' });
    }
    const { error } = await client.from('drop_submissions').insert({
      artist_name: fields.artist_name.trim(), email: address, website: fields.website || null,
      script_ids: scriptIds, custom_greeting: fields.custom_greeting || null,
      media_path: mediaPath, media_link: fields.media_link || null, consent: true
    });
    if (error) return json(res, 500, { error: 'Could not save the drop.' });
    json(res, 201, { accepted: true });
  } catch (error) { json(res, 400, { error: error.message || 'Invalid upload.' }); }
}
