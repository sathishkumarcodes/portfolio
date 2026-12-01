# Design system

**Visual source of truth: [DESIGN.md](DESIGN.md)** ("The Paperback Series", adopted 2026-11-30): flat printed colour
bands, one humanist sans (Cabin), two series on the homepage (Professional work blue, Independent builds orange), with green
reserved for decisions inside case studies. Tokens live in `app/globals.css` (`@theme`). This file keeps the rules that don't depend on the look.

The previous quiet editorial look (Instrument Serif on cream, one muted green accent) is retired. Series pages open
with their own band: /work and professional case studies in blue, /builds and build case studies in orange, the
decision library in green. About, Writing and Resume are plain white pages under the orange header. Not yet restyled:
the internals of some interactive demos (lineage diagrams, agent buttons).

## Navigation and numbering

- The nav is Work · Builds · Writing · About. Decisions are not a separate section: each case study ends with
  "Decisions on this project" (collapsible, with Chosen/Considered and the full write-up), and project entries show
  "N decisions" linking there. The /work/decisions library still exists for old links but isn't in the nav or on Home.
- The longest matching nav item is the active one.
- One order everywhere: each file's `order` field. "No. 3" is the same title on the homepage, the index page and in
  related lists. The homepage "Now reading" picks the decisions furthest along but keeps their library numbers.

## Plain words over the book conceit

The series idea lives in the colours and the numbering, not in the copy. Use plain labels: "Decisions", "7 decisions",
"Start here", "Coming soon", "Writing", "About me". Don't write "Series D", "titles", "Now reading", "Forthcoming",
"Also by the author" or "No." prefixes. Entries lead with a large number under a thin bar in the series colour; a small
book cover appears only when a build has a real screenshot. Orange is the homepage's colour: inner pages use a white
header with a 4px orange rule, and the footer is ink.

## Content and honesty in the design

- Series colour means something: green is a decision, blue is professional work, orange is something I built.
  Don't use a series colour decoratively.
- Professional work is shown only through labelled reconstructions with synthetic data (`ReconstructionLabel`,
  `<Figure reconstruction>`). Independent builds may use real screenshots with test data: drop one at
  `public/images/projects/<slug>.webp|png|jpg` and cards pick it up automatically.
- A series with nothing published shows as "Forthcoming" and is never a link to an empty page. Nav links and
  homepage sections appear only when their page has content.
- Each project still sets `accent` in frontmatter for its own case study (`--project-accent`). Pages that mix
  projects use the series colours instead.

## Type and labels

- No label above a section heading: the heading carries its own weight. Counts and categories go on the heading's
  baseline or after the text, in sentence case.
- `text-label` (12px) is the floor for any text, including badges and markers.
- Monospace is for code only.

## Motion

One authored moment: the three cover bands on the homepage rise into place once on load, staggered 70ms
(`.band-rise`, transform only, so they are never invisible). Everything else only explains state: arrow nudges on
hover, the active nav underline, colour transitions. No parallax. `prefers-reduced-motion` turns all of it off.

## Dark mode

Follows the device until the visitor uses the header toggle; the choice is stored (`localStorage.theme`) and set on
`html[data-theme]` before first paint. Bands keep their colours in both themes. Text on orange is always
`text-on-orange` (dark). A project accent used as text goes through `--project-accent-text`, which is lifted toward
white in dark mode. Never hard-code a light colour (`#fff`, `bg-white`); use the tokens. Axe runs in dark mode too.

## Page openings and margins

- Series pages open on their series band; About, Writing and Resume open on an ink band (`MatterPageHeader`).
- On wide screens, `Callout` and `Planned` float into the right margin of case studies as margin notes.
- No rounded corners anywhere except round dots.

## Accessibility

WCAG 2.1 AA. Check contrast for every text and band pairing (DESIGN.md lists the approved ones: ink on orange,
white on blue and green, `accent` #a8430b for small orange text on white). Visible focus ring (ink with a white
halo, so it shows on every band). Skip link. One `h1` per page. Radix primitives for tabs, toggles, accordions and
dialogs. Every chart and diagram has a text alternative. Horizontally scrolling regions are focusable and labelled.
External links announce that they open a new tab (`ExternalLink`). Tested with axe in `tests/e2e`.
