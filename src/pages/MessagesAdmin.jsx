import { useState } from 'react';
import { post } from '../lib/api.js';

const inboxDate = new Intl.DateTimeFormat('en-US', {
  timeZone: 'America/Chicago', dateStyle: 'medium', timeStyle: 'short'
});
const splitWindows = value => value.split(',').map(window => window.trim()).filter(Boolean);

function HoursEditor({ settings, facebookUrl, token }) {
  const [hours, setHours] = useState(() => Object.fromEntries(
    Object.entries(settings.hours).map(([day, windows]) => [day, windows.join(', ')])
  ));
  const [overrides, setOverrides] = useState(() => Object.entries(settings.overrides)
    .map(([date, windows], id) => ({ id, date, windows: windows.join(', ') })));
  const [nextId, setNextId] = useState(overrides.length);
  const [away, setAway] = useState(settings.away);
  const [whatsapp, setWhatsapp] = useState(settings.whatsapp);
  const [messenger, setMessenger] = useState(settings.messenger);
  const [facebook, setFacebook] = useState(facebookUrl);
  const [callNumber, setCallNumber] = useState(settings.call_number);
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState('');

  function editOverride(id, change) {
    setOverrides(rows => rows.map(row => row.id === id ? { ...row, ...change } : row));
  }

  async function save(event) {
    event.preventDefault();
    if (saving) return;
    if (new Set(overrides.map(row => row.date)).size !== overrides.length) {
      setNotice('Use each override date only once.');
      return;
    }
    setSaving(true);
    setNotice('');
    try {
      await post('/api/admin/manage', {
        action: 'message_settings',
        facebook_url: facebook.trim(),
        settings: {
          hours: Object.fromEntries(Object.entries(hours).map(([day, windows]) => [day, splitWindows(windows)])),
          overrides: Object.fromEntries(overrides.map(({ date, windows }) => [date, splitWindows(windows)])),
          away, whatsapp: whatsapp.trim(), messenger: messenger.trim(), call_number: callNumber.trim()
        }
      }, token);
      window.dispatchEvent(new Event('message-settings-saved'));
      setNotice('Message settings saved.');
    } catch (error) {
      setNotice(error.message);
    } finally {
      setSaving(false);
    }
  }

  return <section className="admin-card">
    <h2>Message hours and links</h2>
    <form className="stack" onSubmit={save}>
      <label className="check"><input type="checkbox" checked={away} onChange={e => setAway(e.target.checked)} /> Away</label>
      <p>Times use America/Chicago. Separate windows with commas, like 08:00-12:00, 14:00-18:00. Leave hours blank for a closed day. 24:00 means midnight at the end of that day.</p>
      <fieldset className="message-admin-schedule">
        <legend>Weekly hours</legend>
        {Object.entries(hours).map(([day, windows]) => <label key={day}>{day}
          <input value={windows} onChange={e => setHours(current => ({ ...current, [day]: e.target.value }))} />
        </label>)}
      </fieldset>
      <fieldset className="stack">
        <legend>Date overrides</legend>
        <p>Overrides replace weekly hours for that date. Leave override hours blank to close for the day.</p>
        {overrides.map(row => <div className="message-admin-row message-admin-schedule" key={row.id}>
          <label>Date<input type="date" required value={row.date} onChange={e => editOverride(row.id, { date: e.target.value })} /></label>
          <label>Override hours<input value={row.windows} onChange={e => editOverride(row.id, { windows: e.target.value })} /></label>
          <div><button type="button" onClick={() => setOverrides(rows => rows.filter(item => item.id !== row.id))}>Remove override</button></div>
        </div>)}
        <div><button type="button" onClick={() => {
          setOverrides(rows => [...rows, { id: nextId, date: '', windows: '' }]);
          setNextId(id => id + 1);
        }}>Add date override</button></div>
      </fieldset>
      <label>WhatsApp Business URL<input type="url" value={whatsapp} onChange={e => setWhatsapp(e.target.value)} /></label>
      <label>Facebook Messenger URL<input type="url" value={messenger} onChange={e => setMessenger(e.target.value)} /></label>
      <label>After-hours Facebook URL<input type="url" value={facebook} onChange={e => setFacebook(e.target.value)} /></label>
      <label>Call the show phone number (Sunday 8–10 PM CT)
        <input type="tel" value={callNumber} onChange={e => setCallNumber(e.target.value)} />
      </label>
      <div><button type="submit" disabled={saving}>{saving ? 'Saving…' : 'Save message settings'}</button></div>
      {notice && <p role="status">{notice}</p>}
    </form>
  </section>;
}

export default function MessagesAdmin({ data, error, page, setPage, reload, token }) {
  const [pending, setPending] = useState(null);
  const [alert, setAlert] = useState('');

  async function mark(id, status) {
    setPending(id);
    setAlert('');
    try {
      await post('/api/admin/manage', { action: 'message_status', id, status }, token);
      await reload();
    } catch (problem) {
      setAlert(problem.message);
    } finally {
      setPending(null);
    }
  }

  if (error) return <p className="error" role="alert">{error}</p>;
  if (!data) return <p role="status">Loading inbox…</p>;

  return <>
    <section className="admin-card">
      <h1>Message inbox</h1>
      {!data.notifications_configured && <p>Email alerts are not configured. New messages are saved here.</p>}
      {alert && <p className="error" role="alert">{alert}</p>}
      {!data.messages.length && <p>No messages on this page.</p>}
      {data.messages.map(row => <article className="message-admin-row" key={row.id}>
        <h2>{row.name}</h2>
        <p><time dateTime={row.created_at}>{inboxDate.format(new Date(row.created_at))} CT</time> · {row.status}</p>
        <p>{row.contact} · {row.consent ? 'OK to reply' : 'No reply consent'}</p>
        <p>{row.message}</p>
        <div className="message-admin-actions">
          {row.status !== 'new' && <button disabled={pending !== null} onClick={() => mark(row.id, 'new')}>Mark new</button>}
          {row.status !== 'replied' && <button disabled={pending !== null} onClick={() => mark(row.id, 'replied')}>Mark replied</button>}
          {row.status !== 'archived' && <button disabled={pending !== null} onClick={() => mark(row.id, 'archived')}>Archive</button>}
        </div>
      </article>)}
      <div className="message-admin-actions">
        <button disabled={!page} onClick={() => setPage(page - 1)}>Previous page</button>
        <button disabled={!data.has_more} onClick={() => setPage(page + 1)}>Next page</button>
      </div>
    </section>
    <HoursEditor settings={data.settings} facebookUrl={data.facebook_url || ''} token={token} />
  </>;
}
