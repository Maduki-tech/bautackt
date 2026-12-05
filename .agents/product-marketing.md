# Product Marketing Context

**Document version:** v1
**Last updated:** 2026-12-05

## Product Overview

**One-liner:** Offline-first mobile app for German SHK trades businesses (1 to 10 people) that turns a job from clock-in to validated E-Rechnung and DATEV export in one flow.
**What it does:** Technicians clock in per job on Android (even without signal in a basement), record photos, notes, materials, and customer signature in a site report, and close the job in under 60 seconds. Owners review reports in a web dashboard, send validated ZUGFeRD or XRechnung invoices by email, and export GoBD-archived records for their Steuerberater via DATEV.
**Product category:** Handwerkersoftware / mobile Zeiterfassung, Baustellenbericht und E-Rechnung für SHK-Betriebe
**Product type:** Mobile app (Android first, iOS second) + owner web dashboard (B2B SaaS)
**Business model:** Phase 0 pre-sell. Free clickable demo (`/demo/`) followed by a free double-opt-in waitlist (`/bestaetigen/`). No payment or subscription yet; production build starts after waitlist validation.

## Target Audience

**Target companies:** German *Handwerk* businesses with 1 to 10 people. Beachhead trade is SHK (*Sanitär, Heizung, Klima*); later Elektriker, Maler, Tischler.
**Decision-makers:** Owner (*Meister*), often still working on sites or doing office paperwork in the evening.
**Primary use case:** Capturing job time, site documentation, and materials on site without losing data in dead zones, then turning that directly into a valid E-Rechnung and DATEV export.
**Jobs to be done:**
- Stop losing hours and material entries between the job site and the office.
- Close the evening paperwork loop so invoices go out the same day instead of piling up on the weekend.
- Meet the 2027/2028 German B2B E-Rechnung mandate and GoBD archiving rules without buying a bloated ERP.
**Use cases:**
- Routine maintenance (*Wartung Gasbrennwertkessel*) or repair (*Tausch Thermostatventile*) in a basement (*Heizungskeller*) with no mobile reception.
- Billing commercial clients (*Hausverwaltungen*, *Wohnungsbaugesellschaften*, local businesses) with validated ZUGFeRD or XRechnung.
- Monthly handover of clean, immutable invoices to the *Steuerberater* via DATEV export.

## Personas

| Persona | Cares about | Challenge | Value we promise |
|---|---|---|---|
| Technician (*Monteur*, daily user) | Fast clock-in, no lost entries, simple Android app | Mid-range Android phone, no signal in basements or new builds, hates clunky forms | Clock in and close a job in under 60 seconds; works offline and survives app kills or phone restarts |
| Owner (*Meister*, buyer) | Getting paid on time, clean invoices, less evening office work, staying compliant | Re-typing paper timesheets or WhatsApp photos at night, chasing missing material notes, E-Rechnung 2027/2028 deadline | One flow from basement to *Steuerberater*: validated E-Rechnung, GoBD archive, DATEV export |
| Tax adviser (*Steuerberater*, influencer) | Clean structured data, GoBD-compliant records, DATEV compatibility | Chaotic PDFs, missing receipts, edited invoices | Clean DATEV export and immutable, validated invoices without tax-logic interference |

## Problems & Pain Points

**Core problem:** Small SHK businesses are stuck between paper/WhatsApp chaos and bloated Handwerker-ERP suites whose Android apps fail offline.
**Why alternatives fall short:**
- Paper timesheets and WhatsApp photos have to be re-typed in the office in the evening, losing billable time and materials.
- Full ERP suites (like HERO) overload small crews with 80 menu items and still drop clock-ins or fail to save reports when Android loses signal.
- Standard PDF invoices from Word or Excel will not count as valid domestic B2B invoices from 2027/2028.
**What it costs them:** Unbilled hours and forgotten materials, unpaid evening and weekend office work, rejected or legally invalid B2B invoices.
**Emotional tension:** Frustration paying monthly for software the crew refuses to use because it loses their work, plus growing time pressure ahead of the 2027/2028 E-Rechnung deadlines.

## Competitive Landscape

