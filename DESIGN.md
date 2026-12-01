---
name: Sathish Kumar
description: A publisher's series on AI product judgement, set in flat printed bands and one humanist sans.
colors:
  series-orange: "#e2611c"
  series-blue: "#1d3f73"
  series-green: "#2f6b3f"
  accent: "#a8430b"
  accent-soft: "#fbe3d4"
  ink: "#1a1a1a"
  ink-2: "#3d3d3d"
  ink-3: "#6b6b6b"
  paper: "#ffffff"
  surface: "#f5f3ef"
  line: "#e4e1dc"
  line-strong: "#c9c5bd"
  gap: "#7a4f00"
  gap-soft: "#fbf3e0"
typography:
  hero:
    fontFamily: "Cabin, Gill Sans, Gill Sans MT, Seravek, ui-sans-serif, sans-serif"
    fontSize: "4.5rem"
    fontWeight: 500
    lineHeight: 1.04
  hero-sm:
    fontFamily: "Cabin, Gill Sans, Gill Sans MT, Seravek, ui-sans-serif, sans-serif"
    fontSize: "2.75rem"
    fontWeight: 500
    lineHeight: 1.06
  headline:
    fontFamily: "Cabin, Gill Sans, Gill Sans MT, Seravek, ui-sans-serif, sans-serif"
    fontSize: "3rem"
    fontWeight: 600
    lineHeight: 1.05
  headline-sm:
    fontFamily: "Cabin, Gill Sans, Gill Sans MT, Seravek, ui-sans-serif, sans-serif"
    fontSize: "2.25rem"
    fontWeight: 600
    lineHeight: 1.05
  title:
    fontFamily: "Cabin, Gill Sans, Gill Sans MT, Seravek, ui-sans-serif, sans-serif"
    fontSize: "1.625rem"
    fontWeight: 600
    lineHeight: 1.375
  title-sm:
    fontFamily: "Cabin, Gill Sans, Gill Sans MT, Seravek, ui-sans-serif, sans-serif"
    fontSize: "1.375rem"
    fontWeight: 600
    lineHeight: 1.375
  body:
    fontFamily: "Cabin, Gill Sans, Gill Sans MT, Seravek, ui-sans-serif, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
  meta:
    fontFamily: "Cabin, Gill Sans, Gill Sans MT, Seravek, ui-sans-serif, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 600
    lineHeight: 1.45
  label:
    fontFamily: "Cabin, Gill Sans, Gill Sans MT, Seravek, ui-sans-serif, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: "0.16em"
  code:
    fontFamily: "Geist Mono, ui-monospace, SF Mono, Menlo, monospace"
    fontSize: "0.86em"
    fontWeight: 400
rounded:
  none: "0px"
spacing:
  gutter: "20px"
  gutter-md: "40px"
  entry: "24px"
  band: "32px"
  band-md: "40px"
  section: "64px"
  section-md: "96px"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    typography: "{typography.meta}"
    rounded: "{rounded.none}"
    padding: "10px 20px"
  button-primary-hover:
    backgroundColor: "{colors.series-orange}"
    textColor: "{colors.ink}"
  button-secondary:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.meta}"
    rounded: "{rounded.none}"
    padding: "8px 20px"
  button-secondary-hover:
    backgroundColor: "{colors.series-orange}"
    textColor: "{colors.ink}"
  contact-link:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.meta}"
    rounded: "{rounded.none}"
    padding: "8px 16px"
  contact-link-hover:
    backgroundColor: "{colors.series-orange}"
  series-band-decisions:
    backgroundColor: "{colors.series-green}"
    textColor: "{colors.paper}"
    rounded: "{rounded.none}"
    padding: "20px 32px"
  series-band-professional:
    backgroundColor: "{colors.series-blue}"
    textColor: "{colors.paper}"
    rounded: "{rounded.none}"
    padding: "20px 32px"
  series-band-builds:
    backgroundColor: "{colors.series-orange}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "20px 32px"
  tag:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink-2}"
    rounded: "{rounded.none}"
    padding: "2px 10px"
  filter-chip:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink-2}"
    rounded: "{rounded.none}"
    padding: "6px 14px"
  filter-chip-on:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
