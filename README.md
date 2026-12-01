# Sathish Balaji Kumar — portfolio

My portfolio. I'm a technical product manager for AI-enabled healthcare products and a former software
engineer, and I still build software myself. The site shows both sides: the products I've worked on at work,
the software I build on my own, and the decisions behind each.

**Status:** in progress, not deployed yet. Most content is still a draft waiting on my review (see
[Publishing](#publishing)). A production build shows only published pages, so today it renders the home page,
About, and "Coming soon" placeholders.

## What's on the site

| Page | What it holds |
|---|---|
| **Home** | Who I am in one line, a "Start here" pointer to flagship projects, and two colour-coded catalogues: professional work (blue) and independent builds (orange). |
| **Work** | Case studies of products at my employer. Healthcare work is confidential, so every visual is an original reconstruction with synthetic data. |
| **Builds** | Software I've built on my own: JobJury, Investigator Brochure Builder, Brand Kit Plugin, RepoExplainer, Moona Finance, OneGoodThing, Claude Skills, Scheduled Claude Tasks, Simple AI Agents. |
| **Case study pages** | The story, interactive demos on synthetic data, and **Decisions on this project**: each tradeoff with the options I considered, the one I chose, and how it turned out. |
| **Writing** | Posts pulled from my Substack feed. |
| **About** | Career timeline (engineering, then product), how I work, how to reach me. |

## How I built it

I built this with an AI coding assistant (Claude Code) as a pair, under strict rules written down in
[`CLAUDE.md`](CLAUDE.md). The most important one: **never invent facts about my work.** Anything that isn't
known stays a visible gap with a specific question for me, and a page with an open gap can't be published.
Claims are checked against their source first: my resume, my code repositories, or what I've said directly.
Some examples of what that caught:

- A README said a template had 21 layouts; the file has 22, so the site says "more than 20".
- One of my "AI agents" turned out to have no model in it, so the site calls it automation.
- A headline nobody could source ("I like solving problems that don't have obvious answers") was replaced with
  one built from resume facts.

The design went through several rounds of review:

1. **Audit.** A technical pass for accessibility, contrast, link behaviour and production edge cases, plus a
   [UI/UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) checklist review.
2. **Critique.** An [Impeccable](https://github.com/pbakaus/impeccable) critique of the home page. Two
   independent reviewers (one design review, one automated detector) scored it 21/32. The verdict: well
   crafted, but generic, too long, and nearly empty in production.
3. **Redesign.** I chose a bolder, warmer direction. Impeccable's process records the product facts first
   ([`PRODUCT.md`](PRODUCT.md)), then deals candidate visual worlds to stop everything converging on the usual
   look. I picked "The Paperback Series" from a decision page.
4. **Finish review.** A separate reviewer audited the build against the agreed direction and sent back fixes
   twice before passing it.
5. **Pulling it back.** A later self-critique found the book metaphor laid on too thick ("Series D · 7 titles",
   "Now reading"), so the copy went back to plain words and the metaphor now lives only in colour and numbering.

## Tech stack, and why

| Choice | Why |
|---|---|
| **Next.js 15 (App Router), React 19, TypeScript** | Pages render on the server, so a draft's text never reaches a production page, bundle or sitemap. Static generation keeps it fast and cheap to host. |
| **MDX content in the repo** (`next-mdx-remote`, `gray-matter`) | Case studies are files I can review and version. Adding a project is adding one file; nothing else changes. |
| **zod** | Every file's frontmatter is validated at build time, so a typo can't silently break a page. |
| **Tailwind CSS v4** | Design tokens live in one `@theme` block (`app/globals.css`), and light and dark themes swap the same variables. |
| **Radix primitives** | Accessible tabs, toggles, accordions and dialogs without writing keyboard handling by hand. |
| **Cabin** (one typeface) | A humanist sans in the Johnston/Gill tradition that fits the design; Geist Mono only for code. |
| **Playwright + axe, Vitest** | End-to-end and accessibility tests at desktop and mobile widths, in light and dark mode; unit tests for the content rules. |
| **No database, no auth, no paid APIs** | Nothing to run or secure. Interactive demos use local synthetic data; Substack is read over RSS. |
| **Vercel** (planned) | The natural host for Next.js. Not deployed yet. |

## Design principles

From [`PRODUCT.md`](PRODUCT.md), [`DESIGN.md`](DESIGN.md) and [`DESIGN_SYSTEM.md`](DESIGN_SYSTEM.md):

- **Judgement over output.** Lead with why something was decided, not a list of deliverables.
- **Show, don't claim.** Every assertion links to evidence on the site, or it isn't made.
- **Honest about maturity.** Each project carries its real stage (in production, working prototype, proof of
  concept), and reconstructions are labelled. These labels are part of the design, not fine print.
- **Confident without selling.** No hype, no big claims, no influencer energy.
- **Colour means something.** Blue is professional work, orange is something I built, green is a decision.
  Never decorative.
- **Flat and printed.** Solid colour bands, no gradients, glass, shadows or rounded cards.
- **Plain words.** Short sentences, first person, no corporate filler.
- **One authored motion.** The home page's two cover bands rise into place once; everything else moves only to
  show state, and reduced-motion turns it all off.
- **Accessible by default.** WCAG 2.1 AA. Axe checks the key pages in both themes on every test run, and each
  colour pairing was contrast-checked when the palette was chosen. Visible focus, a skip link, one `h1` per page.

## Run it

```bash
npm install
cp .env.example .env.local     # optional; see the file for each setting
npm run dev                    # http://localhost:3000, drafts visible with amber gap markers
```

| Command | What it does |
|---|---|
| `npm run dev` | Development server. Shows **all** content, including drafts and gaps. |
| `npm run build` / `start` | Production build. Shows **published** content only. Fails if a published page has a gap. |
| `npm run build:preview` / `start:preview` | Production-like build **with drafts**, in `.next-preview/`, served on :3100. Local review only; never deploy. |
| `npm test` | Unit tests: RSS parsing, content validity, draft exclusion, publishing rules. |
| `npm run test:e2e` | Playwright on desktop and mobile: navigation, filters, demos, deep links, dark mode, 404, axe WCAG AA. Needs `build:preview` first. |
| `npm run gaps` | Regenerates the per-file checklist in `CONTENT_GAPS.md`. |
| `npm run check` | Typecheck, lint, unit tests, production build. |

## How content works

```
content/professional/*.mdx   case studies of work at my employer (confidential: reconstructions only)
content/independent/*.mdx    things I've built on my own
content/decisions/*.mdx      decisions, each linked to a project and shown inside its case study
content/pages/about.mdx      about page body
data/site.ts                 name, links, navigation
lib/schema.ts                frontmatter schema (zod), validated at build time
lib/visibility.ts            the publishing rules
components/home/series.tsx   catalogue entries, series bands and page headers
components/case-study/       editorial blocks for case studies (see CLAUDE.md for the list)
components/interactive/      interactive demos (synthetic data)
```

Listings, the home page, decision counts, related projects, the sitemap and metadata all read from frontmatter.
Level-2 headings (`##`) become the contents list and shareable deep links.

**Every file has a `status`:** `draft` → `review` → `published`. Only `published` reaches production:
unpublished routes aren't generated, so their text isn't in production HTML, payloads, JS bundles, the sitemap
or metadata.

## Publishing

1. Work through [`CONTENT_GAPS.md`](CONTENT_GAPS.md). Resolve the gaps in a file, confirm its resume-sourced
   facts (tagged "resume" in previews), and mark approved outcome figures `verified`.
2. Set `status: published` in that file's frontmatter (decisions also need `verified: true`).
3. Run `npm run check`. The build fails if anything published still has a gap.
4. Deploy (Vercel): import the repository and set the environment variables from `.env.example`. At minimum
   set `NEXT_PUBLIC_SITE_URL`; a production deploy refuses to build without it. Never set `INCLUDE_DRAFTS` in a
   deployment.

## Confidentiality

Professional visuals are original reconstructions with synthetic data, labelled *Illustrative reconstruction —
not the actual production application.* No internal screenshots, code, business rules, client names, PHI or
unapproved metrics. [`CLAUDE.md`](CLAUDE.md) has the rules every contributor, human or AI, follows.

## Repository map

| File | What it's for |
|---|---|
| [`CLAUDE.md`](CLAUDE.md) | Rules for anyone (or any AI) editing the site: facts, confidentiality, labels, style. |
| [`PRODUCT.md`](PRODUCT.md) | Who the site is for, what it must prove, what evidence exists and what doesn't. |
| [`DESIGN.md`](DESIGN.md) | The visual system: tokens, type, components. |
| [`DESIGN_SYSTEM.md`](DESIGN_SYSTEM.md) | Rules that don't depend on the look: navigation, numbering, dark mode, honesty in the design. |
| [`CONTENT_GAPS.md`](CONTENT_GAPS.md) | Everything still needed from me before a page can go live. |
| `.impeccable/` | Design-review records: the direction brief, critique, review captures. |
| `.claude/` | AI coding skills used while building (Impeccable, UI/UX Pro Max). |
