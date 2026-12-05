import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { SHOUT_SUBMISSION_DEADLINE_TEXT } from '../config/giftVault.js';
import { api, post } from '../lib/api.js';

function Prompts({ form }) {
  const [items, setItems] = useState([]);
  useEffect(() => { api(`/api/today?prompts=${form}`).then(d => setItems(d.host_prompts || [])).catch(() => {}); }, [form]);
  if (!items.length) return null;
  return <div className="prompts"><strong>Lisa is asking:</strong>{items.map(p => <p key={p.id}>{p.text}</p>)}</div>;
}

export default function ShoutLanding() {
  return <main className="shout-page narrow">
    <p className="eyebrow">Your voice belongs on the Boulevard</p><h1>Shout-Outs</h1>
    <p className="lede">Send Lisa a date to share on air, or record your own station drop.</p>
    <p className="deadline">{SHOUT_SUBMISSION_DEADLINE_TEXT}</p>
    <div className="choice-grid">
      <Link className="choice" to="/shout-outs/event"><span>01</span><h2>Announce an Event</h2><p>Shows, festivals, release parties, and community dates.</p></Link>
      <Link className="choice gold-choice" to="/shout-outs/drop"><span>02</span><h2>Record a Drop</h2><p>Lend your voice to Lisa's Jazz Alive in 5–10 seconds.</p></Link>
    </div>
  </main>;
}

export function EventForm() {
  const [form, setForm] = useState({ submitter_role: 'Artist', consent: false, company: '' });
  const [done, setDone] = useState(false);
  const set = e => setForm(v => ({ ...v, [e.target.name]: e.target.type === 'checkbox' ? e.target.checked : e.target.value }));
  const submit = async e => { e.preventDefault(); try { await post('/api/shout', form); setDone(true); } catch (err) { alert(err.message); } };
  if (done) return <main className="narrow success-page"><h1>We heard you.</h1><p>Your event is in Lisa’s review queue.</p><Link to="/shout-outs">Back to shout-outs</Link></main>;
  return <main className="form-page narrow"><Prompts form="event" /><p className="eyebrow">On-air calendar</p><h1>Announce an Event</h1><p className="deadline">{SHOUT_SUBMISSION_DEADLINE_TEXT}</p>
    <form className="stack" onSubmit={submit}>
      <input className="honeypot" name="company" tabIndex="-1" autoComplete="off" value={form.company} onChange={set} />
      <label>Your role<select name="submitter_role" value={form.submitter_role} onChange={set}><option>Artist</option><option>Promoter</option><option>Venue</option><option>Other</option></select></label>
      <label>Organization <small>optional</small><input name="organization" value={form.organization || ''} onChange={set} /></label>
      <label>Artist or promoter name<input name="artist_name" required value={form.artist_name || ''} onChange={set} /></label>
      <label>Email <small>admin only</small><input type="email" name="email" required value={form.email || ''} onChange={set} /></label>
      <label>Event name<input name="event_name" required value={form.event_name || ''} onChange={set} /></label>
      <div className="field-row"><label>Date<input type="date" name="event_date" required value={form.event_date || ''} onChange={set} /></label><label>Time<input type="time" name="event_time" value={form.event_time || ''} onChange={set} /></label></div>
      <label>Venue and city<input name="venue" required value={form.venue || ''} onChange={set} /></label>
      <label>Ticket or info link<input type="url" name="link" value={form.link || ''} onChange={set} /></label>
      <label>Message <small>{(form.message || '').length}/300</small><textarea name="message" maxLength="300" value={form.message || ''} onChange={set} /></label>
      <label>Short spoken link<input name="spoken_link" placeholder="example.com/show" value={form.spoken_link || ''} onChange={set} /></label>
      <label className="check"><input type="checkbox" name="consent" required checked={form.consent} onChange={set} /> OK to read on air and share.</label>
      <button className="button primary">Send to Lisa</button>
    </form>
  </main>;
}

export function DropForm() {
  const [scripts, setScripts] = useState([]);
  const [form, setForm] = useState({ script_ids: [], consent: false, website: '', media_link: '', custom_greeting: '', company: '' });
  const [file, setFile] = useState(null);
  const [done, setDone] = useState(false);
  useEffect(() => { api('/api/today?scripts=1').then(d => setScripts(d.drop_scripts || [])).catch(() => {}); }, []);
  const set = e => setForm(v => ({ ...v, [e.target.name]: e.target.type === 'checkbox' ? e.target.checked : e.target.value }));
  const toggle = id => setForm(v => ({ ...v, script_ids: v.script_ids.includes(id) ? v.script_ids.filter(x => x !== id) : [...v.script_ids, id] }));
  const submit = async e => {
    e.preventDefault(); const body = new FormData();
    Object.entries(form).forEach(([k, v]) => body.append(k, Array.isArray(v) ? JSON.stringify(v) : String(v)));
    if (file) body.append('media', file);
    try { await api('/api/drop', { method: 'POST', body }); setDone(true); } catch (err) { alert(err.message); }
  };
  if (done) return <main className="narrow success-page"><h1>Drop received.</h1><p>Lisa can now review your recording.</p><Link to="/shout-outs">Back to shout-outs</Link></main>;
  return <main className="form-page narrow"><Prompts form="drop" /><p className="eyebrow">5–10 seconds of you</p><h1>Record a Drop for Lisa's Jazz Alive</h1><p className="deadline">{SHOUT_SUBMISSION_DEADLINE_TEXT}</p>
    <div className="tips">Record in a quiet room, hold the phone close, smile when you say it, 5–10 seconds per drop.</div>
    <form className="stack" onSubmit={submit}>
      <input className="honeypot" name="company" tabIndex="-1" autoComplete="off" value={form.company} onChange={set} />
      <label>Artist or stage name<input name="artist_name" required value={form.artist_name || ''} onChange={set} /></label>
      <label>Email <small>admin only</small><input type="email" name="email" required value={form.email || ''} onChange={set} /></label>
      <label>Website or social link<input type="url" name="website" value={form.website} onChange={set} /></label>
      <fieldset><legend>Choose one or more scripts</legend>{scripts.map(s => <label className="script-option" key={s.id}><input type="checkbox" checked={form.script_ids.includes(s.id)} onChange={() => toggle(s.id)} /><span>{s.script_text.replace('{name}', form.artist_name || 'your name')}</span></label>)}</fieldset>
      {scripts.some(s => s.allows_custom_text && form.script_ids.includes(s.id)) && <label>Custom holiday greeting<input name="custom_greeting" placeholder="Happy Kwanzaa, Happy Hanukkah, or your own." value={form.custom_greeting} onChange={set} /></label>}
      <label>Upload audio or video <small>MP3, M4A, WAV, MP4 · max 25 MB</small><input type="file" accept=".mp3,.m4a,.wav,.mp4,audio/*,video/mp4" onChange={e => setFile(e.target.files[0])} /></label>
      <p className="or">or</p><label>Paste a Dropbox, Drive, or Facebook link<input type="url" name="media_link" value={form.media_link} onChange={set} /></label>
      <label className="check"><input type="checkbox" name="consent" required checked={form.consent} onChange={set} /> OK to broadcast and share this recording.</label>
      <button className="button primary" disabled={!file && !form.media_link}>Send the Drop</button>
    </form>
  </main>;
}
