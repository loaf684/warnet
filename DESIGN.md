---
name: Warnet 100T
description: Kartu langganan warnet yang tercetak — kertas pulp, tinta ultramarin, satu cap karet.
colors:
  biru-cetak: "#1d3fbf"
  biru-cetak-tua: "#16308f"
  kertas-pulp: "#efe4cf"
  kertas-tinggi: "#f7f0e1"
  kertas-rendah: "#e2d4b6"
  tinta: "#171410"
  tinta-70: "#4a4136"
  garis-kertas: "#c6b592"
  cap-karet: "#c8402c"
  cap-tinta: "#9c2b18"
  lubang: "#101a33"
  malam-kertas: "#14110d"
  malam-tinta: "#f0e6d2"
typography:
  display:
    fontFamily: "Archivo, Segoe UI, system-ui, sans-serif"
    fontSize: "clamp(2.6rem, 7.4vw, 6rem)"
    fontWeight: 900
    lineHeight: 0.86
    letterSpacing: "-0.045em"
  headline:
    fontFamily: "Archivo, Segoe UI, system-ui, sans-serif"
    fontSize: "clamp(1.7rem, 3.2vw, 2.5rem)"
    fontWeight: 800
    lineHeight: 1.04
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Archivo, Segoe UI, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.62
    letterSpacing: "0em"
  label:
    fontFamily: "Martian Mono, Cascadia Mono, Consolas, monospace"
    fontSize: "0.72rem"
    fontWeight: 500
    lineHeight: 1.5
    letterSpacing: "0.16em"
rounded:
  die-cut: "16px"
  kontrol: "3px"
  cap: "2px"
spacing:
  xs: "0.35rem"
  sm: "0.7rem"
  md: "1.1rem"
  lg: "1.8rem"
  xl: "2.6rem"
components:
  button-default:
    backgroundColor: "{colors.kertas-tinggi}"
    textColor: "{colors.tinta}"
    rounded: "{rounded.kontrol}"
    padding: "0.78rem 1.15rem"
  button-default-hover:
    backgroundColor: "{colors.tinta}"
    textColor: "{colors.kertas}"
    rounded: "{rounded.kontrol}"
    padding: "0.78rem 1.15rem"
  button-isi:
    backgroundColor: "{colors.biru-cetak}"
    textColor: "{colors.kertas-tinggi}"
    rounded: "{rounded.kontrol}"
    padding: "0.78rem 1.15rem"
  nav-field:
    backgroundColor: "{colors.kertas-tinggi}"
    textColor: "{colors.tinta}"
    rounded: "{rounded.cap}"
    padding: "0.42rem 0.62rem"
  nav-field-active:
    backgroundColor: "{colors.tinta}"
    textColor: "{colors.kertas}"
    rounded: "{rounded.cap}"
    padding: "0.42rem 0.62rem"
  field:
    backgroundColor: transparent
    textColor: "{colors.tinta}"
    rounded: "0"
    padding: "0.55rem 0.1rem"
---

# Design System: Warnet 100T

## Overview

**Creative North Star: "The Laminated Counter"**

The site is a single physical object on a warnet counter: a laminated membership card, printed in one ultramarine ink on pulp stock, carrying a rate block, a punch grid for hours used, a signature strip, and one rubber stamp. Pages are the card's sides and the papers that travel with it — the back-side tariff sheet, the punched availability board, the printed enrollment form that produces a card of your own. Nothing floats: a figure sits on a ruled line, a section is separated by a hairline, and one stamp marks the printed surface.

The palette is deliberately two inks plus paper: ultramarine prints the large fields, black prints text, vermilion belongs to the rubber stamp only. The room photographs are the single photographic material and they are treated as prints tucked onto the card, never as background washes. Type is a wide grotesque for the card's voice and a tabular mono for anything countable — serial numbers, hours, prices, status clocks.

**Key Characteristics:**
- Paper stock as the page ground, with a faint paper-fibre speckle.
- Ultramarine printed fields carry the offer; cream paper carries the reading.
- Punch holes are both ornament and state: one hole = one PC or one hour.
- Prices and status figures are tabular, dotted-leader aligned, and marked as examples.
- One authored motion: the card settles onto the counter and the stamp lands.

## Colors

Two printing inks and a rubber stamp on warm pulp stock; the night state is a lighting condition of the same object, not a second brand.

