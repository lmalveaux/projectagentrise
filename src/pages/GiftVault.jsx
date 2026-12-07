import { useCallback, useEffect, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import GiftReels, { PullLever } from './GiftReels.jsx';
import { DONATE_LINK } from '../config/giftVault.js';
import { api, post } from '../lib/api.js';

const bulbs = Array.from({ length: 15 }, (_, index) => <i key={index} />);

function Laurel({ mirrored = false }) {
  return <svg className={`slot-laurel${mirrored ? ' slot-laurel-mirrored' : ''}`} viewBox="0 0 56 54" aria-hidden="true">
    <path d="M51 50Q17 48 9 7" fill="none" stroke="currentColor" strokeWidth="1.5" />
    <path fill="currentColor" d="M11 16Q1 12 5 1q8 6 6 15Zm6 13Q4 27 2 17q11 1 15 12Zm4 5q-8-11-2-19 7 7 2 19Zm8 9Q12 44 8 34q12-2 21 9Zm6 3q-9-9-4-19 8 7 4 19Zm11 4q-14 8-23 1 9-7 23-1Z" />
  </svg>;
}

function RedLily() {
  return <svg className="slot-lily" viewBox="0 0 84 82" aria-hidden="true">
    <path d="M33 46Q40 65 20 78M33 55Q20 57 12 49q0 13 20 12m-5 9q14 1 24-10-2 14-25 14" fill="none" stroke="#af9045" strokeWidth="2" />
    <g stroke="#780b25" strokeWidth="1.4" strokeLinejoin="round">
      <path d="M33 45Q7 46 3 22q22-2 34 20" fill="#be1636" />
      <path d="M35 44Q15 22 28 5q16 15 11 37" fill="#ec3b4d" />
      <path d="M38 43Q38 16 63 10q-2 23-24 35" fill="#c8102e" />
      <path d="M38 44q18-22 39-11-11 20-41 15" fill="#f24e56" />
      <path d="M37 45q15 1 23 17-22 2-25-16m0-1Q22 40 10 52q15 13 25-7" fill="#a90c2a" />
    </g>
    <path d="M35 45 19 29m16 16 9-23m-9 23 22-8" fill="none" stroke="#ffc77f" strokeWidth="1.4" strokeLinecap="round" />
    <path d="M17 27l3 3m24-10v4m11 14 4-2" stroke="#ffe0a0" strokeWidth="2.8" strokeLinecap="round" />
  </svg>;
}

function playCabinetSound(context, notes) {
  if (context?.state !== 'running') return;
  notes.forEach((frequency, index) => {
    const start = context.currentTime + index * 0.085;
    const oscillator = context.createOscillator();
    const volume = context.createGain();
    oscillator.type = 'triangle';
    oscillator.frequency.value = frequency;
    volume.gain.setValueAtTime(0.065, start);
    volume.gain.exponentialRampToValueAtTime(0.001, start + 0.16);
    oscillator.connect(volume).connect(context.destination);
    oscillator.start(start);
    oscillator.stop(start + 0.16);
  });
}

function SlotConfetti() {
  return <div className="slot-confetti" aria-hidden="true">
    {Array.from({ length: 20 }, (_, index) => <i key={index} style={{
      '--x': `${((index * 53) % 365) - 182}px`,
      '--y': `${-(54 + (index * 31) % 130)}px`,
      '--turn': `${index * 67}deg`
    }} />)}
  </div>;
}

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
  const [soundOn, setSoundOn] = useState(false);
  const audio = useRef(null);
  const soundEnabled = useRef(false);
  const spinPending = useRef(false);
  useEffect(() => () => { audio.current?.close().catch(() => {}); }, []);
  const refresh = useCallback(() => api('/api/today')
    .then(data => setToday({ ...data, clockOffset: Date.parse(data.server_time) - Date.now() }))
    .catch(e => setError(e.message)), []);
  useEffect(() => { refresh(); const id = setInterval(refresh, 15000); return () => clearInterval(id); }, [refresh]);
  const canSpin = today?.status === 'open' || (testToken && today?.status === 'upcoming');
  const showSpin = !result || Boolean(testToken);
  const openGate = () => { if (canSpin && !spinPending.current && showSpin) setShowGate(true); };
  const toggleSound = async () => {
    if (soundOn) {
      soundEnabled.current = false;
      setSoundOn(false);
      return;
    }
    try {
      audio.current ??= new window.AudioContext();
      await audio.current.resume();
      soundEnabled.current = true;
      setSoundOn(true);
    } catch { setSoundOn(false); }
  };
  const gateSubmit = e => {
    e.preventDefault();
    if (!canSpin || spinPending.current) return;
    const address = email.trim().toLowerCase();
    if (!testToken) localStorage.setItem('giftVaultEmail', address);
    setEmail(address);
    setShowGate(false);
    spin(address, premiumCode, subscribe);
  };
  const spin = async (address, code = '', wantsNews = false) => {
    spinPending.current = true;
    setSpinning(true); setError(''); setClaimed(null); setResult(null);
    const started = Date.now();
    if (soundOn) playCabinetSound(audio.current, [140, 190, 240]);
    try {
      const data = await post('/api/spin', { email: address, premium_code: code, subscribe: wantsNews, test: Boolean(testToken) }, testToken);
      if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        await new Promise(resolve => setTimeout(resolve, Math.max(0, 1500 - (Date.now() - started))));
      }
      setResult(data);
    } catch (e) { setError(e.message); } finally {
      spinPending.current = false;
      setSpinning(false);
      refresh();
    }
  };
  useEffect(() => {
    if (!result?.spin_log_id || !soundEnabled.current) return;
    const delay = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 700;
    const timer = setTimeout(() => {
      if (soundEnabled.current) playCabinetSound(audio.current, [523, 659, 784]);
    }, delay);
    return () => clearTimeout(timer);
  }, [result]);
  return <main>
    <section className="hero slot-stage">
      <div className="slot-cabinet">
        <div className="slot-inner">
          <header className="slot-marquee">
            <div className="slot-bulbs" aria-hidden="true">{bulbs}</div>
            <span className="slot-fleur" aria-hidden="true">⚜</span>
            <div className="slot-seal" role="img" aria-label="LisasJazz wax seal">LJ</div>
            <h1><span>LisasJazz</span><em>Gift Vault</em></h1>
            <div className="slot-anniversary">
              <Laurel /><span>Celebrating 8 Years</span><Laurel mirrored />
            </div>
            <p className="eyebrow">12 nights · every spin wins</p>
            <div className="slot-bulbs" aria-hidden="true">{bulbs}</div>
          </header>
          <div className="slot-deck">
            <GiftReels images={today?.reel_images || []} spinning={spinning} result={result} />
            <PullLever disabled={!canSpin || spinning || !showSpin} onPull={openGate} />
          </div>
          <div className="slot-controls">
            {showSpin && <button className="spin-button slot-spin" type="button" disabled={!canSpin || spinning} onClick={openGate}>{spinning ? 'Spinning…' : testToken ? 'Test spin' : 'Spin the Vault'}</button>}
            <button className="slot-sound" type="button" aria-pressed={soundOn} onClick={toggleSound}>Sound {soundOn ? 'on' : 'off'}</button>
          </div>
          <div className="slot-tray" aria-live="polite">
            <span>Gift tray</span>
            {result?.spin_log_id && <>
              <div className="slot-prize">
                {result.image_url && <img src={result.image_url} alt="" onError={event => { event.currentTarget.hidden = true; }} />}
                <strong>{result.gift_name}</strong>
              </div>
              <SlotConfetti />
            </>}
          </div>
          <div className="slot-signature">
            <RedLily />
            <span className="slot-fleur slot-fleur-bottom" aria-hidden="true">⚜</span>
            <span className="slot-handle">@lisasjazz</span>
          </div>
        </div>
      </div>
      <footer className="slot-broadcast">Sundays 8-10p CT · KAYT-FM · KAYTFM.com</footer>
      <p className="lede">Daily Spin, Dec 13–25. A fresh downloadable gift unlocks every night at 8 PM CT.</p>
      {testToken && <p className="notice">Admin test preview · download gifts only</p>}
      {today?.status === 'upcoming' && <p className="reset">Opens Dec 13 at 8 PM CT · <Countdown iso={today.opens_at} clockOffset={today.clockOffset} onEnd={refresh} /></p>}
      {today?.status === 'closed' && <p className="reset">The Gift Vault is closed for the season.</p>}
      {!testToken && today?.status === 'open' && today.premium_round?.is_open && <div className="premium-banner">★ Sunday premium round is open — valid Premium code required. <b>{today.premium_round.winners_remaining} left</b></div>}
      {!testToken && today?.mystery_santa_teaser && <div className="mystery-banner"><span aria-hidden="true">🎁</span><div><b>Christmas Eve Mystery Santa is coming.</b><br />Spin during the entry period for your chance in the random draw.</div></div>}
      {!testToken && today?.next_reset_at && <p className="reset">Next vault reset: <Countdown iso={today.next_reset_at} clockOffset={today.clockOffset} /></p>}
      {error && <div className="notice">{error}{today?.next_reset_at && <><br /><Countdown iso={today.next_reset_at} /></>}</div>}
    </section>

    {result?.spin_log_id && <section className="win-card" aria-live="polite">
      <p className="eyebrow">{result.is_test ? 'Test gift' : result.tier === 'premium' ? 'Premium winner' : 'Tonight’s gift'}</p>
      <h2>{result.gift_name}</h2>
      {result.mystery_santa_entered && <p className="mystery-entered">You’re entered in the Mystery Santa draw.</p>}
      {!claimed ? <ClaimForm result={result} email={email} onDone={setClaimed} /> : <div className="success"><h3>It’s yours.</h3><p>Your claim is saved.</p>{claimed.download_url && <a className="button primary" href={claimed.download_url}>Download your gift</a>}</div>}
    </section>}

    <section className="support"><h2>Keep LisasJazz Alive</h2><p>Donations are separate from this game and store purchases.</p><a href={DONATE_LINK}>Keep LisasJazz Alive!</a></section>
    <footer><span>LisasJazz</span><a href={DONATE_LINK}>Keep LisasJazz Alive!</a><Link to="/gift-vault/rules">Official rules</Link><Link to="/gift-vault/unsubscribe">Unsubscribe</Link><Link to="/gift-vault/mystery-santa/claim">Mystery Santa claim</Link><Link to="/shout-outs">Send a shout-out</Link><span>Sponsored by Jemd Holdings LLC</span></footer>
    {showGate && <div className="modal-backdrop"><form className="modal" onSubmit={gateSubmit}><button type="button" className="close" onClick={() => setShowGate(false)}>×</button><p className="eyebrow">One spin per night</p><h2>Where should we send your gift?</h2><label>Email<input autoFocus type="email" required value={email} onChange={e => setEmail(e.target.value)} /></label>{!testToken && today?.premium_round?.is_open && today.premium_round.winners_remaining > 0 && <label>Premium code<input value={premiumCode} onChange={e => setPremiumCode(e.target.value)} autoComplete="off" /><small>Blank or incorrect code still receives the regular download gift.</small></label>}<label className="check"><input type="checkbox" checked={subscribe} onChange={e => setSubscribe(e.target.checked)} /> Send me LisasJazz gifts and news</label><button className="button primary">Enter the Vault</button><p className="fine">We use your email to enforce one spin per 8 PM–8 PM CT spin day.</p></form></div>}
  </main>;
}
