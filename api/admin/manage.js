import { randomInt } from 'node:crypto';
import { MUSIC_HUB_KEYS, parseCollectionUrl, parseReleaseUrl, parseSongUrl, parseStationUrl } from '../_lib/song.js';
import { json, method, requireAdmin, spinDay } from '../_lib/server.js';
import { FACEBOOK_SETTING, loadMessageSettings, MESSAGE_SETTING, validateFacebookUrl, validateMessageSettings } from '../_lib/message-hours.js';
import { notificationConfigured } from '../_lib/message-notify.js';

const csvCell = value => `"${String(value ?? '').replaceAll('"', '""')}"`;
const drawStart = '2026-12-13T20:00:00-06:00';
const drawCutoff = () => process.env.ENTRY_CUTOFF || '2026-12-24T21:00:00-06:00';
const maskEmail = value => {
  const [local, domain] = String(value).split('@');
  return `${local.slice(0, 1)}${'*'.repeat(Math.max(2, local.length - 1))}@${domain}`;
};

async function eligibleEmails(client) {
  const [{ data: spins }, { data: prior }] = await Promise.all([
    client.from('spin_log').select('email').eq('is_test', false).gte('created_at', drawStart).lte('created_at', drawCutoff()),
    client.from('grand_draw').select('winner_email')
  ]);
  const excluded = new Set((prior || []).map(row => row.winner_email));
  return [...new Set((spins || []).map(row => row.email))].filter(value => !excluded.has(value));
}

