# Sathish Balaji Kumar — portfolio

A portfolio for a product manager and former engineer: professional case studies (each with the
decisions made on it), independent builds, writing from Substack, and an about page. Light and dark
themes; design rules in `DESIGN.md` and `DESIGN_SYSTEM.md`, product facts in `PRODUCT.md`.

Next.js (App Router) · TypeScript · Tailwind v4 · MDX · Radix primitives · Lucide · Vercel.
No database, no auth, no paid APIs. Every interactive demo runs on local synthetic data.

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
| `npm test` | Unit tests: RSS parsing and failure handling, content validity, draft exclusion, publishing rules. |
| `npm run test:e2e` | Playwright on desktop and mobile: navigation, filters, demos, deep links, 404, axe WCAG AA. Needs `build:preview` first. |
| `npm run gaps` | Regenerates the per-file checklist in `CONTENT_GAPS.md`. |
| `npm run check` | Typecheck, lint, unit tests, production build. |

## How content works

```
content/professional/*.mdx   case studies of work at an employer (confidential: reconstructions only)
content/independent/*.mdx    things built independently
content/decisions/*.mdx      decision library entries
content/pages/about.mdx      about page body
data/site.ts                 name, links, navigation, capability lenses
data/jobjury.ts              synthetic data for the JobJury demos
lib/schema.ts                frontmatter schema (zod), validated at build time
lib/visibility.ts            the publishing rules
components/case-study/       reusable editorial blocks (see CLAUDE.md for the list)
components/interactive/      signature interactions (synthetic data)
```

**Adding a project** means adding one `.mdx` file. Listings, filters, the homepage, capability lenses,
related projects, sitemap and metadata all read from frontmatter; no layout code changes. Level-2 headings
(`##`) become the sticky contents and shareable deep links.

**Every file has a `status`:** `draft` → `review` → `published`. Only `published` reaches production:
unpublished routes aren't generated, so their text isn't in production HTML, RSC payloads, JS bundles,
the sitemap or metadata. (Checked by grepping the build output for draft phrases.)

## Publishing

1. Work through `CONTENT_GAPS.md`. Resolve the gaps in a file, confirm its resume-sourced facts
   (tagged `RESUME` in previews), and mark approved outcome figures `verified`.
2. Set `status: published` in that file's frontmatter (decisions also need `verified: true`).
3. Run `npm run check`. The build fails if anything published still has a gap.
4. Deploy to Vercel: import the repository and set the environment variables from `.env.example`
   (at least `NEXT_PUBLIC_SITE_URL` and `SUBSTACK_URL`). Don't set `INCLUDE_DRAFTS`; the
   build refuses to run with it on a Vercel production deployment.

Writing is fetched from the Substack RSS feed on the server and cached for an hour. If the feed is down,
the page says so and links to Substack. It never shows invented posts.

## Confidentiality

Professional visuals are original reconstructions with synthetic data, labelled *Illustrative reconstruction —
not the actual production application.* No internal screenshots, code, business rules, client names, PHI or
unapproved metrics. See `CLAUDE.md` for the rules any contributor (human or AI) must follow.
