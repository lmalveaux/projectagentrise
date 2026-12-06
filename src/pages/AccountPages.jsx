import { useState } from 'react';
import { Link } from 'react-router-dom';
import { post } from '../lib/api.js';

export function Unsubscribe() {
  const [email, setEmail] = useState('');
  const [done, setDone] = useState(false);
  const [error, setError] = useState('');
  const submit = async event => {
    event.preventDefault(); setError('');
    try { await post('/api/unsubscribe', { email }); setDone(true); }
    catch (err) { setError(err.message); }
  };
  return <main className="narrow legal"><p className="eyebrow">LisasJazz email preferences</p><h1>Unsubscribe</h1>{done ? <div className="success"><h2>You’re unsubscribed.</h2><p>We saved your request.</p></div> : <form className="stack light-form" onSubmit={submit}><label>Email<input type="email" required value={email} onChange={event => setEmail(event.target.value)} /></label>{error && <p className="error">{error}</p>}<button className="button primary">Unsubscribe</button></form>}<p><Link to="/gift-vault">Back to the LisasJazz Gift Vault</Link></p></main>;
}

export function MysterySantaClaim() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', mailing_address: '' });
  const [done, setDone] = useState(false);
  const [error, setError] = useState('');
  const update = event => setForm(value => ({ ...value, [event.target.name]: event.target.value }));
  const submit = async event => {
    event.preventDefault(); setError('');
    try { await post('/api/mystery-claim', form); setDone(true); }
    catch (err) { setError(err.message); }
  };
  return <main className="narrow legal"><p className="eyebrow">LisasJazz Christmas Eve</p><h1>Mystery Santa claim</h1><p>For a winner contacted by Lisa. Lisa will contact you.</p>{done ? <div className="success"><h2>Your claim is saved.</h2><p>Lisa will contact you.</p></div> : <form className="stack light-form" onSubmit={submit}><label>Name<input name="name" required value={form.name} onChange={update} /></label><label>Email<input name="email" type="email" required value={form.email} onChange={update} /></label><label>Phone (optional)<input name="phone" type="tel" value={form.phone} onChange={update} /></label><label>Mailing address (optional)<textarea name="mailing_address" value={form.mailing_address} onChange={update} /></label>{error && <p className="error">{error}</p>}<button className="button primary">Save claim</button></form>}<p><Link to="/gift-vault">Back to the LisasJazz Gift Vault</Link></p></main>;
}