---

# Design System: Sathish Kumar

## Overview

**Creative North Star: "The Paperback Series"**

The portfolio is set like a publisher's paperback list. Decisions, professional work and independent builds are three colour-coded series of titles, each with its own band colour, and every entry is a numbered title in that series ("No. 3"). The page is built from flat printed bands stacked edge to edge: an orange band, a white band, then the series bands. There is no card grid, no photo hero, no floating surface. Structure comes from colour blocks and rules, the way a book jacket gets it from ink on board.

One humanist sans (Cabin, in the Johnston and Gill tradition) carries everything, set large and plain. Hierarchy is made with size and weight, never with a second display face, uppercase kickers or monospace labels. The white band is the reading ground; colour is reserved for structure (bands, rules, mini covers) and for a few deliberate words.

The system is flat, square and printed. Nothing is lifted, nothing is rounded, nothing fades. When something is interactive it changes ink: a band's arrow moves, an underline darkens, an ink button turns orange.

**Key Characteristics:**
- Three series colours (orange, blue, green) on a white band, with ink as the only text colour on light ground.
- Full-bleed colour bands as section openers; each series' colour also runs through its entry rules and mini covers.
- One sans family at every size; numbering ("No. 1", "Series D") in place of labels.
- Square corners, no shadows, no gradients.
- Ink focus ring with a white halo, visible on every band colour.

Scope note: this system was built on the home page and the shared chrome (header, footer, tokens, type). Case studies, /work, /builds, /about, /writing and /resume inherit the tokens and font but were not redesigned in this build; their layouts still carry the earlier editorial world's structure.

## Colors

A printed three-colour series on white, with ink doing all the reading work.

### Primary
- **Series Orange** (series-orange): the series colour of the whole publication. It fills the sticky header, the cover's top band, the footer, the Independent builds band and its header, and it is the hover fill for ink and outlined buttons. Text on it is always ink (4.9:1). As text on white it is allowed only at display sizes (the one orange word in the hero, 3.5:1, large text only).

### Secondary
- **Professional Blue** (series-blue): the Professional work series. Band, series header, entry rules and mini-cover bands. Text on it is white (10.4:1).

### Tertiary
- **Decisions Green** (series-green): the Decisions series. Band, series header, entry rules, the options rail beside a decision, and the "Chosen" marker (6.4:1 on white, so it may be used as small text).

### Accent ink
- **Burnt Orange Ink** (accent): small orange text and hovers on white, where Series Orange would fail contrast (6:1). Used for the "Now reading" heading, accordion hover and as the default for tab and blockquote accents.
- **Orange Wash** (accent-soft): text selection highlight and soft highlight fills in interactive explainers.

### Neutral
- **Ink** (ink): all text on white and on orange; primary button fill; heavy 3px section rules.
- **Ink 2** (ink-2): body copy under headlines, one-liners, supporting paragraphs.
- **Ink 3** (ink-3): numbers ("No. 2"), metadata, rejected options in a decision (5.3:1 on white).
- **Paper** (paper): the white band and page ground; text on blue and green.
- **Board** (surface): warm off-white panels inside case studies and interactive explainers.
- **Rule** (line) and **Strong Rule** (line-strong): hairlines, tag and chip borders, underline colour at rest.
- **Gap Amber** (gap, gap-soft): preview-only placeholder markers for unconfirmed content. Never rendered in production.

### Named Rules
**The Series Pairing Rule.** Orange carries ink text; blue and green carry white text. No other text colour ever sits on a series colour.

**The Small Orange Rule.** Orange text below display size on white uses Burnt Orange Ink (accent), never Series Orange.

