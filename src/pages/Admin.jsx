import { createClient } from '@supabase/supabase-js';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link, NavLink, Route, Routes } from 'react-router-dom';
import { api, post } from '../lib/api.js';
import MessagesAdmin from './MessagesAdmin.jsx';

const supabase = import.meta.env.VITE_SUPABASE_URL && import.meta.env.VITE_SUPABASE_ANON_KEY
  ? createClient(import.meta.env.VITE_SUPABASE_URL, import.meta.env.VITE_SUPABASE_ANON_KEY)
  : null;

function Login({ onToken }) {
  const [email, setEmail] = useState(''); const [password, setPassword] = useState(''); const [error, setError] = useState('');
  const submit = async e => {
    e.preventDefault(); if (!supabase) return setError('Add the Supabase browser variables first.');
    const { data, error: authError } = await supabase.auth.signInWithPassword({ email, password });
    if (authError) setError(authError.message); else onToken(data.session.access_token);
  };
  return <main className="admin-login"><form className="modal" onSubmit={submit}><p className="eyebrow">Host access</p><h1>LisasJazz Gift Vault Admin</h1><label>Email<input type="email" value={email} onChange={e => setEmail(e.target.value)} required /></label><label>Password<input type="password" value={password} onChange={e => setPassword(e.target.value)} required /></label>{error && <p className="error">{error}</p>}<button className="button primary">Sign in</button></form></main>;
}

function useAdmin(token, view, page) {
  const [data, setData] = useState(null); const [error, setError] = useState('');
  const load = useCallback(() => api(`/api/admin/manage?view=${view}${page === undefined ? '' : `&page=${page}`}`, { headers: { Authorization: `Bearer ${token}` } })
    .then(result => { setError(''); setData(result); })
    .catch(e => setError(e.message)), [token, view, page]);
  useEffect(() => { load(); }, [load]);
  return { data, error, load };
}

