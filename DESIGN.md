---
name: Bautackt
description: Offline-first site app for small SHK businesses, presented like a professional tool brand.
colors:
  ink: "#16191c"
  ink-2: "#1f2327"
  ink-3: "#2a2f34"
  steel: "#3b4248"
  soft: "#4f5861"
  mute: "#a3abb3"
  line: "#d4d8dc"
  shop: "#eef0f2"
  white: "#ffffff"
  signal: "#d8141e"
  signal-dark: "#b00f18"
  ok: "#1c7a45"
typography:
  display:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2rem, 11vw, 4.5rem)"
    fontWeight: 800
    lineHeight: 1.02
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2.25rem, 4vw, 3rem)"
    fontWeight: 800
    lineHeight: 1.05
    letterSpacing: "-0.025em"
  title:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 800
    lineHeight: 1.2
    letterSpacing: "-0.01em"
  title-sm:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 700
    lineHeight: 1.3
  figure:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "3rem"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "-0.02em"
    fontFeature: "\"tnum\""
  body-lg:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.625
  body:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.625
  wordmark:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 800
    letterSpacing: "0.04em"
rounded:
  none: "0px"
  sm: "0.5rem"
  md: "0.75rem"
  device: "2.25rem"
spacing:
  gutter: "1.25rem"
  gutter-md: "2rem"
  block: "1.5rem"
  stack: "3.5rem"
  section: "5rem"
  section-md: "7rem"
  container: "80rem"
components:
  button-primary:
    backgroundColor: "{colors.signal}"
    textColor: "{colors.white}"
    typography: "{typography.body}"
    rounded: "{rounded.md}"
    padding: "0.625rem 1.25rem"
  button-primary-big:
    backgroundColor: "{colors.signal}"
    textColor: "{colors.white}"
    typography: "{typography.body-lg}"
    rounded: "{rounded.md}"
    padding: "1.125rem 2rem"
  button-primary-hover:
    backgroundColor: "{colors.signal-dark}"
    textColor: "{colors.white}"
  button-on-signal:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.white}"
    rounded: "{rounded.md}"
    padding: "1.125rem 2rem"
  button-outline:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "1rem"
  input-field:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.md}"
    padding: "0.625rem"
  header:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.mute}"
    height: "4rem"
  example-chip:
    backgroundColor: "{colors.shop}"
    textColor: "{colors.soft}"
    rounded: "{rounded.sm}"
    padding: "0.625rem 0.75rem"
  status-valid:
    backgroundColor: "{colors.ok}"
    textColor: "{colors.white}"
    padding: "0.75rem"
---

# Design System: Bautackt

## Overview

**Creative North Star: "The Tool Case"**

Bautackt dresses like the gear a Meister already trusts: a dark anthracite case, one red signal, and the facts printed on it like a spec plate. The register is Würth, Hilti, Festool. It sells reliability by looking reliable: heavy plain statements, solid rounded controls on square bands, information set as data rather than decoration. Nothing on the surface is playful, soft, or ornamental.

Pages alternate full-bleed bands between anthracite (ink, ink-2) and workshop light (shop grey, white). Each band carries one heavy headline, one sentence of sub, and one structured block: the flow cards, a ruled list, a table. Thick 4px rules mark the start of every sequence; 1px hairlines divide its rows. The only image is the product itself, a phone running the real flow: a still of the finished, validated invoice on the landing page, live and clickable on the demo page.

Red is a tool, not a mood. It marks the one primary action on a screen, the key emphasis in a headline, and deadline years. Green appears only as proof that something passed (a valid invoice, a confirmed signup).

**Key Characteristics:**
- Anthracite and workshop grey bands, full bleed, no gradients.
- One signal red for action and emphasis; green only for passed checks.
- Archivo at 800 for every headline, tight negative tracking.
- Medium-rounded controls and panels (0.75rem); bands, rules, and hairlines stay straight.
- 4px rules open sequences; 1px hairlines separate rows.
- Facts set as definition lists and tables, never as cards.

## Colors

A near-monochrome anthracite ladder with one hard red and one functional green.

### Primary
- **Signal Red** (signal): the primary action fill, headline emphasis words, deadline years, check icons, FAQ toggles, selection highlight, focus ring, caret. Also the one full-bleed closing band.
- **Pressed Red** (signal-dark): hover and active state of the primary action; error text on white.

### Tertiary
- **Passed Green** (ok): only for a result that has been verified. The validated-invoice banner, the "Geprüft und gültig" badge on the E-Rechnung flow card, the signup success panel, the Einstempeln button in the demo. Never decorative.

