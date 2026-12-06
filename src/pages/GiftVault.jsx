import { useCallback, useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import GiftReels from './GiftReels.jsx';
import { DONATE_LINK } from '../config/giftVault.js';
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
  const [form, setForm] = useState({ email, name: '', item: 'tshirt', size: '', us_18: false });
  const [busy, setBusy] = useState(false);
  const update = e => setForm(v => ({ ...v, [e.target.name]: e.target.type === 'checkbox' ? e.target.checked : e.target.value }));
  const submit = async e => {
    e.preventDefault();
    if (premium && !form.us_18) return;
    setBusy(true);
    try {
      const data = await post('/api/claim', {
        spin_log_id: result.spin_log_id, email,
        personalization: { ...form, email: undefined }
      });
      onDone(data);
    } catch (err) { alert(err.message); } finally { setBusy(false); }
  };
  return <form className="stack claim" onSubmit={submit}>
    <label>Name {premium ? 'for your prize' : ''}<input name="name" required value={form.name} onChange={update} /></label>
    <label>Email<input type="email" value={email} readOnly /></label>
    {premium && <>
      <label>Choose one Eyes on the Rise item<select name="item" value={form.item} onChange={update}><option value="tshirt">T-shirt</option><option value="cup">Cup</option><option value="poster">Poster</option></select></label>
      {form.item === 'tshirt' && <label>T-shirt size<select name="size" required value={form.size} onChange={update}><option value="">Choose a size</option><option>XS</option><option>S</option><option>M</option><option>L</option><option>XL</option><option>2XL</option><option>3XL</option></select></label>}
      <h3>Shipping address</h3>
      <label>Street<input name="street" required value={form.street || ''} onChange={update} /></label>
      <div className="field-row"><label>City<input name="city" required value={form.city || ''} onChange={update} /></label><label>State<input name="state" required maxLength="2" value={form.state || ''} onChange={update} /></label><label>ZIP<input name="zip" required value={form.zip || ''} onChange={update} /></label></div>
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
  const [premiumCode, setPremiumCode] = useState('');
  const [subscribe, setSubscribe] = useState(false);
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
    spin(address, premiumCode, subscribe);
  };
  const spin = async (address, code = '', wantsNews = false) => {
    setSpinning(true); setError(''); setClaimed(null); setResult(null);
    const started = Date.now();
    try {
      const data = await post('/api/spin', { email: address, premium_code: code, subscribe: wantsNews, test: Boolean(testToken) }, testToken);
      await new Promise(r => setTimeout(r, Math.max(0, 2900 - (Date.now() - started))));
      setResult(data);
    } catch (e) { setError(e.message); } finally { setSpinning(false); refresh(); }
  };
  return <main>
    <section className="hero">
      <p className="eyebrow">12 nights · every spin wins</p>
      <h1>LisasJazz <em>Gift Vault</em></h1>
      <p className="lede">Daily Spin, Dec 13–25. A fresh downloadable gift unlocks every night at 8 PM CT.</p>
      {testToken && <p className="notice">Admin test preview · download gifts only</p>}
      {today?.status === 'upcoming' && <p className="reset">Opens Dec 13 at 8 PM CT · <Countdown iso={today.opens_at} clockOffset={today.clockOffset} onEnd={refresh} /></p>}
      {today?.status === 'closed' && <p className="reset">The Gift Vault is closed for the season.</p>}
      {!testToken && today?.status === 'open' && today.premium_round?.is_open && <div className="premium-banner">★ Sunday premium round is open — valid Premium code required. <b>{today.premium_round.winners_remaining} left</b></div>}
      {!testToken && today?.mystery_santa_teaser && <div className="mystery-banner"><span aria-hidden="true">🎁</span><div><b>Christmas Eve Mystery Santa is coming.</b><br />Spin during the entry period for your chance in the random draw.</div></div>}
      <GiftReels images={today?.reel_images || []} spinning={spinning} result={result} />
      {(!result || testToken) && <button className="spin-button" disabled={!canSpin || spinning} onClick={() => setShowGate(true)}>{spinning ? 'Spinning…' : testToken ? 'Test spin' : 'Spin the Vault'}</button>}
      {!testToken && today?.next_reset_at && <p className="reset">Next vault reset: <Countdown iso={today.next_reset_at} clockOffset={today.clockOffset} /></p>}
      {error && <div className="notice">{error}{today?.next_reset_at && <><br /><Countdown iso={today.next_reset_at} /></>}</div>}
    </section>

    {result?.spin_log_id && <section className="win-card" aria-live="polite">
      <div className="confetti" aria-hidden="true">✦ ✧ ★ ✦ ★ ✧</div>
      <p className="eyebrow">{result.is_test ? 'Test gift' : result.tier === 'premium' ? 'Premium winner' : 'Tonight’s gift'}</p>
      <h2>{result.gift_name}</h2>
      {result.mystery_santa_entered && <p className="mystery-entered">You’re entered in the Mystery Santa draw.</p>}
      {!claimed ? <ClaimForm result={result} email={email} onDone={setClaimed} /> : <div className="success"><h3>It’s yours.</h3><p>Your claim is saved.</p>{claimed.download_url && <a className="button primary" href={claimed.download_url}>Download your gift</a>}</div>}
    </section>}

    <section className="support"><h2>Keep LisasJazz moving</h2><p>Donations are separate from this game and store purchases.</p><a href={DONATE_LINK}>Keep LisasJazz Alive!</a></section>
    <footer><span>LisasJazz</span><a href={DONATE_LINK}>Keep LisasJazz Alive!</a><Link to="/gift-vault/rules">Official rules</Link><Link to="/gift-vault/unsubscribe">Unsubscribe</Link><Link to="/gift-vault/mystery-santa/claim">Mystery Santa claim</Link><Link to="/shout-outs">Send a shout-out</Link><span>Sponsored by Jemd Holdings LLC</span></footer>
    {showGate && <div className="modal-backdrop"><form className="modal" onSubmit={gateSubmit}><button type="button" className="close" onClick={() => setShowGate(false)}>×</button><p className="eyebrow">One spin per night</p><h2>Where should we send your gift?</h2><label>Email<input autoFocus type="email" required value={email} onChange={e => setEmail(e.target.value)} /></label>{!testToken && today?.premium_round?.is_open && today.premium_round.winners_remaining > 0 && <label>Premium code<input value={premiumCode} onChange={e => setPremiumCode(e.target.value)} autoComplete="off" /><small>Blank or incorrect code still receives the regular download gift.</small></label>}<label className="check"><input type="checkbox" checked={subscribe} onChange={e => setSubscribe(e.target.checked)} /> Send me LisasJazz gifts and news</label><button className="button primary">Enter the Vault</button><p className="fine">We use your email to enforce one spin per 8 PM–8 PM CT spin day.</p></form></div>}
  </main>;
}


