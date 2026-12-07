import { Link, NavLink, Navigate, Route, Routes } from 'react-router-dom';
import GiftVault from './pages/GiftVault.jsx';
import Rules from './pages/Rules.jsx';
import Song from './pages/Song.jsx';
import ShoutLanding, { DropForm, EventForm } from './pages/ShoutOuts.jsx';
import Admin from './pages/Admin.jsx';
import MessageMe from './MessageMe.jsx';
import { MysterySantaClaim, Unsubscribe } from './pages/AccountPages.jsx';
import { DONATE_LINK } from './config/giftVault.js';
import './site-nav.css';

document.title = 'LisasJazz Gift Vault';

function Shell({ children }) {
  return <div className="site-shell">
    <header className="topbar">
      <Link className="brand" to="/gift-vault"><span>LJ</span> LisasJazz</Link>
      <nav className="site-nav" aria-label="Main navigation">
        <NavLink to="/gift-vault">Gift Vault</NavLink>
        <NavLink to="/song" end>Listen</NavLink>
        <NavLink to="/shout-outs">Shout-Outs</NavLink>
      </nav>
    </header>
    {children}
    <footer className="site-footer">
      <nav aria-label="Footer navigation">
        <Link to="/gift-vault/rules">Official rules</Link>
        <Link to="/song">Listen</Link>
        <Link to="/shout-outs">Send a shout-out</Link>
        <a href={DONATE_LINK}>Keep LisasJazz Alive!</a>
      </nav>
      <div className="site-footer-details">
        <span>LisasJazz</span>
        <Link to="/gift-vault/unsubscribe">Unsubscribe</Link>
        <Link to="/gift-vault/mystery-santa/claim">Mystery Santa claim</Link>
        <span>Sponsored by Jemd Holdings LLC</span>
      </div>
    </footer>
    <MessageMe />
  </div>;
}

export default function App() {
  return <Shell><Routes>
    <Route path="/" element={<Navigate to="/gift-vault" replace />} />
    <Route path="/gift-vault" element={<GiftVault />} />
    <Route path="/song" element={<Song />} />
    <Route path="/gift-vault/rules" element={<Rules />} />
    <Route path="/gift-vault/unsubscribe" element={<Unsubscribe />} />
    <Route path="/gift-vault/mystery-santa/claim" element={<MysterySantaClaim />} />
    <Route path="/shout-outs" element={<ShoutLanding />} />
    <Route path="/shout-outs/event" element={<EventForm />} />
    <Route path="/shout-outs/drop" element={<DropForm />} />
    <Route path="/admin/gift-vault/*" element={<Admin />} />
    <Route path="*" element={<main className="narrow"><h1>That page took a wrong turn.</h1><Link to="/gift-vault">Back to the Boulevard</Link></main>} />
  </Routes></Shell>;
}