function Dashboard({ token }) {
  const { data, error, load } = useAdmin(token, 'dashboard');
  const [savingTestMode, setSavingTestMode] = useState(false);
  const [drawDisplay, setDrawDisplay] = useState('');
  const [drawing, setDrawing] = useState(false);
  const action = async (name, payload) => {
    try {
      const result = await post('/api/admin/manage', { action: name, ...payload }, token);
      await load();
      return result;
    } catch (err) { alert(err.message); }
  };
  const toggleTestMode = async enabled => {
    setSavingTestMode(true);
    try { await action('test_mode', { enabled }); }
    finally { setSavingTestMode(false); }
  };
  const exportCsv = async () => {
    const response = await fetch('/api/admin/manage?view=csv', { headers: { Authorization: `Bearer ${token}` } });
    if (!response.ok) return alert('CSV export failed.');
    const url = URL.createObjectURL(await response.blob()); const link = document.createElement('a');
    link.href = url; link.download = 'gift-vault-spins.csv'; link.click(); URL.revokeObjectURL(url);
  };
  const drawSanta = async () => {
    const alternate = data.draws.length > 0;
    if (!confirm(alternate ? 'Draw an alternate Mystery Santa winner? Earlier winners will be excluded.' : 'Draw the Mystery Santa winner now? This result will be logged.')) return;
    setDrawing(true);
    const result = await action('draw_santa', { alternate });
    if (result?.animation) {
      for (const masked of result.animation) {
        setDrawDisplay(masked);
        await new Promise(resolve => setTimeout(resolve, 95));
      }
      setDrawDisplay(result.draw.winner_email);
    }
    setDrawing(false);
  };
  if (error) return <p className="error">{error}</p>; if (!data) return <p>Loading…</p>;
  return <div><div className="stats"><div><b>{data.stats.spins_today}</b><span>spins today</span></div><div><b>{data.stats.premium_winners}</b><span>premium wins</span></div><div><b>{data.stats.unfulfilled}</b><span>to fulfill</span></div></div>
    <section className="admin-card">
      <h2>Practice spins</h2>
      <label className="check">
        <input type="checkbox" role="switch" checked={data.test_mode === 'true'} disabled={savingTestMode}
          onChange={event => toggleTestMode(event.target.checked)} />
        Test mode
      </label>
      {data.test_mode === 'true' && <p><Link to="/gift-vault?preview=test">Open test spin preview</Link></p>}
    </section>
    <SongSetting token={token} settings={data} />
    <section className="admin-card">
      <h2>Reel artwork</h2>
      <div className="stack">
        {data.gifts.map(gift => <label key={gift.id}>
          Day {gift.day_number} · {gift.gift_name}
          <input aria-label={`Day ${gift.day_number} Image URL`} placeholder="/gift-vault-images/your-file.webp"
            defaultValue={gift.image_url || ''} onBlur={event => {
              const image_url = event.target.value.trim();
              if (image_url !== (gift.image_url || '')) action('gift_art', { id: gift.id, image_url });
            }} />
        </label>)}
      </div>
    </section>
    <section className="admin-card"><div className="section-head"><h2>Premium rounds</h2></div><div className="table-wrap"><table><thead><tr><th>Date</th><th>Prize</th><th>Winner slots</th><th>Status</th><th></th></tr></thead><tbody>{data.rounds.map(r => <tr key={r.id}><td>{r.spin_day}</td><td><input defaultValue={r.prize_name} onBlur={e => action('round_edit', { id: r.id, prize_name: e.target.value, prize_type: r.prize_type, winners_allowed: r.winners_allowed })} /></td><td>{r.winners_awarded} / <input className="tiny" type="number" min="1" defaultValue={r.winners_allowed} onBlur={e => action('round_edit', { id: r.id, prize_name: r.prize_name, prize_type: r.prize_type, winners_allowed: Number(e.target.value) })} /></td><td>{r.is_open ? <span className="pill live">Open</span> : <span className="pill">Closed</span>}</td><td><button onClick={() => action(r.is_open ? 'round_close' : 'round_open', { id: r.id })}>{r.is_open ? 'Close' : 'Open now'}</button></td></tr>)}</tbody></table></div></section>
    <section className="admin-card mystery-admin"><div className="section-head"><div><h2>Mystery Santa draw</h2><p>{data.mystery_eligible_count} eligible email{data.mystery_eligible_count === 1 ? '' : 's'} remaining</p></div><button disabled={drawing || data.mystery_eligible_count < 1} onClick={drawSanta}>{data.draws.length ? 'Draw an alternate' : 'Draw Mystery Santa winner'}</button></div>{drawDisplay && <div className={`draw-reel ${drawing ? 'spinning' : 'settled'}`}>{drawDisplay}</div>}<div className="table-wrap"><table><thead><tr><th>Drawn</th><th>Winner email</th><th>Eligible</th><th>Method</th><th>Claim</th></tr></thead><tbody>{data.draws.map(draw => { const claim = data.draw_claims.find(row => row.grand_draw_id === draw.id); return <tr key={draw.id}><td>{new Date(draw.drawn_at).toLocaleString()}</td><td>{draw.winner_email}</td><td>{draw.eligible_count}</td><td>{draw.method}</td><td>{claim ? `${claim.name}${claim.phone ? ` · ${claim.phone}` : ''}${claim.mailing_address ? ` · ${claim.mailing_address}` : ''}` : 'Not claimed'}</td></tr>; })}</tbody></table></div></section>
    <section className="admin-card"><div className="section-head"><h2>Recent spins</h2><button onClick={exportCsv}>Export CSV</button></div><div className="table-wrap"><table><thead><tr><th>Email</th><th>Gift</th><th>Tier</th><th>Pick / size</th><th>Made</th><th>Shipped</th><th>Claimed</th><th>Fulfilled</th><th></th></tr></thead><tbody>{data.spins.map(s => <tr key={s.id}><td>{s.email}</td><td>{s.gift_name}</td><td>{s.tier}</td><td>{s.tier === 'premium' ? `${s.personalization_data?.item || '—'}${s.personalization_data?.size ? ` / ${s.personalization_data.size}` : ''}` : '—'}</td><td>{s.tier === 'premium' ? <input aria-label={`Made ${s.email}`} type="checkbox" checked={s.made} onChange={e => action('premium_status', { id: s.id, made: e.target.checked, shipped: s.shipped })} /> : '—'}</td><td>{s.tier === 'premium' ? <input aria-label={`Shipped ${s.email}`} type="checkbox" checked={s.shipped} onChange={e => action('premium_status', { id: s.id, made: s.made, shipped: e.target.checked })} /> : '—'}</td><td>{s.claimed ? 'Yes' : 'No'}</td><td>{s.fulfilled ? 'Yes' : 'No'}</td><td><button onClick={() => action('fulfilled', { id: s.id, fulfilled: !s.fulfilled })}>Toggle</button>{s.tier === 'premium' && <button className="danger-link" onClick={() => confirm('Void this win and restore one slot?') && action('void_win', { id: s.id })}>Void</button>}</td></tr>)}</tbody></table></div></section>
    <section className="admin-card"><h2>Gift pool</h2><div className="table-wrap"><table><thead><tr><th>Day</th><th>Gift</th><th>Download URL</th><th>Active</th></tr></thead><tbody>{data.gifts.map(g => <tr key={g.id}><td>{g.day_number}</td><td><input defaultValue={g.gift_name} onBlur={e => action('gift_edit', { ...g, gift_name: e.target.value })} /></td><td><input defaultValue={g.download_url} onBlur={e => action('gift_edit', { ...g, download_url: e.target.value })} /></td><td><input type="checkbox" defaultChecked={g.active} onChange={e => action('gift_edit', { ...g, active: e.target.checked })} /></td></tr>)}</tbody></table></div></section>
    <section className="admin-card settings"><h2>Premium code</h2><input type="password" defaultValue={data.secret_code || ''} onBlur={e => action('setting', { key: 'secret_code', value: e.target.value })} /><h2>Shout signoff</h2><textarea defaultValue={data.shout_signoff || ''} onBlur={e => action('setting', { key: 'shout_signoff', value: e.target.value })} /></section>
  </div>;
}

