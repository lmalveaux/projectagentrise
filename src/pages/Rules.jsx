import { Link } from 'react-router-dom';

export default function Rules() {
  return <main className="narrow legal">
    <p className="eyebrow">Plain-language rules</p><h1>Gift Vault Rules</h1>
    <p><strong>NO PURCHASE NECESSARY.</strong> Purchasing never affects results. This is a free daily promotional game for store offerings sponsored by JEMD Holdings, LLC. <strong>[pending legal review]</strong></p>
    <h2>Dates and spins</h2><p>One spin per email per spin day, running 8 PM to 8 PM Central Time from December 13 through December 25, 2026. The final app spin window begins December 24 at 8 PM and closes December 25 at 8 PM. Everyone who spins receives a gift.</p>
    <h2>Premium prizes</h2><p>On December 13, 20, and 24, the first three verified spinners after the host opens the premium round during the live broadcast receive the premium prize. Premium prizes are limited, open only to U.S. residents age 18 or older, and ship in 7–10 business days. International listeners may claim downloadable gifts but are not eligible for premium prizes.</p>
    <h2>Separate promotions</h2><p>The December 25 Christmas live giveaway is a separate on-air promotion and is not part of this app-based game. Other giveaways announced live on air are also separate.</p>
    <h2>Shout-outs and support</h2><p>Shout-out submissions are voluntary and give permission to broadcast and share. LisasJazz donations are separate from purchases and from this game.</p>
    <h2>Questions</h2><p>Contact: <a href="mailto:hello@example.com">hello@example.com</a> (placeholder).</p>
    <Link className="button primary" to="/gift-vault">Back to the Vault</Link>
  </main>;
}
