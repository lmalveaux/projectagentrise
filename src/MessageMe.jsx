import { useCallback, useEffect, useRef, useState } from 'react';
import { api, post } from './lib/api.js';
import './message-me.css';

const nextWindow = new Intl.DateTimeFormat('en-US', {
  timeZone: 'America/Chicago', weekday: 'long', month: 'short', day: 'numeric',
  hour: 'numeric', minute: '2-digit'
});
const centralDay = new Intl.DateTimeFormat('en-US', {
  timeZone: 'America/Chicago', weekday: 'long', month: 'short', day: 'numeric'
});
const centralTime = new Intl.DateTimeFormat('en-US', {
  timeZone: 'America/Chicago', hour: 'numeric', minute: '2-digit'
});

function returnMessage(availability) {
  if (!availability.next_open_at) return '';
  const opening = new Date(availability.next_open_at);
  const today = centralDay.format(new Date(availability.server_time));
  const date = centralDay.format(opening);
  const time = centralTime.format(opening).replace(':00', '');
  return `I'm back at ${time} CT${date === today ? '' : ` on ${date}`}.`;
}

export default function MessageMe() {
  const [availability, setAvailability] = useState(null);
  const [hoursError, setHoursError] = useState(false);
  const [error, setError] = useState('');
  const [saved, setSaved] = useState(false);
  const [sending, setSending] = useState(false);
  const dialog = useRef(null);
  const submitting = useRef(false);

  const refresh = useCallback(async () => {
    try {
      const status = await api('/api/messages');
      setAvailability(status);
      setHoursError(false);
    } catch {
      setAvailability(null);
      setHoursError(true);
    }
  }, []);

  useEffect(() => {
    refresh();
    const timer = setInterval(refresh, 30000);
    window.addEventListener('message-settings-saved', refresh);
    return () => {
      clearInterval(timer);
      window.removeEventListener('message-settings-saved', refresh);
    };
  }, [refresh]);

  useEffect(() => {
    if (!availability?.call_href) return;
    const remaining = Date.parse(availability.call_ends_at) - Date.parse(availability.server_time);
    const timer = setTimeout(() => {
      setAvailability(current => current === availability ? { ...current, call_href: null } : current);
    }, Math.max(0, remaining));
    return () => clearTimeout(timer);
  }, [availability]);

  async function submit(event) {
    event.preventDefault();
    if (submitting.current) return;
    const fields = new FormData(event.currentTarget);
    submitting.current = true;
    setSending(true);
    setError('');
    try {
      await post('/api/messages', {
        name: fields.get('name'),
        contact: fields.get('contact'),
        message: fields.get('message'),
        consent: fields.has('consent'),
        website: fields.get('website')
      });
      setSaved(true);
    } catch (problem) {
      setError(problem.message);
    } finally {
      submitting.current = false;
      setSending(false);
    }
  }

  function openMessage() {
    setSaved(false);
    setError('');
    dialog.current.showModal();
    refresh();
  }

  const online = availability?.online === true;
  const facebookUrl = !online ? availability?.facebook_url : null;
  const next = availability?.next_open_at
    ? `${nextWindow.format(new Date(availability.next_open_at))} CT`
    : '';

  return <>
    <div className={`message-dock${facebookUrl ? ' message-dock-facebook' : ''}`}>
      {facebookUrl ? <>
        <a className="button message-launcher" href={facebookUrl} target="_blank" rel="noopener noreferrer">Message me on Facebook</a>
        {next && <small>{returnMessage(availability)}</small>}
        <button className="message-form-link" type="button" onClick={openMessage}>or leave a message here</button>
      </> : <button className="button message-launcher" type="button" onClick={openMessage}>
        {online ? "Message me now: I'm online" : 'Leave a message'}
        {!online && next && <small>Next: {next}</small>}
      </button>}
    </div>
    <dialog ref={dialog} className="message-dialog" aria-labelledby="message-title">
      <button className="message-close" type="button" aria-label="Close message form" onClick={() => dialog.current.close()}>×</button>
      <h2 id="message-title">{online ? 'Message me now' : 'Leave a message'}</h2>
      <p role="status">{online ? "I'm online." : [
        availability?.away ? 'I’m away right now.' : '',
        next ? `Next scheduled opening: ${next}.` : hoursError ? 'Message hours are temporarily unavailable.' :
          availability ? 'There are no upcoming hours posted.' : 'Checking message hours…'
      ].filter(Boolean).join(' ')}</p>
      {saved
        ? <p role="status">Your message was saved. Thank you.</p>
        : <form className="stack" onSubmit={submit}>
          <label>Name<input name="name" autoComplete="name" required maxLength={120} /></label>
          <label>Email or phone<input name="contact" required maxLength={254} /></label>
          <label>Message<textarea name="message" required maxLength={1000} rows={4} /></label>
          <label className="check"><input type="checkbox" name="consent" /> OK to reply to me about this message</label>
          <div className="message-honeypot" aria-hidden="true">
            <label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
          </div>
          {error && <p className="error" role="alert">{error}</p>}
          <button className="button primary" type="submit" disabled={sending}>{sending ? 'Sending…' : 'Send message'}</button>
        </form>}
      {(availability?.whatsapp || availability?.messenger || availability?.call_href) &&
        <nav className="message-channels" aria-label="Other ways to reach LisasJazz">
          {availability.whatsapp && <a href={availability.whatsapp}>WhatsApp Business</a>}
          {availability.messenger && <a href={availability.messenger}>Facebook Messenger</a>}
          {availability.call_href && <a href={availability.call_href}>Call the show</a>}
        </nav>}
    </dialog>
  </>;
}