const songFields = [
  { legend: 'Featured song', fields: [
    { name: 'title', key: 'SONG_TITLE', label: 'Song title' },
    { name: 'cover_url', key: 'SONG_COVER_URL', label: 'Cover image URL', type: 'url' },
    { name: 'url', key: 'SONG_URL', label: 'Song URL', type: 'url' }
  ] },
  { legend: 'New music', fields: [
    { name: 'release_title', key: 'NEW_MUSIC_TITLE', label: 'Release title', maxLength: 120 },
    { name: 'release_blurb', key: 'NEW_MUSIC_BLURB', label: 'Short blurb', maxLength: 240, multiline: true },
    { name: 'release_url', key: 'NEW_MUSIC_SPOTIFY_URL', label: 'Spotify release URL', type: 'url' }
  ] },
  { legend: 'Collection and station links', fields: [
    { name: 'collection_url', key: 'COLLECTION_SPOTIFY_URL', label: 'Spotify playlist or artist URL', type: 'url' },
    { name: 'mixcloud_url', key: 'MIXCLOUD_URL', label: 'Mixcloud URL (optional)', type: 'url' },
    { name: 'kayt_live_url', key: 'KAYT_LIVE_URL', label: 'KAYT-FM live URL (optional)', type: 'url' }
  ] }
];

function SongSetting({ token, settings }) {
  const [form, setForm] = useState(() => Object.fromEntries(
    songFields.flatMap(group => group.fields.map(({ name, key }) => [name, settings[key] || '']))
  ));
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');

  async function save(event) {
    event.preventDefault();
    if (saving) return;
    setSaving(true);
    setMessage('');
    try {
      await post('/api/admin/manage', { action: 'song_settings', ...form }, token);
      setMessage('Music hub saved.');
    } catch (error) {
      setMessage(error.message);
    } finally {
      setSaving(false);
    }
  }

  function update(event) {
    const { name, value } = event.target;
    setForm(previous => ({ ...previous, [name]: value }));
    setMessage('');
  }

  return <section className="admin-card">
    <h2>Music hub</h2>
    <form className="stack" onSubmit={save}>
      {songFields.map(({ legend, fields }) => <fieldset className="stack" key={legend}>
        <legend>{legend}</legend>
        {fields.map(({ name, label, type, maxLength, multiline }) => <label key={name}>
          {label}
          {multiline
            ? <textarea name={name} value={form[name]} maxLength={maxLength} onChange={update} />
            : <input name={name} type={type || 'text'} value={form[name]} maxLength={maxLength} onChange={update} />}
        </label>)}
      </fieldset>)}
      <p>For Spotify, use the Share link from the release, playlist, or artist page. Paste the full open.spotify.com address for a collection embed.</p>
      <div><button type="submit" disabled={saving}>{saving ? 'Saving…' : 'Save music hub'}</button></div>
      {message && <p role="status">{message}</p>}
    </form>
    <p><Link to="/song">Open the song page</Link></p>
  </section>;
}

