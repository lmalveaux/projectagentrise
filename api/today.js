import { db, entryCutoffMs, FINAL_CLOSE_MS, FIRST_OPEN_MS, json, method, MYSTERY_TEASER_END_MS, nextReset, spinDay } from './_lib/server.js';

export default async function handler(req, res) {
  if (!method(req, res, 'GET')) return;
  const client = db();
  const now = new Date();
  const day = spinDay(now);
  const status = now < FIRST_OPEN_MS ? 'upcoming' : now >= FINAL_CLOSE_MS ? 'closed' : 'open';
  const start = new Date('2026-12-13T00:00:00Z'); const current = new Date(`${day}T00:00:00Z`);
  const dayNumber = Math.floor((current - start) / 86400000) + 1;
  const [roundResult, promptsResult, scriptsResult, artResult] = await Promise.all([
    client.from('premium_rounds').select('id,prize_name,prize_type,is_open,winners_allowed,winners_awarded').eq('spin_day', day).maybeSingle(),
    req.query.prompts ? client.from('host_prompts').select('id,text,form').eq('active', true).in('form', [String(req.query.prompts), 'both']).limit(3) : Promise.resolve({ data: [] }),
    req.query.scripts ? client.from('drop_scripts').select('id,title,script_text,allows_custom_text').eq('active', true).order('sort_order') : Promise.resolve({ data: [] }),
    !req.query.prompts && !req.query.scripts
      ? client.from('gift_pool').select('image_url').eq('active', true).order('day_number').limit(12)
      : Promise.resolve({ data: [] })
  ]);
  const round = roundResult.data;
  json(res, 200, {
    spin_day: day, day_number: dayNumber >= 1 && dayNumber <= 12 ? dayNumber : null,
    premium_round: round ? { id: round.id, prize_name: round.prize_name, prize_type: round.prize_type, is_open: round.is_open, winners_remaining: Math.max(0, round.winners_allowed - round.winners_awarded) } : null,
    status, opens_at: new Date(FIRST_OPEN_MS).toISOString(), server_time: now.toISOString(),
    entry_cutoff: new Date(entryCutoffMs()).toISOString(),
    mystery_santa_teaser: now.getTime() < MYSTERY_TEASER_END_MS,
    reel_images: (artResult.data || []).map(gift => gift.image_url),
    next_reset_at: status === 'open' ? nextReset(now) : null,
    host_prompts: promptsResult.data || [], drop_scripts: scriptsResult.data || []
  });
}