### Neutral
- **Anthracite** (ink): page text on light grounds, header, footer, hero band, the 4px sequence rules, the secondary button on red.
- **Case Grey** (ink-2): the reliability band, one step lighter than the hero so adjacent dark bands read as separate.
- **Panel Grey** (ink-3): a stepped dark panel inside a dark band; the demo phone stands directly on ink.
- **Steel** (steel): 1px hairlines and dividers on dark grounds; header bottom border.
- **Slate Text** (soft): secondary text on light grounds, "Bisher" column, example chips.
- **Muted Text** (mute): secondary text and nav links on dark grounds.
- **Hairline** (line): 1px dividers, input borders, and table rows on light grounds.
- **Workshop Grey** (shop): alternating light bands, example chips, invoice summary.
- **White** (white): default page ground, text on dark and red.

### Named Rules
**The One Signal Rule.** Red marks action or the single most important fact in a block. Red fills belong to the primary action (and the one closing band that leads to it); red text emphasis is limited to one phrase per headline.

**The Earned Green Rule.** Green means "checked and passed". If nothing was validated, it is not green.

## Typography

**Display Font:** Archivo (with ui-sans-serif, system-ui), self-hosted via next/font, weights 400 to 800.
**Body Font:** Archivo, same family.

**Character:** One grotesque in two voices: 800 with tight tracking for statements, 400 with relaxed leading for explanation. The contrast in weight does the work a second family would.

### Hierarchy
- **Display** (800, 2rem to 4.5rem, 1.02; the floor keeps every word on one line at 320px): the hero headline only. Two lines, one red phrase.
- **Headline** (800, 2.25rem to 3rem, 1.05): one per band. Short declarative sentences.
- **Title** (800, 1.5rem): titles in a sequence and on the flow cards, under a quiet slate "Schritt n" label in tabular figures.
- **Title Small** (700, 1.25rem): ruled list items and FAQ questions.
- **Figure** (800, 3rem, tabular figures): years and numbers that are the point of a row, in signal red. The demo timer uses the same voice at 4.5rem.
- **Body Large** (400, 1.125rem, 1.625): band sub copy, max width about 36rem to 42rem.
- **Body** (400, 1rem, 1.625): step text and list descriptions.
- **Wordmark** (800, 1.25rem, 0.04em, uppercase): "BAUTACKT" in header, footer, and the phone status bar.

### Named Rules
**The Heavy Statement Rule.** Every headline is Archivo 800 with negative tracking. No light or medium display weights.

**The Tabular Rule.** Numbers that carry meaning (steps, years, timers, euro amounts) use tabular figures.

## Layout

A centered container of 80rem with 1.25rem gutters on phones and 2rem from md up. Bands are full bleed; content sits in the container. Band padding is 5rem vertical on phones and 7rem from md up (the hero is tighter: 2rem to 5rem, so the demo phone sits in the first viewport).

Bands with a headline and a structured block use an asymmetric two-column grid on large screens, 0.8fr text to 1.2fr block, with a 3.5rem gap. The flow is a row of four step cards on large screens, a 2×2 grid on tablets, and a sideways snap-scroll strip on phones. Everything stacks to one column on phones, with the demo phone below the hero copy.

Anchored sections carry a 4rem scroll margin so the sticky header does not cover their headline.

## Elevation & Depth

The system is flat. Depth comes from tonal stepping between ink, ink-2, and ink-3, and from the alternation of dark and light bands. The only shadow belongs to the demo phone, where it lifts a physical object off the dark ground.

### Shadow Vocabulary
- **Device** (`box-shadow: 0 2px 4px rgb(0 0 0 / 0.3), 0 32px 60px -28px rgb(0 0 0 / 0.7)`): the demo phone frame only.

### Named Rules
**The Flat Case Rule.** Surfaces never float. To separate a panel, step it one shade on the anthracite ladder or draw a hairline.

## Shapes

Buttons, inputs, panels, in-app cards, and status banners use a 0.75rem radius (`rounded-ui`); chips, callouts, and photo tiles use 0.5rem (`rounded-ui-sm`). Full-bleed bands, the header and every rule or hairline stay square, because they are lines and grounds, not objects. No pill shapes. Borders are 1px hairlines for rows and fields, 2px for outlined buttons and highlighted cards, and 4px solid ink (or signal on dark) as the opening rule of a sequence, table, or FAQ. Icons are drawn line icons with square caps and 2.2 to 2.6 stroke width. Circles appear only as status dots.

