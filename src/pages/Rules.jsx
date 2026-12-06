import { Link } from 'react-router-dom';

export default function Rules() {
  return <main className="narrow legal">
    <p className="eyebrow">LisasJazz official rules</p><h1>LisasJazz Gift Vault Rules</h1>
    <p><strong>NO PURCHASE NECESSARY.</strong> A purchase or donation will not improve the chance of winning. Sponsored by Jemd Holdings LLC. <strong>[pending legal review]</strong></p>
    <h2>Eligibility</h2><p>Open to legal residents of the United States who are 18 or older. Void where prohibited.</p>
    <h2>Spin window</h2><p>One spin per unique lowercased email per spin day. The promotion runs from December 13, 2026 at 8:00 PM Central Time through December 25, 2026 at 8:00 PM Central Time. Each spin day resets at 8:00 PM CT. Every completed spin receives the regular download gift unless it qualifies for a Sunday premium item.</p>
    <h2>Sunday premium rounds</h2><p>On Sunday, December 13 and Sunday, December 20, the host may open a premium round. The first three eligible spinners while the round is open who enter the valid server-checked Premium code before spinning receive one Eyes on the Rise item of their choice: a T-shirt (size required), cup, or poster. A blank or incorrect code receives the regular download gift. No stock tracking is used.</p>
    <h2>Christmas Eve Mystery Santa</h2><p>One entry is available for each unique lowercased email with at least one completed spin from December 13, 2026 at 8:00 PM CT through the configured ENTRY_CUTOFF, default December 24, 2026 at 9:00 PM CT. A winner is selected at random using a cryptographically secure method. Odds depend on the number of eligible entries. Earlier winners are excluded from alternate draws. Claim deadline: <strong>[claim deadline placeholder]</strong>. Alternate-winner deadline: <strong>[alternate winner deadline placeholder]</strong>. Approximate retail value: <strong>[approximate retail value placeholder]</strong>. Lisa will contact the winner.</p>
    <h2>General terms</h2><p>LisasJazz and Jemd Holdings LLC may verify eligibility, disqualify fraud or abuse, and select an alternate if a winner is ineligible or misses the stated claim deadline. This promotion is not sponsored, endorsed, administered by, or associated with Facebook.</p>
    <h2>Donations</h2><p>Donations to support LisasJazz are separate from this promotion and do not affect spins, prizes, entries, or odds.</p>
    <h2>Questions</h2><p>Contact: <a href="mailto:hello@example.com">hello@example.com</a> (placeholder).</p>
    <Link className="button primary" to="/gift-vault">Back to the LisasJazz Gift Vault</Link>
  </main>;
}

