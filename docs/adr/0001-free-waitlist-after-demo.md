# Phase 0 validates with a free waitlist after the demo, not a deposit

Phase 0 originally asked for a €49 refundable deposit through a Stripe Payment Link, on a static site hosted on Hostinger. We dropped the deposit: the landing page sends visitors into the clickable demo, and the waitlist form sits on the demo's last screen, so every signup has seen the product first. Questions go to David by `mailto:`. Signups are stored in our own database, and German law (UWG §7, DSGVO) requires double opt-in before any marketing email, so only confirmed signups count.

This needs a server, so the site moved from a static export on Hostinger to Vercel (functions in `fra1`), with Neon Postgres (Frankfurt) for the `waitlist` table and Resend (EU region) for the confirmation email. Hostinger keeps the domain and the mailbox.

## Consequences

- The Phase 0 gate counts confirmed waitlist signups, not deposits. A free signup is a weaker signal than paying €49, so the threshold must be higher than 10. The number is still open.
- Neon is only for the waitlist. It does not decide the Phase 1 database, which has much stricter needs (offline sync, GoBD archive, hosting in Germany).
- Vercel's Hobby plan forbids commercial use, so the live site needs Vercel Pro.

## Considered options

- Hostinger PHP + MySQL + mailbox SMTP: fewest tools, but David uses Hostinger only for domains and deploys to Vercel.
- Brevo or another newsletter service: rejected to keep the signup list in a database we own.