### Primary
- **Ultramarine Card Ink** (#1d3fbf): the printed field of the hero card and the tariff back-side; also every primary action fill. It is the largest colour area on the page and the one that identifies the world.
- **Ultramarine Shade** (#16308f): pressed state and hover of primary fills (night: #3355d8 / #1f3aa8).

### Secondary
- **Rubber Stamp Vermilion** (#c8402c): the shop stamp that lands on the rate block (`24 JAM`) and on the printed member card (`MEMBER`), plus the "simulasi" line on the availability board. Never used for body text, never as a button fill.
- **Vermilion Ink** (#9c2b18): the same colour deepened for small stamp text and form errors so it clears 4.5:1 on paper.

### Neutral
- **Pulp Stock** (#efe4cf): the page ground and the card's knocked-out type.
- **Raised Stock** (#f7f0e1): paper panels, photo mats, button faces, the card's inner rate block.
- **Shadowed Stock** (#e2d4b6): pressed inset areas and the scrollbar track.
- **Press Black** (#171410): body text, hairlines, the filled navigation field, the date stamp in the footer.
- **Soft Black** (#4a4136): secondary text, field underlines, dotted leaders.
- **Rule Tan** (#c6b592): 1px dividers, table rules, the ledger grid.
- **Hole Void** (#101a33): the punched hole, a printed void rather than a shadow.
- **Night Ground** (#14110d) and **Night Ink** (#f0e6d2): the lamp-off state, swapped through `[data-cahaya="malam"]`.

### Named Rules
**The Two Inks Rule.** Ultramarine and vermilion never share a text block. Ultramarine prints fields and actions; vermilion only stamps, warns, and marks examples.

**The Lamp Rule.** Dark mode is a lighting condition of the same card, not a second palette. Hues stay, paper becomes the table, and the card keeps its ink.

## Typography

**Display Font:** Archivo (with Segoe UI, system-ui fallback), self-hosted woff2
**Body Font:** Archivo (same family, 400–600)
**Label/Mono Font:** Martian Mono (with Cascadia Mono, Consolas fallback)

**Character:** A wide, industrial grotesque that behaves like letterpress on card stock, paired with a mechanical mono for serials, prices, clocks, and field labels. The mono is a measurement voice, never decoration.

### Hierarchy
- **Display** (900, clamp 2.6–6rem, line-height .86, tracking −0.045em): the card's name only — "Warnet 100T". Never a section heading.
- **Headline** (800, clamp 1.7–2.5rem, line-height 1.04, tracking −0.02em): section titles, page titles; sentence case, always left aligned.
- **Title** (700, 1.06rem): card headers, facility names, tariff package names.
- **Body** (400, 17px, line-height 1.62, measure ≤65ch): copy and descriptions; secondary text at #4a4136.
- **Label** (500, 0.72rem, tracking .16em, uppercase): card fields, nav fields, table headers, counters, timestamps.

### Named Rules
**The Tabular Rule.** Every figure in the interface — price, hour, PC count, serial, clock — is set in Martian Mono with tabular figures and right-aligned against its dotted leader.

**The One Voice Rule.** Display weight belongs to the card name. Section headings stay at headline weight so the card keeps its hierarchy.

## Layout

A 1180px container on a paper ground carrying a low-opacity fibre speckle. The hero is one object: a 1.28fr / 0.72fr card grid where type and rate block occupy the left column and the punch strip stands in the right column behind a single hairline. Desktop keeps the card slightly rotated (−0.6°) with a wide soft shadow and a 30px die-cut notch at the top-right corner; at ≤860px the card turns square, stacks to title → serial → class line → rate block → signature strip → punch strip, so the primary action appears before the punch decoration. Sections alternate between paper ground and a full-width ultramarine panel (`#tarif`), separated by 1.5px black rules and generous vertical rhythm (clamp 2.2–3.6rem). Mobile collapses the tariff table to name/price with class and action beneath, and the punch boards to 10 columns. The enrollment page is a two-column form sheet with a sticky side note.

## Elevation & Depth

Hybrid and physical: only objects that sit on the counter cast shadows — the hero card, the printed member card, the tariff panel, and the photo prints. The clipped cards keep their shadow on an unclipped carrier (`drop-shadow` on the outer element, `clip-path` on the inner printed layer), so the shadow follows the die-cut silhouette instead of being cut away with it. Text, tables, forms, and nav are flat and separated by hairlines. There is no glass, no blur decoration, and no gradient chrome; the card is one flat ultramarine field, with lamination carried by its edge and shadow rather than a gloss overlay.

### Shadow Vocabulary
- **Object on counter** (`0 34px 60px -38px rgba(23,20,16,.75), 0 2px 0 rgba(23,20,16,.08)`): the hero card and the tariff back-side.
- **Printed card** (`0 34px 60px -38px rgba(23,20,16,.75)`): the member card produced by the form.
- **Photo print** (`0 12px 24px -20px rgba(23,20,16,.8)`): gallery prints only.

### Named Rules
**The Flat Paper Rule.** If it is printed rather than placed, it casts no shadow. Shadows belong to objects, never to panels of text.

## Shapes

Die-cut cards use 16px corners with a 30px clipped notch at the top-right; controls, tabs, and inputs use 3px so they read as printed rectangles rather than pills; the rubber stamp uses a 2px double border and rotates −6°. Circles exist only as punch holes and the drawn play triangle. Field inputs are underlines, not boxes. Every border is 1px to 1.5px of real ink; there are no one-sided decorative stripes.

## Components

### Buttons
- **Shape:** printed rectangle, 3px radius, 1.5px ink border.
- **Default:** raised stock face with press black text; hover inverts to filled press black.
- **Primary (`.tombol--isi`):** ultramarine fill with cream text; hover to ultramarine shade.
- **On-card:** cream face with ultramarine text so the action reads as printed on the card, not floating above it.
- **Focus:** 2px ultramarine outline offset 2px; no shadow rings.

### Chips / Tabs
- **Style:** 3px rectangle, 1px rule-tan border, mono uppercase label.
- **State:** pressed tabs fill with press black and knock the label out in cream; unselected stays transparent with soft black text.

### Cards / Containers
- **Card:** 16px die-cut corners, ultramarine face, inset 1px cream hairline; the only shadowed surface in the hero.
- **Tariff panel:** the card's back side, full-width ultramarine with 16px corners; rows are separated by cream hairlines at 28% opacity.
- **Form sheet:** 1.5px black border, 3px radius, raised stock, no shadow.
- **Member card:** cream stock with an ultramarine header band that bleeds to the die-cut edge, a punch grid, and the stamp.

### Inputs / Fields
- **Style:** transparent field with a 1.5px soft-black underline and a mono label above.
- **Focus:** underline turns ultramarine with a 2px offset rule.
- **Error:** underline turns vermilion ink and the message is set in mono at 0.7rem.

### Navigation
Mono field labels in 1px rule-tan boxes; the active page is a filled black field with cream text. On mobile the fields collapse into a printed sheet below the header, and the header keeps a compact "Pesan" action.

### Punch Grid (signature)
A 6×4 registry on the hero (same on mobile) and a 10-column board on the facilities page. Intact holes are the card's own ultramarine under a 1px cream registry ring; punched holes are a near-black void with a lit lower rim and a soft outer shadow, so they read as holes through the stock. On cream surfaces the logic inverts: intact holes are raised stock circles, punched holes the void. Used holes encode state directly: 30 PCs on the facilities page, 24 hours on the card.

## Do's and Don'ts

### Do:
- **Do** put every countable figure in Martian Mono, tabular, aligned to a dotted leader.
- **Do** keep the stamp as a printed mark with a real job — `24 JAM` on the rate block, `MEMBER` on the card — never as a data caveat or decorative flourish.
- **Do** keep every placeholder figure in one source (`style.css` / `index.html` rate rows) so it can be replaced before launch.
- **Do** let ultramarine own whole fields and let cream carry reading; keep vermilion for stamps and warnings.
- **Do** use punch holes for state and count, with a text summary beside them for screen readers.
- **Do** keep one authored motion moment (card settles, stamp lands) and respect `prefers-reduced-motion`.

### Don't:
- **Don't** add gradient buttons, glowing edges, glass panels, or rounded icon tiles; they belong to the category default this world replaces.
- **Don't** use emoji or unicode glyphs as icons; icons are drawn SVG at one stroke weight.
- **Don't** place a kicker or tracked label above a heading.
- **Don't** nest a card inside a printable panel; printed areas are flat blocks with square corners and hairlines.
- **Don't** set body copy in Martian Mono, or display weight on section headings.
- **Don't** present the availability board as live kasir data; it is labelled as a simulation.