**Direct:** HERO and similar Handwerker field apps. Fall short on reliability: Android app drops clock-ins and fails to save site reports without signal, while bundling heavy ERP features small shops do not need.
**Secondary:** Paper timesheets (*Stundenzettel*), clipboards (*Klemmbrett*), WhatsApp photo groups, Word/Excel invoicing. Fall short because every job gets entered twice and produces no valid ZUGFeRD/XRechnung or GoBD archive.
**Indirect:** Full trade ERP / accounting suites (Datanorm, GAEB, warehouse, payroll). Fall short because a 1 to 10 person crew spends weeks configuring features it never uses.

## Differentiation

**Key differentiators:**
- Offline is the default state: every write lands in local storage first, syncs later, and the UI always shows sync state.
- Strict single-flow scope: Stempeln -> Baustellenbericht -> validated E-Rechnung -> DATEV export + GoBD archive. Nothing else.
- Every invoice is validated before it leaves the app; invalid ZUGFeRD/XRechnung files cannot be sent.
- Issued invoices are immutable (GoBD), with audit trails and correction invoices instead of silent edits.
- Data stays in Germany/EU (DSGVO).
**How we do it differently:** Reliability over feature count. No Datanorm catalogs, no warehouse, no quotes/Aufmaß/GAEB, no payroll, no tax advice.
**Why that's better:** Technicians actually use it on site because it never eats their work, and owners do not pay for or maintain an ERP.
**Why customers choose us:** They want one dependable tool that closes the job on site and hands clean data to their *Steuerberater*.

## Objections

| Objection | Response |
|---|---|
| "Does it really work without reception in a basement?" | Every entry writes to local storage on the phone first and syncs when reception returns. It survives app crashes, restarts, and days offline, and shows sync state at the top of the screen. |
| "What does the waitlist cost?" | Nothing. Free double-opt-in email list, no payment, no subscription, unsubscribe any time. |
| "Can you also handle quotes, GAEB, Datanorm, or warehouse?" | No, by design. Bautackt focuses strictly on the job-to-invoice flow so it stays fast and reliable. |
| "Where is my data stored?" | In data centers in Germany / the EU (DSGVO). |

**Anti-persona:** Large trades companies (>20 people) needing full ERP, GAEB tendering, Datanorm wholesaler catalogs, inventory/warehouse management, or payroll.

## Switching Dynamics

**Push:** Dropped clock-ins and lost photos in current apps, evening paperwork backlog, upcoming 2027/2028 E-Rechnung mandate.
**Pull:** Closing a job on site in under 60 seconds, validated E-Rechnung generated from logged time and materials, clean DATEV export.
**Habit:** Paper *Stundenzettel* in the van, WhatsApp messages to the office, PDF invoices from Word/Excel.
**Anxiety:** Fear that a new app will also lose data on site, crew resistance to another complicated tool, uncertainty about legal compliance (GoBD, E-Rechnung).

## Customer Language

**How they describe the problem:**
- "Stundenzettel im Transporter, abends im Büro abtippen."
- "Im Heizungskeller kein Empfang, und die App verschluckt die Stempelzeit."
- "Die Fotos liegen irgendwo im Handy oder in WhatsApp."
**How they describe us:**
- "Rechnung fertig, bevor du vom Hof fährst."
- "Ein Auftrag, ein Weg. Vom Keller bis zum Steuerberater."
**Words to use:** Stempeln, Baustellenbericht, Heizungskeller, Wartung Gasbrennwertkessel, Thermostatventile, Hausverwaltung, ZUGFeRD, XRechnung, DATEV-Export, GoBD, Steuerberater, ohne Netz, Funkloch.
**Words to avoid:** All-in-one-ERP, Plattform, ganzheitlich, nahtlos, revolutionär, digitalisieren (abstract), Gamechanger, Lösung (when a concrete noun works), any wording that sounds like tax advice (*Steuerberatung*).
**Glossary:**
| Term | Meaning |
|---|---|
| SHK | *Sanitär, Heizung, Klima* (beachhead trade) |
| Stempeln | Clocking in/out per job |
| Baustellenbericht | Site report with photos, notes, materials, customer signature |
| E-Rechnung | Structured electronic invoice (EN 16931), mandatory for domestic B2B from 2027 (>800k EUR turnover) and 2028 (all) |
| ZUGFeRD | Hybrid PDF/A-3 + embedded XML |
| XRechnung | Pure XML invoice format |
| GoBD | German rules for audit-proof digital bookkeeping and archiving |
| StBerG | Tax Advisory Act; Bautackt never gives tax advice |

