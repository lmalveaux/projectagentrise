import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api, post } from '../lib/api.js';

export default function Song() {
  const [song, setSong] = useState(null);
  const [loadError, setLoadError] = useState('');
  const [email, setEmail] = useState('');
  const [consent, setConsent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [subscribed, setSubscribed] = useState(false);
  const [signupError, setSignupError] = useState('');

  useEffect(() => {
    const controller = new AbortController();
    api('/api/song', { signal: controller.signal })
      .then(setSong)
      .catch(error => { if (!controller.signal.aborted) setLoadError(error.message); });
    return () => controller.abort();
  }, []);

  async function subscribe(event) {
    event.preventDefault();
    if (!consent || busy) return;
    setBusy(true);
    setSignupError('');
    try {
      await post('/api/song', { email, subscribe: consent });
      setSubscribed(true);
    } catch (error) {
      setSignupError(error.message);
    } finally {
      setBusy(false);
    }
  }

  return <main className="narrow legal">
    <p className="eyebrow">LisasJazz</p>
    <h1>Listen to the song</h1>
    {loadError && <p role="status">{loadError}</p>}
    {!song && !loadError && <p role="status">Loading song…</p>}
    {song && !song.url && <p>The song link is coming soon.</p>}
    {song?.kind === 'mp3' && <p>
      <audio aria-label="LisasJazz song" controls preload="none" src={song.url} style={{ maxWidth: '100%' }} />
    </p>}
    {song?.kind === 'link' && <a className="button gold" href={song.url}>Listen</a>}
    <h2>Stay in touch</h2>
    {subscribed
      ? <p role="status">You’re signed up for LisasJazz gifts and news.</p>
      : <form className="stack light-form" onSubmit={subscribe}>
        <label>Email<input type="email" autoComplete="email" required value={email} onChange={event => setEmail(event.target.value)} /></label>
        <label className="check"><input type="checkbox" required checked={consent} onChange={event => setConsent(event.target.checked)} /> Send me LisasJazz gifts and news</label>
        {signupError && <p className="error" role="alert">{signupError}</p>}
        <button className="button primary" disabled={busy}>{busy ? 'Signing up…' : 'Sign up'}</button>
      </form>}
    <p><Link to="/gift-vault">Back to the LisasJazz Gift Vault</Link></p>
  </main>;
}