export default async function handler(req, res) {
  const client = await requireAdmin(req, res); if (!client) return;
  if (req.method === 'GET') {
    const view = String(req.query.view || 'dashboard');
    if (view === 'messages') {
      const page = Number(req.query.page ?? 0);
      if (!Number.isSafeInteger(page) || page < 0 || page > 100000) return json(res, 400, { error: 'Invalid inbox page.' });
      const pageSize = 25;
      try {
        const [inbox, preferences] = await Promise.all([
          client.from('messages').select('id,name,contact,message,consent,created_at,status')
            .order('created_at', { ascending: false }).order('id', { ascending: false })
            .range(page * pageSize, (page + 1) * pageSize),
          loadMessageSettings(client)
        ]);
        if (inbox.error) throw inbox.error;
        return json(res, 200, {
          messages: inbox.data.slice(0, pageSize),
          has_more: inbox.data.length > pageSize,
          ...preferences,
          notifications_configured: notificationConfigured()
        });
      } catch {
        return json(res, 503, { error: 'The message inbox is temporarily unavailable.' });
      }
    }
    if (view === 'csv') {
      const { data } = await client.from('spin_log').select('*').eq('is_test', false).order('created_at', { ascending: false });
      const fields = ['id', 'email', 'spin_day', 'gift_name', 'tier', 'prize_type', 'claimed', 'fulfilled', 'created_at'];
      const output = [fields.join(','), ...(data || []).map(row => fields.map(f => csvCell(row[f])).join(','))].join('\n');
      res.status(200).setHeader('Content-Type', 'text/csv').setHeader('Content-Disposition', 'attachment; filename="gift-vault-spins.csv"').send(output); return;
    }
    if (view === 'dashboard') {
      const day = spinDay();
      const [rounds, gifts, spins, todayCount, winnerCount, unfulfilled, settings, draws, drawClaims, eligible] = await Promise.all([
        client.from('premium_rounds').select('*').order('spin_day'),
        client.from('gift_pool').select('*').order('day_number'),
        client.from('spin_log').select('id,email,spin_day,gift_name,tier,prize_type,personalization_data,claimed,fulfilled,made,shipped,created_at').eq('is_test', false).order('created_at', { ascending: false }).limit(100),
        client.from('spin_log').select('id', { count: 'exact', head: true }).eq('is_test', false).eq('spin_day', day),
        client.from('spin_log').select('id', { count: 'exact', head: true }).eq('is_test', false).eq('tier', 'premium'),
        client.from('spin_log').select('id', { count: 'exact', head: true }).eq('is_test', false).eq('fulfilled', false),
        client.from('app_settings').select('key,value').in('key', ['secret_code', 'shout_signoff', 'test_mode', ...MUSIC_HUB_KEYS]),
        client.from('grand_draw').select('*').order('drawn_at', { ascending: false }),
        client.from('grand_draw_claims').select('*'),
        eligibleEmails(client)
      ]);
      const setting = Object.fromEntries((settings.data || []).map(x => [x.key, x.value]));
      return json(res, 200, { rounds: rounds.data || [], gifts: gifts.data || [], spins: spins.data || [], draws: draws.data || [], draw_claims: drawClaims.data || [], mystery_eligible_count: eligible.length, stats: { spins_today: todayCount.count || 0, premium_winners: winnerCount.count || 0, unfulfilled: unfulfilled.count || 0 }, ...setting });
    }
    if (view === 'shouts') {
      const today = new Date().toISOString().slice(0, 10);
      const [shouts, prompts, setting] = await Promise.all([
        client.from('shout_outs').select('*').or(`event_date.is.null,event_date.gte.${today}`).order('sort_order').order('event_date'),
        client.from('host_prompts').select('*').order('id'),
        client.from('app_settings').select('value').eq('key', 'shout_signoff').maybeSingle()
      ]);
      const base = '{name} announces {event_name} on {event_date} at {venue}. Details: {spoken_link}.';
      return json(res, 200, { shouts: shouts.data || [], prompts: prompts.data || [], on_air: `${base} ${setting.data?.value || ''}` });
    }
    if (view === 'drops') {
      const [drops, scripts] = await Promise.all([client.from('drop_submissions').select('*').order('created_at', { ascending: false }), client.from('drop_scripts').select('*').order('sort_order')]);
      const withUrls = await Promise.all((drops.data || []).map(async drop => {
        if (!drop.media_path) return drop;
        const { data } = await client.storage.from('drops').createSignedUrl(drop.media_path, 900, { download: false });
        return { ...drop, signed_url: data?.signedUrl || null };
      }));
      return json(res, 200, { drops: withUrls, scripts: scripts.data || [] });
    }
    return json(res, 400, { error: 'Unknown view.' });
  }
  if (!method(req, res, 'POST')) return;
  const b = req.body || {}; let result;
  switch (b.action) {
    case 'message_settings': {
      try {
        const settings = validateMessageSettings(b.settings);
        const updates = [{ key: MESSAGE_SETTING, value: JSON.stringify(settings) }];
        if (b.facebook_url !== undefined) {
          updates.push({ key: FACEBOOK_SETTING, value: validateFacebookUrl(b.facebook_url) });
        }
        result = await client.from('app_settings').upsert(updates);
      } catch (error) {
        return json(res, 400, { error: error.message });
      }
      break;
    }
    case 'message_status': {
      if (typeof b.id !== 'string' || !/^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/i.test(b.id)
        || !['new', 'replied', 'archived'].includes(b.status)) {
        return json(res, 400, { error: 'Invalid message or status.' });
      }
      result = await client.from('messages').update({ status: b.status }).eq('id', b.id).select('id').maybeSingle();
      if (!result.error && !result.data) return json(res, 404, { error: 'Message not found.' });
      break;
    }
    case 'round_open':
      await client.from('premium_rounds').update({ is_open: false }).neq('id', b.id);
      result = await client.from('premium_rounds').update({ is_open: true, opened_at: new Date().toISOString() }).eq('id', b.id); break;
    case 'round_close': result = await client.from('premium_rounds').update({ is_open: false }).eq('id', b.id); break;
    case 'round_edit': result = await client.from('premium_rounds').update({ prize_name: b.prize_name, prize_type: b.prize_type, winners_allowed: b.winners_allowed }).eq('id', b.id); break;
    case 'gift_edit': result = await client.from('gift_pool').update({ gift_name: b.gift_name, download_url: b.download_url, active: !!b.active }).eq('id', b.id); break;
    case 'gift_art': {
      const url = String(b.image_url ?? '').trim();
      if (url && !/^\/gift-vault-images\/[\w.-]+$/.test(url) && !URL.canParse(url)) {
        return json(res, 400, { error: 'Use an HTTPS image URL or a file in /gift-vault-images/.' });
      }
      if (url && !url.startsWith('/gift-vault-images/') && new URL(url).protocol !== 'https:') {
        return json(res, 400, { error: 'External image URLs must use HTTPS.' });
      }
      result = await client.from('gift_pool').update({ image_url: url || null }).eq('id', b.id);
      break;
    }
    case 'test_mode': {
      if (typeof b.enabled !== 'boolean') return json(res, 400, { error: 'Invalid Test mode setting.' });
      result = await client.from('app_settings').upsert({ key: 'test_mode', value: String(b.enabled) });
      break;
    }
    case 'fulfilled': result = await client.from('spin_log').update({ fulfilled: !!b.fulfilled }).eq('id', b.id); break;
    case 'premium_status': result = await client.from('spin_log').update({ made: !!b.made, shipped: !!b.shipped }).eq('id', b.id).eq('tier', 'premium'); break;
    case 'draw_santa': {
      const eligible = await eligibleEmails(client);
      if (!eligible.length) return json(res, 409, { error: 'No eligible emails remain for the draw.' });
      const winner = eligible[randomInt(eligible.length)];
      const { data: draw, error } = await client.from('grand_draw').insert({ winner_email: winner, eligible_count: eligible.length, method: 'crypto.randomInt' }).select().single();
      if (error) return json(res, 500, { error: 'Could not log the Mystery Santa draw.' });
      const shuffledMasks = eligible.slice(0, 18).map(maskEmail);
      shuffledMasks.push(maskEmail(winner));
      return json(res, 200, { draw, animation: shuffledMasks });
    }
    case 'void_win': {
      const { data: log } = await client.from('spin_log').select('spin_day,tier').eq('id', b.id).single();
      if (log?.tier !== 'premium') return json(res, 400, { error: 'Only a premium win can be voided.' });
      const { error: roundError } = await client.rpc('void_premium_win', { p_spin_log_id: Number(b.id) });
      result = { error: roundError }; break;
    }
    case 'song_settings': {
      const songUrl = String(b.url || '').trim();
      const coverUrl = String(b.cover_url || '').trim();
      const song = parseSongUrl(songUrl);
      const cover = parseSongUrl(coverUrl);
      if ((songUrl && !song) || (coverUrl && !cover)) {
        return json(res, 400, { error: 'Use HTTPS URLs for the song and its cover.' });
      }
      const settings = [
        { key: 'SONG_URL', value: song?.url || '' },
        { key: 'SONG_TITLE', value: String(b.title || '').trim() },
        { key: 'SONG_COVER_URL', value: cover?.url || '' }
      ];
      const hubLinks = [
        ['release_url', 'NEW_MUSIC_SPOTIFY_URL', value => parseReleaseUrl(value)?.url, 'a Spotify track, album, or playlist link'],
        ['collection_url', 'COLLECTION_SPOTIFY_URL', value => parseCollectionUrl(value)?.url, 'a Spotify playlist or artist link'],
        ['mixcloud_url', 'MIXCLOUD_URL', value => parseStationUrl(value, 'mixcloud.com'), 'an HTTPS Mixcloud link'],
        ['kayt_live_url', 'KAYT_LIVE_URL', value => parseStationUrl(value, 'kaytfm.com'), 'an HTTPS KAYT-FM link']
      ];
      for (const [field, key, parse, description] of hubLinks) {
        if (!(field in b)) continue;
        const input = String(b[field] || '').trim();
        const value = parse(input);
        if (input && !value) return json(res, 400, { error: `Enter ${description}.` });
        settings.push({ key, value: value || '' });
      }
      for (const [field, key, limit] of [['release_title', 'NEW_MUSIC_TITLE', 120], ['release_blurb', 'NEW_MUSIC_BLURB', 240]]) {
        if (!(field in b)) continue;
        const value = String(b[field] || '').trim();
        if (value.length > limit) return json(res, 400, { error: `Keep the new music ${field === 'release_title' ? 'title' : 'blurb'} under ${limit + 1} characters.` });
        settings.push({ key, value });
      }
      result = await client.from('app_settings').upsert(settings);
      break;
    }
    case 'setting': {
      if (!['secret_code', 'shout_signoff', 'SONG_URL'].includes(b.key)) {
        return json(res, 400, { error: 'Invalid setting.' });
      }
      let value = String(b.value || '');
      if (b.key === 'SONG_URL') {
        value = value.trim();
        const song = parseSongUrl(value);
        if (value && !song) {
          return json(res, 400, { error: 'Enter an HTTPS link to an MP3, stream, or Mixcloud page.' });
        }
        value = song?.url || '';
      }
      result = await client.from('app_settings').upsert({ key: b.key, value });
      break;
    }
    case 'shout_status': result = await client.from('shout_outs').update({ status: b.status }).eq('id', b.id); break;
    case 'shout_move': result = await client.from('shout_outs').update({ sort_order: Number(b.sort_order) }).eq('id', b.id); break;
    case 'shout_add_host': result = await client.from('shout_outs').insert({ shout_type: b.shout_type || 'drop_note', artist_name: b.artist_name || 'Lisa', email: process.env.ADMIN_EMAIL.toLowerCase(), submitter_role: 'Other', message: b.message, consent: false, source: 'host', status: 'approved' }); break;
    case 'prompt_edit': {
      if (b.active) {
        const { count } = await client.from('host_prompts').select('id', { count: 'exact', head: true }).eq('active', true).neq('id', b.id);
        if ((count || 0) >= 3) return json(res, 400, { error: 'Only three prompts can be active.' });
      }
      result = await client.from('host_prompts').update({ text: b.text, form: b.form, active: !!b.active }).eq('id', b.id); break;
    }
    case 'drop_status': result = await client.from('drop_submissions').update({ status: b.status }).eq('id', b.id); break;
    case 'script_edit': result = await client.from('drop_scripts').update({ title: b.title, script_text: b.script_text, active: !!b.active, allows_custom_text: !!b.allows_custom_text }).eq('id', b.id); break;
    default: return json(res, 400, { error: 'Unknown action.' });
  }
  if (result?.error) return json(res, 500, { error: result.error.message || 'Update failed.' });
  json(res, 200, { ok: true });
}