## Brand Voice

| Attribute | Means | Doesn't mean | Example line |
|---|---|---|---|
| Concrete | Name the basement, the boiler, the exact step | Abstract SaaS benefit talk | "Heizungskeller, Neubau, Funkloch: Jeder Eintrag landet zuerst auf dem Handy." |
| Direct | Short sentences, plain German, state the fact | Hype, exclamation marks, sales pressure | "Jede E-Rechnung wird vor dem Versand geprüft. Eine fehlerhafte Datei verlässt die App nicht." |
| Honest about scope | Say clearly what we do and do not build | Pretending to be a full ERP | "Wir bauen keine All-in-one-ERP-Suite mit Lagerverwaltung, GAEB und 80 Menüpunkten." |
| Legally careful | Explain technical rules and point to the *Steuerberater* for tax decisions | Giving tax advice (StBerG violation) | "Prüfen Sie mit Ihrem Steuerberater, welche Umsatzgrenze für Ihren Betrieb gilt." |

### German Blog Rules

- **Register check (open decision):** The landing page (`/`) uses *du* ("Rechnung fertig, bevor du vom Hof fährst"), while the current draft blog posts in `site/content/blog/` use *Sie*. Confirm with David before publishing whether blog posts stay *Sie* or switch to *du* to match the landing page.
- **Language:** All user-facing copy and blog posts are in German. Code, comments, commits, and internal docs are in English.
- **StBerG guardrail:** Never give tax advice or tell a business which tax treatment applies to them. Cite primary sources (`§ 14 UStG`, BMF-Schreiben, GoBD) and direct tax questions to their *Steuerberater*.
- **Fact preservation:** When editing or tightening a German post, verify that no date (2025, 2027, 2028), euro threshold (800.000 Euro, 250 Euro Kleinbetragsrechnung), law citation, or technical format detail (PDF/A-3, EN 16931, ZUGFeRD, XRechnung) is altered or dropped.
- **German AI tells to cut:**
  - Staged openers: *"In der heutigen digitalen Welt..."*, *"Die Digitalisierung im Handwerk schreitet voran..."*
  - Contrast formulas: *"Es geht nicht nur um X, sondern auch um Y"*, *"Kein X, kein Y, sondern Z"*
  - Stock AI adjectives: *nahtlos*, *ganzheitlich*, *effizient* (without a number), *zukunftssicher*, *maßgeschneidert*, *innovativ*, *entscheidend*
  - Stiff nominalizations: *"die Gewährleistung der Einhaltung"* -> write a verb instead
  - Generic *"Fazit:"* summaries that only restate the post
  - One-line dramatic closers (*"Genau das macht den Unterschied."*) and first sentences that just repeat the heading above them
- **Blog frontmatter:** Posts live in `site/content/blog/<slug>.md` with `title`, `description`, `date`, optional `updated`, `category` (`Projekt`, `Rechtslage`, etc.), `draft`, and optional `sources` (`title`, `url`).

## Proof Points

- Interactive browser demo at `/demo/` showing the full 4-step flow (no signup required).
- Primary legal references cited in `Rechtslage` posts (`§ 14 UStG`, BMF-Schreiben 2024-10-15).
- No customer logos or testimonials yet (Phase 0 pre-sell). Never invent stats, quotes, or customer results.

## Goals

**Primary business goal:** Validate demand with German SHK businesses in Phase 0 before writing production app code.
**Key conversion action:** Start the clickable demo (`/demo/`) and confirm a free waitlist signup (`/bestaetigen/`).
**Current metrics:** Early Phase 0; waitlist threshold not yet fixed (see `docs/adr/0001-free-waitlist-after-demo.md`).

## Learnings

<!-- Log tested headlines, blog angles, and messaging learnings here as work ships. -->
