# Bautackt (Handwerk Field App)

Business case, competitors, pricing, and GTM: vault page `~/vault/business/ideas/Handwerk Field App.md`. Read it only for market or pricing questions.

**Status: Phase 0 (pre-sell).** Production code starts only after enough confirmed waitlist signups (threshold not set yet, see `docs/adr/0001-free-waitlist-after-demo.md`). Until then, build only throwaway prototypes and mockups.

## Repo layout

| Path | What |
|---|---|
| `site/` | Phase 0 pre-sell: landing page (`/`), clickable demo (`/demo/`) ending in the waitlist form, and double opt-in confirmation (`/bestaetigen/`). Next.js on Vercel (`fra1`), Neon Postgres for signups (`site/db/schema.sql`), Resend for the confirmation email. Env vars are listed in `site/.env.example`; without them signups are logged to the terminal. Read `site/AGENTS.md` before touching Next.js code. |

The Phase 1 app gets its own top-level folder once the stack is decided.

## What we are building

An offline-first mobile app for German trades businesses (*Handwerk*) with 1 to 10 people. One flow, nothing more:

```mermaid
flowchart LR
    A[Stempeln<br/>clock in/out per job] --> B[Baustellenbericht<br/>photos, notes, materials, signature]
    B --> C[E-Rechnung<br/>validated ZUGFeRD / XRechnung]
    C --> D[DATEV export<br/>+ GoBD archive]
```

| Who | Device | Needs |
|---|---|---|
| Technician (daily user) | Mid-range **Android** phone, often no signal (basements, new builds) | Clock in and close a job in under 60 seconds, never lose data |
| Owner (*Meister*, buyer) | Web dashboard | Manage crew, review reports, send invoices, export for the *Steuerberater* |

The product wins on **reliability**, not feature count. The main competitor (HERO) loses users because its Android app drops clock-ins and fails to save reports. Every design choice is judged against that.

## Scope fence (v1)

| In | Out |
|---|---|
| Offline-first app, Android first, iOS second | Datanorm / wholesaler price catalogs |
| Start/pause/stop timer per job, with a correction log | Inventory and warehouse |
| Site report: photos, notes, manually typed materials, customer signature, PDF | Quotes, *Aufmaß*, GAEB |
| ZUGFeRD / XRechnung from logged time + materials, sent by email | Payroll |
| DATEV-compatible export | Tax logic or tax advice of any kind |
| Owner web dashboard | Full ERP features |

A request that pulls toward the right column gets flagged to David before any code is written.

## Hard guardrails

1. **Offline is the default state.** Every write lands in local storage first and syncs later. The UI always shows sync state. A clock-in or report must survive app kill, phone restart, and days without signal.
2. **Every invoice is validated before it leaves.** Run the generated ZUGFeRD/XRechnung through the validator in code and in tests. From 2027/2028 an invalid file is legally not an invoice.
3. **Issued invoices are immutable (GoBD).** Write-once storage, audit trail on every change to business records, corrections create new records instead of editing old ones, full export available to the customer.
4. **No tax advice (StBerG).** Export clean data. Never interpret tax rules or pick tax treatment for the user beyond what they enter.
5. **Data stays in Germany/EU** (for example Hetzner). Applies to database, photos, backups, and third-party services that touch customer data (DSGVO).

## Domain vocabulary

| Term | Meaning |
|---|---|
| *Handwerk* / *Handwerker* | Skilled trades / tradesperson |
| *Elektriker, SHK, Maler, Tischler* | Electrician, plumbing-heating-AC, painter, carpenter. Target trades; beachhead is *SHK* |
| *Meister* | Master craftsman, usually the business owner |
| *Stempeln* | Clocking in/out |
| *Baustelle* / *Baustellenbericht* | Job site / site report |
| *E-Rechnung* | Structured electronic invoice, mandatory for domestic B2B: 2027 for >€800k turnover, 2028 for all |
| ZUGFeRD | Hybrid format: PDF/A-3 with embedded XML |
| XRechnung | Pure XML format (German CIUS of EN 16931) |
| DATEV | Dominant accounting software among German tax advisers; the export target |
| GoBD | German rules for audit-proof digital bookkeeping and archiving |
| *Steuerberater* | Tax adviser; receives the export, potential referral channel |
| StBerG | Tax Advisory Act; only licensed advisers may give tax advice |
| *Innung* / *Handwerkskammer* | Trade guild / chamber of crafts; distribution channels |

## Language

UI copy is German. Code, comments, commits, and docs are English. Use SHK trade wording (*Heizungskeller*, *Wartung Gasbrennwertkessel*, *Thermostatventile*) in copy and examples.

## Open decisions

These are undecided. Ask David, then record the answer as an ADR in `docs/adr/` (format: `~/.agents/skills/domain-modeling/ADR-FORMAT.md`).

- Tech stack (mobile framework, local DB, sync engine, backend).
- Validator (KoSIT or Mustangproject), and whether invoice generation runs on device or server.

## Agent skills

### Issue tracker

Issues live in GitHub Issues on `Maduki-tech/bautackt`, managed with the `gh` CLI. See `docs/agents/issue-tracker.md`.

### Triage labels

Uses the five default labels: `needs-triage`, `needs-info`, `ready-for-agent`, `ready-for-human`, `wontfix`. See `docs/agents/triage-labels.md`.

### Domain docs

Single-context: one `GLOSSARY.md` and `docs/adr/` at the repo root. See `docs/agents/domain.md`.
