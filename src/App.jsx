import { Link, Navigate, Route, Routes } from 'react-router-dom';
import GiftVault from './pages/GiftVault.jsx';
import Rules from './pages/Rules.jsx';
import Song from './pages/Song.jsx';
import ShoutLanding, { DropForm, EventForm } from './pages/ShoutOuts.jsx';
import Admin from './pages/Admin.jsx';
import { MysterySantaClaim, Unsubscribe } from './pages/AccountPages.jsx';

document.title = 'LisasJazz Gift Vault';

function Shell({ children }) {
  return <div className="site-shell">
    <header className="topbar">
      <Link className="brand" to="/gift-vault"><span>LJ</span> LisasJazz</Link>
      <nav><Link to="/gift-vault">Gift Vault</Link><Link to="/shout-outs">Shout-Outs</Link></nav>
    </header>
    {children}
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