function Shouts({ token }) {
  const { data, error, load } = useAdmin(token, 'shouts'); const [onAir, setOnAir] = useState(0);
  const action = async (name, payload) => { await post('/api/admin/manage', { action: name, ...payload }, token); load(); };
  const visible = useMemo(() => data?.shouts || [], [data]);
  if (error) return <p className="error">{error}</p>; if (!data) return <p>Loading…</p>;
  if (visible.length && data.on_air && onAir >= 0) {
    const s = visible[onAir % visible.length]; const script = data.on_air.replace('{name}', s.artist_name).replace('{event_name}', s.event_name || 'an event').replace('{event_date}', s.event_date || '').replace('{venue}', s.venue || '').replace('{spoken_link}', s.spoken_link || '');
    return <div className="on-air"><button onClick={() => setOnAir(-1)}>Exit on-air view</button><p className="eyebrow">{onAir + 1} of {visible.length}</p><textarea value={script} readOnly /><div><button onClick={() => setOnAir((onAir - 1 + visible.length) % visible.length)}>Previous</button><button className="button primary" onClick={() => { action('shout_status', { id: s.id, status: 'read' }); setOnAir((onAir + 1) % visible.length); }}>Mark read & next</button></div></div>;
  }
  return <section className="admin-card"><div className="section-head"><h2>Event Shouts & Drop Notes</h2><div><button onClick={() => { const message = prompt('Host note to add'); if (message) action('shout_add_host', { message }); }}>Add my own</button>{visible.length > 0 && <button onClick={() => setOnAir(0)}>On-air view</button>}</div></div>{visible.map((s, i) => <article className="queue-item" key={s.id}><span className="sort">{i + 1}</span><div><h3>{s.artist_name} · {s.event_name || s.shout_type}</h3><p>{s.event_date} {s.venue}</p><p>{s.message}</p><small>{s.source} · {s.status}</small></div><div className="queue-actions"><button onClick={() => action('shout_status', { id: s.id, status: 'approved' })}>Approve</button><button onClick={() => action('shout_status', { id: s.id, status: 'skipped' })}>Skip</button><button onClick={() => action('shout_move', { id: s.id, sort_order: Math.max(0, i - 1) })}>↑</button><button onClick={() => action('shout_move', { id: s.id, sort_order: i + 1 })}>↓</button></div></article>)}
    <h3>Host prompts</h3>{data.prompts.map(p => <div className="prompt-edit" key={p.id}><input defaultValue={p.text} onBlur={e => action('prompt_edit', { id: p.id, text: e.target.value, form: p.form, active: p.active })} /><label><input type="checkbox" defaultChecked={p.active} onChange={e => action('prompt_edit', { id: p.id, text: p.text, form: p.form, active: e.target.checked })} /> Active</label></div>)}</section>;
}

function Drops({ token }) {
  const { data, error, load } = useAdmin(token, 'drops'); const [filter, setFilter] = useState('all'); const action = async (name, payload) => { await post('/api/admin/manage', { action: name, ...payload }, token); load(); };
  if (error) return <p className="error">{error}</p>; if (!data) return <p>Loading…</p>;
  return <><section className="admin-card"><div className="section-head"><h2>Recorded drops</h2><select value={filter} onChange={e => setFilter(e.target.value)}><option value="all">All scripts</option>{data.scripts.map(s => <option key={s.id} value={s.id}>{s.title}</option>)}</select></div>{data.drops.filter(d => filter === 'all' || d.script_ids.includes(Number(filter))).map(d => <article className="queue-item" key={d.id}><div><h3>{d.artist_name}</h3><p>{d.website}</p>{d.signed_url && (d.media_path?.endsWith('.mp4') ? <video controls src={d.signed_url} /> : <audio controls src={d.signed_url} />)}{d.signed_url && <a href={d.signed_url} download>Download file</a>}{d.media_link && <a href={d.media_link}>Open submitted link</a>}</div><div className="queue-actions"><button onClick={() => action('drop_status', { id: d.id, status: 'approved' })}>Approve</button><button onClick={() => action('drop_status', { id: d.id, status: 'rejected' })}>Reject</button><button onClick={() => action('drop_status', { id: d.id, status: 'aired' })}>Mark aired</button></div></article>)}</section>
    <section className="admin-card"><h2>Drop scripts</h2>{data.scripts.map(s => <div className="script-edit" key={s.id}><textarea defaultValue={s.script_text} onBlur={e => action('script_edit', { id: s.id, script_text: e.target.value, title: s.title, active: s.active, allows_custom_text: s.allows_custom_text })} /><label><input type="checkbox" defaultChecked={s.active} onChange={e => action('script_edit', { id: s.id, script_text: s.script_text, title: s.title, active: e.target.checked, allows_custom_text: s.allows_custom_text })} /> Active</label></div>)}</section></>;
}

function Messages({ token }) {
  const [page, setPage] = useState(0);
  const { data, error, load } = useAdmin(token, 'messages', page);
  return <MessagesAdmin data={data} error={error} page={page} setPage={setPage} reload={load} token={token} />;
}

export default function Admin() {
  const [token, setToken] = useState(sessionStorage.getItem('giftVaultToken') || '');
  const login = value => { sessionStorage.setItem('giftVaultToken', value); setToken(value); };
  if (!token) return <Login onToken={login} />;
  return <main className="admin"><aside><Link className="brand" to="/admin/gift-vault"><span>LJ</span> LisasJazz Host desk</Link><NavLink end to="/admin/gift-vault">Vault</NavLink><NavLink to="/admin/gift-vault/shouts">Shouts</NavLink><NavLink to="/admin/gift-vault/drops">Drops</NavLink><NavLink to="/admin/gift-vault/messages">Messages</NavLink><button onClick={() => { sessionStorage.removeItem('giftVaultToken'); setToken(''); }}>Sign out</button></aside><div className="admin-main"><Routes><Route index element={<Dashboard token={token} />} /><Route path="shouts" element={<Shouts token={token} />} /><Route path="drops" element={<Drops token={token} />} /><Route path="messages" element={<Messages token={token} />} /></Routes></div></main>;
}
