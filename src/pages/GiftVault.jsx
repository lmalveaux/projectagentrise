import { useCallback, useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import GiftReels from './GiftReels.jsx';
import { BUY_LINKS, DONATE_LINK } from '../config/giftVault.js';
import { api, post } from '../lib/api.js';

function Countdown({ iso, clockOffset = 0, onEnd }) {
  const [text, setText] = useState('');
  useEffect(() => {
    const tick = () => {
      const ms = Math.max(0, new Date(iso).getTime() - (Date.now() + clockOffset));
      const h = Math.floor(ms / 3600000);
      const m = Math.floor((ms % 3600000) / 60000);
      const s = Math.floor((ms % 60000) / 1000);
      setText(`${h}h ${m}m ${s}s`);
      if (ms === 0) onEnd?.();
    };
    tick(); const id = setInterval(tick, 1000); return () => clearInterval(id);
  }, [iso, clockOffset, onEnd]);
  return <strong>{text}</strong>;
}

function ClaimForm({ result, email, onDone }) {
  const premium = result.tier === 'premium';
  const [form, setForm] = useState({ email, name: '', code: '', vibe: 'Uplifting', us_18: false });
  const [busy, setBusy] = useState(false);
  const update = e => setForm(v => ({ ...v, [e.target.name]: e.target.type === 'checkbox' ? e.target.checked : e.target.value }));
  const submit = async e => {
    e.preventDefault();
    if (premium && !form.us_18) return;
    setBusy(true);
    try {
      const data = await post('/api/claim', {
        spin_log_id: result.spin_log_id, email, code: form.code,
        personalization: { ...form, email: undefined, code: undefined }
      });
      onDone(data);
    } catch (err) { alert(err.message); } finally { setBusy(false); }
  };
  const address = result.prize_type === 'tshirt' || result.prize_type === 'poster_portrait';
  const song = result.prize_type === 'personalized_song';
  return <form className="stack claim" onSubmit={submit}>
    <label>Name {premium ? 'for your prize' : ''}<input name="name" required value={form.name} onChange={update} /></label>
    <label>Email<input type="email" value={email} readOnly /></label>
    {premium && <label>Broadcast code<input name="code" required value={form.code} onChange={update} /></label>}
    {song && <>
      <label>One thing you love about jazz<textarea name="jazz_love" value={form.jazz_love || ''} onChange={update} /></label>
      <label>Favorite place or memory<textarea name="memory" value={form.memory || ''} onChange={update} /></label>
      <label>Vibe<select name="vibe" value={form.vibe} onChange={update}><option>Uplifting</option><option>Smooth & Mellow</option><option>New Orleans Brass</option><option>Soulful</option></select></label>
    </>}
    {address && <>
      <label>Street<input name="street" required value={form.street || ''} onChange={update} /></label>
      <div className="field-row"><label>City<input name="city" required value={form.city || ''} onChange={update} /></label><label>State<input name="state" required maxLength="2" value={form.state || ''} onChange={update} /></label><label>ZIP<input name="zip" required value={form.zip || ''} onChange={update} /></label></div>
      {result.prize_type === 'poster_portrait' && <label>Desired look<textarea name="desired_look" value={form.desired_look || ''} onChange={update} /></label>}
      <p className="fine">Ships within 7–10 business days.</p>
    </>}
    {premium && <label className="check"><input type="checkbox" name="us_18" checked={form.us_18} onChange={update} required /> I confirm I am a U.S. resident age 18 or older.</label>}
    <button className="button primary" disabled={busy}>{busy ? 'Saving…' : 'Claim my gift'}</button>
  </form>;
}

export default function GiftVault() {
  const [params] = useSearchParams();
  const testToken = params.get('preview') === 'test' ? sessionStorage.getItem('giftVaultToken') : null;
  const [today, setToday] = useState(null);
  const [email, setEmail] = useState(localStorage.getItem('giftVaultEmail') || '');
  const [showGate, setShowGate] = useState(false);
  const [spinning, setSpinning] = useState(false);
  const [result, setResult] = useState(null);
  const [claimed, setClaimed] = useState(null);
  const [error, setError] = useState('');
  const refresh = useCallback(() => api('/api/today')
    .then(data => setToday({ ...data, clockOffset: Date.parse(data.server_time) - Date.now() }))
    .catch(e => setError(e.message)), []);
  useEffect(() => { refresh(); const id = setInterval(refresh, 15000); return () => clearInterval(id); }, [refresh]);
  const canSpin = today?.status === 'open' || (testToken && today?.status === 'upcoming');
  const gateSubmit = e => {
    e.preventDefault();
    if (!canSpin || spinning) return;
    const address = email.trim().toLowerCase();
    if (!testToken) localStorage.setItem('giftVaultEmail', address);
    setEmail(address);
    setShowGate(false);
    spin(address);
  };
  const spin = async address => {
    setSpinning(true); setError(''); setClaimed(null); setResult(null);
    const started = Date.now();
    try {
      const data = await post('/api/spin', { email: address, test: Boolean(testToken) }, testToken);
      await new Promise(r => setTimeout(r, Math.max(0, 2900 - (Date.now() - started))));
      setResult(data);
    } catch (e) { setError(e.message); } finally { setSpinning(false); refresh(); }
  };
  return <main>
    <section className="hero">
      <p className="eyebrow">12 nights · every spin wins</p>
      <h1>The Boulevard <em>Gift Vault</em></h1>
      <p className="lede">Daily Spin, Dec 13–25. A fresh downloadable gift unlocks every night at 8 PM CT.</p>
      {testToken && <p className="notice">Admin test preview · download gifts only</p>}
      {today?.status === 'upcoming' && <p className="reset">Opens Dec 13 at 8 PM CT · <Countdown iso={today.opens_at} clockOffset={today.clockOffset} onEnd={refresh} /></p>}
      {today?.status === 'closed' && <p className="reset">The Gift Vault is closed for the season.</p>}
      {!testToken && today?.status === 'open' && today.premium_round?.is_open && <div className="premium-banner">★ Premium prize live now — first 3 winners! <b>{today.premium_round.winners_remaining} left</b></div>}
      <GiftReels images={today?.reel_images || []} spinning={spinning} result={result} />
      {(!result || testToken) && <button className="spin-button" disabled={!canSpin || spinning} onClick={() => setShowGate(true)}>{spinning ? 'Spinning…' : testToken ? 'Test spin' : 'Spin the Vault'}</button>}
      {!testToken && today?.next_reset_at && <p className="reset">Next vault reset: <Countdown iso={today.next_reset_at} clockOffset={today.clockOffset} /></p>}
      {error && <div className="notice">{error}{today?.next_reset_at && <><br /><Countdown iso={today.next_reset_at} /></>}</div>}
    </section>

    {result?.spin_log_id && <section className="win-card" aria-live="polite">
      <div className="confetti" aria-hidden="true">✦ ✧ ★ ✦ ★ ✧</div>
      <p className="eyebrow">{result.is_test ? 'Test gift' : result.tier === 'premium' ? 'Premium winner' : 'Tonight’s gift'}</p>
      <h2>{result.gift_name}</h2>
      {!claimed ? <ClaimForm result={result} email={email} onDone={setClaimed} /> : <div className="success"><h3>It’s yours.</h3><p>Your claim is saved.</p>{claimed.download_url && <a className="button primary" href={claimed.download_url}>Download your gift</a>}</div>}
      {result.tier === 'download' && result.premium_prize_name && <aside className="store-card"><h3>Want today's premium {result.premium_prize_name}?</h3><a className="button gold" href={BUY_LINKS[result.premium_prize_type]}>Buy it in the store</a><p>Purchase is optional and never affects spins.</p></aside>}
    </section>}

    <section className="support"><h2>Keep the music moving</h2><p>Support Lisa's Jazz Alive. Donations are separate from this game and store purchases.</p><a href={DONATE_LINK}>Support LisasJazz →</a></section>
    <footer><Link to="/gift-vault/rules">Official rules</Link><Link to="/shout-outs">Send a shout-out</Link><span>Sponsored by JEMD Holdings, LLC</span></footer>
    {showGate && <div className="modal-backdrop"><form className="modal" onSubmit={gateSubmit}><button type="button" className="close" onClick={() => setShowGate(false)}>×</button><p className="eyebrow">One spin per night</p><h2>Where should we send your gift?</h2><label>Email<input autoFocus type="email" required value={email} onChange={e => setEmail(e.target.value)} /></label><button className="button primary">Enter the Vault</button><p className="fine">We use this to enforce one spin per 8 PM–8 PM CT spin day.</p></form></div>}
  </main>;
}
