# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

The only built surface is the Phase 0 pre-sell site in `site/`. The Phase 1 technician app (Android first, iOS second) is planned but not built; it gets its own product record with platform `android` when its folder exists. The owner dashboard will be web.

## Users

- **Technician (daily user).** Works in an SHK business (also Elektro, Maler, Tischler) of 1 to 10 people. Uses a mid-range Android phone, often with no signal in basements, boiler rooms, and new builds. Job: clock in per job and close it with a site report in under 60 seconds, without ever losing data.
- **Owner (*Meister*, buyer).** Runs the business, uses a web dashboard. Job: manage the crew, review reports, send invoices, export clean data for the *Steuerberater*.
- **Phase 0 visitor.** A *Meister* evaluating the idea on the pre-sell site. Job: understand the flow, try the clickable demo, and decide whether to join the waitlist.

## Product Purpose

Bautackt is an offline-first app for small German trades businesses that covers one flow: *Stempeln* → *Baustellenbericht* → validated *E-Rechnung* (ZUGFeRD / XRechnung) → DATEV export with GoBD archive.

Current phase: Phase 0 pre-sell. Success right now is confirmed (double opt-in) waitlist signups from visitors who have played through the demo. The signup threshold for starting Phase 1 is not set yet (`docs/adr/0001-free-waitlist-after-demo.md`).

## Positioning

The product wins on reliability, not feature count. The main competitor (HERO) loses users because its Android app drops clock-ins and fails to save reports. Bautackt saves every entry on the phone first, shows sync state at all times, and validates every invoice before it can leave.

## Operating Context

- Technicians work in places with no or weak signal and need the app to survive app kills, phone restarts, and days offline.
- Typical jobs and copy examples use SHK wording: *Heizungskeller*, *Wartung Gasbrennwertkessel*, *Thermostatventile*.
- The *E-Rechnung* mandate for domestic B2B applies from 2027 (over €800k turnover) and 2028 (all businesses).
- The *Steuerberater* receives the DATEV export and is a possible referral channel. *Innung* and *Handwerkskammer* are possible distribution channels.
- Phase 0 flow: landing page (`/`) → clickable demo (`/demo/`) → waitlist form on the demo's last screen → double opt-in confirmation (`/bestaetigen/`).

## Capabilities and Constraints

**v1 scope:** offline-first app; start/pause/stop timer per job with a correction log; site report with photos, notes, manually typed materials, customer signature, and PDF; ZUGFeRD / XRechnung from logged time and materials, sent by email; DATEV-compatible export; owner web dashboard.

**Out of scope:** Datanorm or wholesaler catalogs, inventory, quotes, *Aufmaß*, GAEB, payroll, tax logic or advice, full ERP features.

**Hard constraints:**
- Offline is the default state. Every write lands locally first, and the UI always shows sync state.
- Every invoice is validated before it leaves.
- Issued invoices are immutable (GoBD). Corrections create new records, and every change has an audit trail.
- No tax advice (StBerG). Export clean data only.
- Data stays in Germany or the EU (DSGVO).
- Waitlist emails require double opt-in (UWG §7, DSGVO). Only confirmed signups count.

**Open decisions:** Phase 1 tech stack (mobile framework, local DB, sync engine, backend), the invoice validator (KoSIT or Mustangproject), whether invoices are generated on the device or the server, and the waitlist threshold. Domain and contact email are placeholders until the domain is bought (`site/lib/config.ts`).

## Brand Commitments

- Name: Bautackt.
- UI copy is German. Code, comments, and docs are English.
- The pre-sell site addresses the reader as *du* and speaks in first person from David ("Schreib mir direkt"). Whether that voice carries over to the app and dashboard is undecided.

## Evidence on Hand

No testimonials, customer quotes, customer counts, signup numbers, benchmarks, or public pricing exist yet. Do not invent any. The only commercial promise the site makes is that the waitlist is free.

## Product Principles

1. Reliability over features. Never lose a clock-in or a report.
2. Offline first. Always show the user what is synced and what isn't.
3. One flow, under 60 seconds per job for the technician.
4. Legally sound output: valid *E-Rechnung*, GoBD immutability, no tax advice.
5. Show before you ask. Visitors see the product in the demo before they sign up.
