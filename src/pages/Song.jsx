import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api, post } from '../lib/api.js';
import './song.css';

export default function Song() {
  const [song, setSong] = useState(null);
  const [loadError, setLoadError] = useState('');
  const [email, setEmail] = useState('');
  const [consent, setConsent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [subscribed, setSubscribed] = useState(false);
  const [signupError, setSignupError] = useState('');
  const [coverFailed, setCoverFailed] = useState(false);
  const title = song?.title || 'Listen to LisasJazz';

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

  return <main className="narrow legal music-hub">
    <section className="music-feature" aria-labelledby="music-title">
      <div>
        <p className="eyebrow">Featured song</p>
        <h1 id="music-title">{title}</h1>
        <p>From LisasJazz. Music you can feel.</p>
        {loadError && <p role="status">{loadError}</p>}
        {!song && !loadError && <p role="status">Loading music…</p>}
        {song && !song.url && <p>The featured song link is coming soon.</p>}
      </div>
      {song?.cover_url && !coverFailed
        ? <img className="song-cover" src={song.cover_url} alt={`Cover art for ${title}`} onError={() => setCoverFailed(true)} />
        : <div className="song-cover song-cover-placeholder" aria-hidden="true"><span>LJ</span></div>}
      {song?.kind === 'mp3' && <audio aria-label="LisasJazz song" controls preload="none" src={song.url} />}
      {song?.kind === 'link' && <a className="button gold" href={song.url}>Listen</a>}
    </section>
    {(song?.new_music || song?.collection) && <div className="music-cards">
      {song.new_music && <section className="music-card music-release" aria-labelledby="music-release">
        <h2 id="music-release">New music</h2>
        {song.new_music.title && <h3>{song.new_music.title}</h3>}
        {song.new_music.blurb && <p>{song.new_music.blurb}</p>}
        <a className="button gold" href={song.new_music.url}>Listen on Spotify</a>
      </section>}
      {song.collection && <section className="music-card music-collection" aria-labelledby="music-collection">
        <h2 id="music-collection">Collection</h2>
        {song.collection.embed_url && <iframe
          className="music-embed"
          title="LisasJazz collection on Spotify"
          src={song.collection.embed_url}
          loading="lazy"
          allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
          allowFullScreen
        />}
        <p><a className="button gold" href={song.collection.url}>Open in Spotify</a></p>
      </section>}
    </div>}
    {(song?.mixcloud_url || song?.kayt_live_url) && <nav className="music-stations" aria-label="More ways to listen">
      {song.mixcloud_url && <a className="button" href={song.mixcloud_url}>Mixcloud</a>}
      {song.kayt_live_url && <a className="button" href={song.kayt_live_url}>KAYT-FM live</a>}
    </nav>}
    <h2>Stay in touch</h2>
    {subscribed
      ? <p role="status">You’re signed up for LisasJazz gifts and news.</p>
      : <form className="stack light-form" onSubmit={subscribe}>
        <label>Email<input type="email" autoComplete="email" required value={email} onChange={event => setEmail(event.target.value)} /></label>
        <div className="song-consent">
          <label className="check"><input type="checkbox" required aria-describedby="song-consent-details" checked={consent} onChange={event => setConsent(event.target.checked)} /> Send me LisasJazz gifts and news</label>
          <small id="song-consent-details">By checking, you agree to receive emails from LisasJazz (Jemd Holdings LLC). <Link to="/gift-vault/unsubscribe">Unsubscribe anytime.</Link></small>
        </div>
        {signupError && <p className="error" role="alert">{signupError}</p>}
        <button className="button primary" disabled={!consent || busy}>{busy ? 'Signing up…' : 'Sign up'}</button>
      </form>}
    <p><Link to="/gift-vault">Back to the LisasJazz Gift Vault</Link></p>
  </main>;
}