**The Colour Runs Through Rule.** A series colour is not only a header. It continues into that series' entry rules (1px top borders), mini covers and side rails, so a reader can tell which series they are in from any entry.

**The Forthcoming Rule.** A series with no published titles renders as a tint of its own colour (12% for blue and green, 15% for orange) under a 6px full-strength top rule, with ink text, labelled "Forthcoming", and is not a link.

## Typography

**Display Font:** Cabin (with Gill Sans, Gill Sans MT, Seravek, ui-sans-serif)
**Body Font:** Cabin (same stack)
**Label/Mono Font:** Geist Mono, for code only

**Character:** a warm humanist sans used at every size, set large and plain like a paperback jacket. Weight does the work: medium for the hero, semibold for headings, titles and numbers, regular for reading.

### Hierarchy
- **Hero** (hero, hero-sm below md): the one h1 on the home page, ink on white, one word may take Series Orange.
- **Headline** (headline, headline-sm below md): series headers and closing section headings ("Also by the author", the back-cover heading).
- **Title** (title, title-sm below md): entry titles in the catalogue, ink, underlined on hover.
- **Body** (body): reading text; long-form copy holds to the 42rem reading measure (about 70 characters).
- **Meta** (meta): the workhorse small size (15px). Series lines ("Series D · 4 titles"), "No. n" numbers, entry metadata, nav links, buttons and links.
- **Label** (label): 12px uppercase, tracked 0.16em. Used once, for the series line under the name on the cover. 12px is the floor for any label, badge or chart text.
- **Cover name**: the name on the cover band, semibold, 36px rising to 52px, tracked tight, leading 1.

### Named Rules
**The One Voice Rule.** Cabin sets everything visible. A second display face, a serif, or mono used as a decorative label breaks the series.

**The Number, Not Label Rule.** Order and membership are shown with series numbering ("No. 3", "Series B") in the same sans, not with uppercase kickers or mono tags above headings.

## Layout

A full-bleed band structure over a 1280px site container (20px side gutter, 40px from md). Bands run edge to edge; their content aligns to the container. The cover stacks three parts: the orange top band (continuing the sticky orange header), the white band (separated by 6px white borders top and bottom) holding the headline on 8 of 12 columns with the "Now reading" colophon on the other 4 at lg, and a three-column row of series bands (stacked below sm). On phones the colophon moves below the series bands so the bands make the first screen.

Below the cover, each series opens with a full-bleed header band (32px vertical padding, 40px from md) and continues as a numbered list of entries in the container. Entries are separated by 1px rules in the series colour, with 24-28px vertical padding. Project entries use a fixed cover column (72px, 96px from sm), text, and an arrow column at md. Decision entries use a number column (44px, 56px at md), text, and an options rail up to 22rem. Series are spaced 64px apart (96px from md). Closing sections open on a 3px ink rule. Breakpoints are Tailwind defaults (sm 640, md 768, lg 1024).

## Elevation & Depth

The system is flat. There are no shadows and no gradients in the theme. Depth is conveyed only by colour bands stacked edge to edge and by rules: a 6px white border separating the cover bands, 3px ink rules opening closing sections, 1px series-colour rules between entries. The sticky header sits above content by z-order alone, with no shadow.

### Named Rules
**The Printed Flat Rule.** If it would need a shadow to read as separate, give it a band or a rule instead.

## Shapes

Square everywhere. Buttons, contact links, tags, filter chips, series bands and mini covers have no rounding. The one recurring silhouette is the mini cover: a 2:3 paperback with a 22% series-colour top band, a white panel carrying the typeset title (or a real screenshot for an independent build), and a 14% bottom band, outlined in a 1px series-colour border. The only round shape is the 6px stage dot. The focus ring takes a 2px radius.

## Components