The demo phone keeps the largest radius (2.25rem, 7px black bezel), because it depicts hardware.

### Named Rules
**The Ruled Sequence Rule.** A sequence starts with a 4px rule and divides its rows with 1px hairlines. No boxes around items.

## Components

### Buttons
Heavy and solid, like a switch on a machine.
- **Shape:** 0.75rem radius, never a pill.
- **Primary:** signal red fill, white text, weight 700, trailing arrow. Default padding 0.625rem by 1.25rem at 0.95rem; big size 1.125rem by 2rem at 1.125rem.
- **Hover / Focus:** fill shifts to signal-dark (color transition only). Focus is the global 3px signal outline with 3px offset.
- **On red ground:** the primary becomes an ink fill so it stays visible on the signal band.
- **Outline (in app):** 2px ink border, ink text, fills ink on hover.
- **Text link:** weight 600, underline on hover with 4px offset; emphasized inline links use a 2px red underline.

### Inputs / Fields
- **Style:** 1px hairline border, white fill, 0.75rem radius, 0.625rem padding, 1rem text. Labels sit above in 0.875rem bold; "(optional)" in regular slate.
- **Hover / Focus:** border darkens to slate on hover and to ink on focus. Caret and native controls use signal red.
- **Error:** 2px signal border panel (0.5rem radius) on white with signal-dark text.

### Navigation
- **Header:** sticky, 4rem tall, ink ground with a steel bottom hairline. Wordmark left; anchor links in muted text (0.95rem, 500) that turn white on hover, hidden below md; the primary button at the right end, dropped on the demo page and hidden on the landing page while the hero CTA is in view, so the first viewport has one red button.
- **Footer:** ink ground, white wordmark, muted links.

### Flow Cards
The four steps as flat cards on workshop grey (md radius, no shadow, no border), read left to right. Front of each card: slate "Schritt n" with a small arrow to the next step, an 800 title, the "Mit Bautackt" sentence in ink, then a hairline, a small "So steht es in der App" label, and one or two plain lines of real example data, written as short phrases rather than dot-separated tags. A "Und bisher?" toggle (red plus that turns into an x, same motion as the FAQ) reveals the old way in slate. The E-Rechnung card is the one dark card (ink ground, white title, muted secondary text, steel hairline) and carries a small green "Geprüft und gültig" badge with a check under its invoice number: the step where the product checks something is the step that gets colour, following the Earned Green Rule. Red stays limited to the toggle icons. Cards share subgrid rows so titles, hairlines, and toggles line up, and opening one card does not shift the others. Only honest contrasts, no invented time savings. This is the one place list items sit in cards, at the user's request.

### Ruled List and Table
On dark: steel hairlines above, between, and below; a red check icon leads each bold title. On light: a 4px ink rule on top, hairline rows, red figure column for years.

### FAQ
Native details elements under a 4px ink rule, hairline between rows, 1.25rem bold question, red plus icon that rotates 45 degrees open (200ms).

### Demo Phone
The signature component and the only image. A phone standing directly on the ink ground, live and clickable on the demo page, a non-interactive still in the landing hero showing the validated invoice (no send button, so the hero CTA stays the one red action): 7px black bezel, 2.25rem radius, device shadow, an ink status bar with the wordmark and a sync state dot. Inside, the app uses the same system at small scale: rounded buttons and cards, 2px outlines, a 4.5rem tabular timer, a green validation banner.

## Do's and Don'ts

### Do:
- **Do** open every sequence, table, and FAQ with a 4px ink rule (signal on dark) and divide rows with 1px hairlines.
- **Do** reserve red fills for the primary action and the single closing band; one red phrase per headline at most.
- **Do** set years, step numbers, timers, and amounts in tabular figures.
- **Do** alternate dark and light bands and step dark panels along ink, ink-2, ink-3.
- **Do** show the product itself as proof, with real SHK data (Wartung Gasbrennwertkessel, Thermostatventile).

### Don't:
- **Don't** round bands, rules, or hairlines, and don't use pill shapes or mix radii beyond sm, md, and device.
- **Don't** add drop shadows to panels, buttons, or cards; the device shadow is the only one.
- **Don't** use gradients, glass, blur, or pastel tints.
- **Don't** put list items in boxed cards; use rules and hairlines. The flow cards are the single exception.
- **Don't** use green for anything that was not checked and passed.
- **Don't** bring back the hand-drawn, marker-and-magnet look of the rejected first round; this world replaced it.
