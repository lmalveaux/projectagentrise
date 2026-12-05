# Lisa's Jazz Alive — Boulevard Gift Vault

Vite/React front end and Vercel serverless functions for the December 13–25, 2026 Gift Vault and public shout-out intake.

## Routes

- `/gift-vault` — daily spin and claim flow
- `/gift-vault/rules` — plain-language rules
- `/shout-outs`, `/shout-outs/event`, `/shout-outs/drop` — public submissions
- `/admin/gift-vault`, `/admin/gift-vault/shouts`, `/admin/gift-vault/drops` — single-host console

## Local setup

1. Install Node.js 20 or newer and run `npm install`.
2. Copy `.env.example` to `.env.local`.
3. Fill the two `VITE_SUPABASE_*` variables with the project URL and anon key. These are used only to sign the administrator in.
4. Add `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, and `ADMIN_EMAIL` to the Vercel project's server environment. Never expose the service-role key in a browser variable.
5. Run the migration `supabase/migrations/20261205020000_lisasjazz_gift_vault.sql` in the target Supabase project.
6. In Supabase Storage, confirm the migration created a **private** bucket named `drops`. Public access must remain disabled. Admin playback uses 15-minute signed URLs.
7. In the host console, replace the blank broadcast secret and review the shout signoff.
8. Replace the placeholder download URLs, Stripe links, donation link, and contact email before launch.
9. Run `npm run dev` locally or deploy to Vercel.

## Supabase Auth

Create one Supabase Auth user for the host. Set `ADMIN_EMAIL` in Vercel to that user's exact email address. Every `/api/admin/*` request verifies the Supabase JWT and compares its email with `ADMIN_EMAIL`.

All Gift Vault tables have RLS enabled and intentionally have no anonymous or public policies. Browser code never queries these tables. The service-role client exists only inside `/api`.

## Reel artwork and practice spins

Apply `supabase/migrations/20261205030000_gift_vault_reels_and_test_mode.sql` after the original Gift Vault migration on the LisasJazz Supabase database before deploying this update.

Place square WebP, PNG, or JPEG artwork in `public/gift-vault-images/` and deploy it with the app. Under **Reel artwork** in Gift Vault Admin, set the matching gift's Image URL to `/gift-vault-images/your-file.webp` or to a public HTTPS image URL. Blank and unavailable images use music icons.

In Gift Vault Admin, turn on **Test mode**, then choose **Open test spin preview** and confirm an email. Before opening day, practice spins use the Dec 13 download gift. You can repeat a practice spin with the same email. Practice spins are excluded from live stats, fulfillment, and CSV exports, and leave all premium slots available. The public page follows the regular schedule while Test mode is enabled.

## Broadcast operation

On December 13, 20, and 24, sign in to the host console and choose **Open now** when Lisa announces the premium round. The database function assigns at most the configured number of premium prizes atomically. Close the round when the segment ends. There is no app-based premium round on December 25.

Voiding a premium win changes that spin to the day's download, clears the claim, decrements the awarded count, and makes the slot available to the next spinner while the round remains open.

## Fulfillment

Fulfillment is manual. Premium personalization and shipping details appear with the spin record. Audio/video uploads remain in the private `drops` bucket. The app does not call shipping, printing, or podcast services.