### Buttons
Ink-printed and blunt.
- **Shape:** square corners (rounded.none).
- **Primary:** ink fill, white text, semibold meta size, 10px 20px. Hover turns the fill Series Orange with ink text.
- **Secondary:** 2px ink outline, ink text, 8px 20px. Hover fills Series Orange.
- **Text:** semibold ink text with a 2px Series Orange underline offset 6px; hover turns the underline ink.
- **Icon:** every button ends with a 16px arrow (ArrowRight internal, ArrowUpRight external, with a visually hidden "opens in a new tab"). The arrow nudges 2px right on hover.
- **Focus:** the global ring (2px ink outline, 2px offset, white 2px halo).

### Contact links
The same form as the secondary button: 2px ink outline, square, semibold meta text, 8px 16px, Series Orange fill on hover, an up-right arrow for external links. Footer links are plain underlines at 40% ink, turning full ink on hover.

### Series band (signature)
A full-width colour block linking to a series. Series name in semibold (22px, 28px from sm, 32px from md), a 22px arrow at the right edge that moves 4px on hover, and a meta line "Series D · 4 titles · blurb" (blurb hidden below sm). Text follows the Series Pairing Rule. Empty series follow the Forthcoming Rule.

### Series header (signature)
A full-bleed band in the series colour opening each part of the catalogue: headline-size series name with the count on its baseline, a short intro, and an underlined link at 50% of the current colour, full on hover.

### Catalogue entry (signature)
A numbered title. Projects: mini cover with "No. n" hung beneath in ink-3, title, one-liner in ink-2, then codename and stage in ink-3; the whole row is the link, the title underlines and the arrow moves on hover. Decisions: number column, title, question, category, and when options are written up, a 2px green rail listing every option, the chosen one marked "Chosen" in green and set in ink semibold, the rest marked "Considered" in ink-3.

### Now reading colophon
A 3px Series Orange left rule, a 15px semibold heading in Burnt Orange Ink, and three numbered decision titles linking into the library.

### Chips and tags
- **Tag:** 1px strong-rule border, ink-2 text at 13px, square.
- **Filter chip (Radix toggle group):** 1px strong-rule border, ink-2 text; hover goes to ink border and text; the on state is an ink fill with white text. Square.

### Navigation
The header is a sticky 64px Series Orange band with ink text. Links are 15px regular; the active link is semibold with a 1px ink underline bar; others underline on hover. The wordmark is hidden on the home page because the cover carries the name. Below md, a 44px menu button opens a stacked list on the same orange, separated by a 20% ink hairline; Escape closes it. A skip link to #main is the first focusable element.

### Footer
The back cover: a Series Orange band with ink text, the name at 28px semibold, a one-line description, and an "Elsewhere" list of underlined links; a 20% ink hairline above the copyright row.

## Do's and Don'ts

### Do:
- **Do** pair text with series colours by the Series Pairing Rule: ink on orange, white on blue and green.
- **Do** use Burnt Orange Ink (accent) for any orange text below display size on white.
- **Do** run each series' colour through its entry rules, mini covers and rails, not only its header.
- **Do** show an empty series as its own colour's tint under a 6px full-strength top rule, labelled "Forthcoming", not linked.
- **Do** number titles ("No. 1", "Series D") in the same sans instead of adding labels.
- **Do** keep every button, link-box, tag and chip square, and use a band or rule where depth is wanted.
- **Do** rely on the global focus ring (2px ink outline, 2px offset, white halo) so focus reads on white, orange, blue and green alike.
- **Do** keep labels, badges and chart text at 12px or larger, with one h1 per page and a skip link.
- **Do** label every visual of confidential professional work as a reconstruction with synthetic data.
- **Do** build interactive primitives (tabs, toggles, accordions, dialogs) on Radix.

### Don't:
- **Don't** add shadows, gradients or rounded cards.
- **Don't** put white text on orange or ink text on blue or green.
- **Don't** set Series Orange as small text on white.
- **Don't** introduce a second display face or use mono for anything but code.
- **Don't** place a label, kicker or eyebrow above a section heading.
