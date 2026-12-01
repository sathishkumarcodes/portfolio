# Content gaps

What the site still needs from you before it can go public. Nothing here should be filled with
plausible-sounding text: if it isn't true and approved, it stays a gap.

**How gaps work.** In `npm run dev` and preview builds, gaps show as amber ◇ markers and resume-sourced
facts carry a small `RESUME` tag. A production build shows only content with `status: published`, and it
**fails** if a published page still contains a `<Gap>`. So you can't accidentally ship a placeholder.

To publish a page: resolve its gaps below, confirm its resume facts, then set `status: published` in its
frontmatter. Run `npm run gaps` to regenerate the checklist at the bottom of this file.

---

## 1. Decide first (blocks everything else)

- [ ] **Permission to describe professional work.** GSAT, DCS, Provider Portal, AIDLC and Audit Pricer are Cotiviti
      work in a regulated healthcare setting. Confirm what you may describe publicly, and whether to name the
      employer in case studies (the About timeline names Cotiviti, as your resume and LinkedIn do). Case studies
      currently don't name the employer or any client.
- [ ] **Project ↔ resume mapping.** Resume facts were attached on these assumptions. Confirm or correct each:
  - GSAT = the *Audit Management platform* (claim assignment, auditing, review; 40% YoY revenue; 25% additional patient cost savings; Product Leader Award)
  - DCS = the *Dynamic Claim Selection* engine (50% revenue growth; 3× claim throughput)
  - Provider Portal = the *provider-facing SaaS platform* (mobile-ready workflows; +300% engagement)
  - Audit Pricer = the *API and AI/ML integrations* work (10+ systems; real-time pricing; 30% efficiency)
  - RepoExplainer = *Repo Insights AI* (Planner → Analyst → Architect)
  - Unplaced: the RAG-assisted PDF viewer (2× auditor throughput), Spark → AWS migration (30% faster),
    and UX prototyping / A/B testing (50% CSAT, 40% faster build). Which projects do these belong to?
- [ ] **Metrics for public use.** Resume figures are shown in previews only. For each one you approve, add a
      baseline, timeframe and attribution (who else contributed), then set `verified` on the `<OutcomeMetric>`.
- [ ] **Years of experience.** The site says *12+ years in technology* (true since May 2013). Your base
      resume's summary says *7+ years*, which reads as product experience. Make sure the two don't look contradictory side by side.
- [ ] **Investigator Brochure Builder rights.** The repository is private and its README refers to clients.
      Confirm it's yours to publish and that it's independent work.
- [ ] **RepoExplainer.** Private repository. Confirm what can be shown, and supply a public or synthetic repo for the demo.

## 2. Things only you can supply

| Item | Where it goes | Status |
|---|---|---|
| Substack URL | `.env.local` → `SUBSTACK_URL` (feed is derived as `/feed`) | **Missing.** Writing page and homepage show nothing until it's set. |
| Contact email (optional) | `CONTACT_EMAIL` | Not set. The email on your resume was deliberately **not** published. |
| LinkedIn | `LINKEDIN_URL` | Set by default to `linkedin.com/in/sbkumar1` (from your resume's hyperlink). |
| Resume PDF | `public/resume.pdf` + `RESUME_URL=/resume.pdf` | Missing. Use a public version without phone number or address. |
| Portrait | `public/images/portrait.jpg` (4:5) | Missing. There's a `me.jpg` in Documents. I didn't use it without asking. |
| JobJury screenshots | `public/images/jobjury/analysis.png`, `tailoring.png` | Missing. Use the fictional test candidate, never a real resume. |
| Moona screenshot | `public/images/moona/projection.png` | Missing. |
| OneGoodThing walkthrough | `public/images/onegoodthing/walkthrough.png` | Missing. Real app, test account. |
| IB Builder screenshots | add `<Screenshot>` in `ib-builder.mdx` | Missing. Synthetic template only. |
| Project stages | `stage:` in each file's frontmatter | GSAT, DCS, Provider Portal and Audit Pricer set to **in production** (confirmed by Sathish 2026-11-30: live, used by internal and external customers). AIDLC stays a proof of concept pending confirmation. Still unknown for RepoExplainer, Moona, OneGoodThing, Brand Kit, Claude Skills, Scheduled Claude Tasks, Simple AI Agents. |
| Timeframes | `timeframe:` in each file | Unknown for every project. |
| Start of your PM role | `content/pages/about.mdx` timeline | Shown as "2020 – present", inferred from your Senior Engineer role ending Feb 2020. Confirm. |
| Homepage hero | `app/page.tsx` hero `<h1>` and intro | Rewritten from your resume and repos: “I manage AI products in healthcare, and I still build software myself.” plus a resume-sourced intro (TPM for AI-enabled audit and claims platforms, team of 15+, engineer on the Cerner EHR from 2013). Approve or rewrite. Also used in the social share image (`app/opengraph-image.tsx`). |
| Card screenshots for builds | `public/images/projects/<slug>.webp` (jobjury, ib-builder, repoexplainer, moona, onegoodthing) | Missing. Cards switch from the line diagram to the screenshot automatically once the file exists. Test data only. |
| "12+ years" | removed from the homepage with the stats strip | No longer shown. Reuse only once the resume wording (7+ years) is settled. |

## 3. Leads to confirm (from your interview notes, not used as fact)

Your interview-prep documents describe stories that would strengthen case studies. They read like rehearsed
answers, so none of them are on the site. Confirm any that are accurate and they can be written up:

- AIDLC started as a time-boxed PRD-generation prototype run alongside the Spark → AWS migration, then expanded.
- AIDLC was adopted first by one team with a real pain point rather than rolled out org-wide.
- In DCS, a feature you had pushed for (auditor override workflow) was cut after the KPI data didn't support it. This would be a strong retrospective.

## 4. Already verified (no action needed)

- JobJury claims against the repository: 75/25 hybrid search, 8–12 criteria, weights summing to 100,
  five recommendation labels, 42 of 48 rules deterministic, 78% agreement for `qwen3:4b` (README line 370).
- Moona: Monte Carlo with 500 runs. OneGoodThing: 240-character entries, one per day.
- IB Builder: every technical statement is from its README, `docs/architecture.md` and `docs/mvp-scope.md`.
  The page says plainly that AI drafting and evidence checks are **not built yet**. The evidence demo is labelled a concept.
- Career timeline and education: from your base resume.

---

## Per-file checklist

<!-- generated:start (npm run gaps) -->
_22 files · 206 gaps · 7 sections awaiting approval · 14 resume-sourced facts to confirm. Generated 2026-12-01._

### AIDLC · `content/professional/aidlc.mdx` · status: `draft`

Open questions:
- [ ] Your resume says you were designing AIDLC with Strands Agents, targeting zero-touch feature releases. Confirm how far it got: which agents ran end to end, and which were designed only.
- [ ] Your interview notes describe starting with a time-boxed PRD-generation prototype alongside the data migration. If that's accurate, it's the opening of this story; confirm it.
- [ ] Confirm you can describe AIDLC publicly, and that "proof of concept" is accurate.
- [ ] For each agent, separate what was implemented from what was proposed.

Empty fields: `subtitle`, `scope`, `timeframe`, `problem`, `outcome`

- [ ] **An AI innovation experiment in 60 seconds** — confirm resume-sourced: “Could specialist agents take on PRD generation, code development and QA, and how close could that get to zero-touch feature releases?”
- [ ] **An AI innovation experiment in 60 seconds** — confirm resume-sourced: “Technical Product Manager; I proposed and designed the AI-driven development lifecycle.”
- [ ] **An AI innovation experiment in 60 seconds** — summary field: What the prototype did
- [ ] **An AI innovation experiment in 60 seconds** — summary field: What we learned
- [ ] **An AI innovation experiment in 60 seconds** — list items (ownership / retrospective / workflow steps)
- [ ] **The problem isn't writing more documents** — What was slow or lossy in the existing software delivery process? Why is "generate documents faster" the wrong goal?
- [ ] **Reimagining software development workflows** — The workflow you designed, at a high level.
- [ ] **Designing specialists, not a single chatbot** — fill in: { id: "pm", label: "PM agent", kicker: "Agent 1", summary: null, fields: [{ label: "Responsibilities", value: 
- [ ] **Designing specialists, not a single chatbot** — fill in: { id: "po", label: "PO agent", kicker: "Agent 2", summary: null, fields: [{ label: "Responsibilities", value: 
- [ ] **Designing specialists, not a single chatbot** — fill in: { id: "architect", label: "Architect agent", kicker: "Agent 3", summary: null, fields: [{ label: "Responsibili
- [ ] **Designing specialists, not a single chatbot** — fill in: { id: "developer", label: "Developer agent", kicker: "Agent 4", summary: null, fields: [{ label: "Responsibili
- [ ] **Designing specialists, not a single chatbot** — fill in: { id: "qa", label: "QA agent", kicker: "Agent 5", summary: null, fields: [{ label: "Responsibilities", value: 
- [ ] **Designing specialists, not a single chatbot** — fill in: { id: "deployment", label: "Deployment agent", kicker: "Agent 6", summary: null, fields: [{ label: "Responsibi
- [ ] **Why the PM agent should never design a database** — The boundary principle in your words, and the failure that taught it (if there was one).
- [ ] **Context is the most important dependency** — What context each agent received, how it was assembled, and what went wrong when it was missing.
- [ ] **Designing handoffs between agents** — How handoffs actually worked in AIDLC: structured formats, validation between steps.
- [ ] **Section-level generation versus single-call generation** — fill in: { name: "Single call", ratings: [null, null, null, null, null] },
- [ ] **Section-level generation versus single-call generation** — fill in: { name: "Section by section", ratings: [null, null, null, null, null] },
- [ ] **Where deterministic workflows beat autonomous agents** — Which steps were fixed workflows, which were agentic, and why.
- [ ] **What happens when an agent gets something wrong?** — fill in: { id: "assumption", label: "Unsupported assumption", fields: [{ label: "Example", value: null }, { label: "How
- [ ] **What happens when an agent gets something wrong?** — fill in: { id: "contradiction", label: "Contradictory requirements", fields: [{ label: "Example", value: null }, { labe
- [ ] **What happens when an agent gets something wrong?** — fill in: { id: "role", label: "Role violation", fields: [{ label: "Example", value: null }, { label: "How it was detect
- [ ] **What happens when an agent gets something wrong?** — fill in: { id: "criteria", label: "Missed acceptance criteria", fields: [{ label: "Example", value: null }, { label: "H
- [ ] **The human is part of the architecture** — Where people reviewed or approved work, and what they could change.
- [ ] **Measuring AI-generated work** — The evaluation rubric: dimensions, how they were scored, by whom.
- [ ] **Behind the prototype** — confirm resume-sourced: “The agents were built with Strands Agents, an open-source agent SDK.”
- [ ] **Behind the prototype** — The rest of the stack and architecture, at a level you're permitted to share: models, how agents were orchestrated, where artifacts were stored.
- [ ] **Orchestration, latency, cost, and reliability** — What a full run cost and how long it took; the main reliability problems.
- [ ] **What worked and what didn't** — list items (ownership / retrospective / workflow steps)
- [ ] **What production readiness would require** — The gap between the proof of concept and production: security, evaluation, governance, integration. Label each item as proposed.
- [ ] **My perspective on software delivery** — What this experiment changed about how you think software should be built.

### Audit Pricer · `content/professional/audit-pricer.mdx` · status: `draft`

Open questions:
- [ ] Your resume says you owned API and AI/ML integrations across 10+ systems, enabling real-time pricing (30% efficiency gain). Confirm whether that is Audit Pricer.
- [ ] Confirm you can describe Audit Pricer and any vendor relationship publicly (vendors may need to stay unnamed).

Empty fields: `subtitle`, `stage`, `scope`, `timeframe`, `problem`, `outcome`

- [ ] **The pricing platform in 60 seconds** — summary field: The situation
- [ ] **The pricing platform in 60 seconds** — confirm resume-sourced: “Technical Product Manager, owning API and AI/ML integrations across 10+ systems, including real-time pricing.”
- [ ] **The pricing platform in 60 seconds** — summary field: The decision
- [ ] **The pricing platform in 60 seconds** — summary field: What changed
- [ ] **The pricing platform in 60 seconds** — list items (ownership / retrospective / workflow steps)
- [ ] **Not every capability should be built from scratch** — The principle, in your words.
- [ ] **Understanding the business problem** — The business problem behind pricing audits, without proprietary detail.
- [ ] **Evaluating solution approaches** — fill in: { name: "Build", ratings: [null, null, null, null, null, null, null] },
- [ ] **Evaluating solution approaches** — fill in: { name: "Buy", ratings: [null, null, null, null, null, null, null] },
- [ ] **Evaluating solution approaches** — fill in: { name: "Hybrid", ratings: [null, null, null, null, null, null, null] },
- [ ] **The build-versus-buy decision** — What you recommended, what was decided, and the deciding factor.
- [ ] **Where the product creates differentiation** — What stayed in-house because it's where the product is different.
- [ ] **Designing a consistent experience** — How users got one consistent experience across built and bought parts.
- [ ] **Integrating without exposing complexity** — The integration approach at a generic level.
- [ ] **Managing external dependencies** — How you managed the vendor or external dependency: contracts, versions, SLAs.
- [ ] **Handling integration failures** — What happens when the external piece fails, from the user's point of view.
- [ ] **Validation, correctness and trust** — How you validated results and built trust in them.
- [ ] **Rollout and maintainability** — How it rolled out and what keeps it maintainable.
- [ ] **Outcomes and lessons** — approve outcome: Efficiency (30%, from resume)
- [ ] **Outcomes and lessons** — list items (ownership / retrospective / workflow steps)

### DCS · `content/professional/dcs.mdx` · status: `draft`

Open questions:
- [ ] Confirm DCS is the Dynamic Claim Selection engine on your resume. Resume-sourced facts on this page assume it is.
- [ ] Was the Spark-to-AWS pipeline migration (30% faster, zero failures) part of DCS? If so it belongs in the migration sections.
- [ ] Confirm you can describe DCS publicly and what "selection" may be called.
- [ ] Approved performance comparisons (with baselines) before any figures appear.

Empty fields: `subtitle`, `stage`, `scope`, `timeframe`, `problem`, `outcome`

- [ ] **The modernization story in 60 seconds** — summary field: The situation
- [ ] **The modernization story in 60 seconds** — confirm resume-sourced: “Technical Product Manager for an AI-powered claim selection engine.”
- [ ] **The modernization story in 60 seconds** — summary field: The approach
- [ ] **The modernization story in 60 seconds** — summary field: What changed
- [ ] **The modernization story in 60 seconds** — list items (ownership / retrospective / workflow steps)
- [ ] **A successful product can outgrow its architecture** — What signals showed the product was outgrowing its architecture?
- [ ] **Understanding the selection problem** — The selection problem in plain language, without proprietary rules.
- [ ] **Where the existing approach began to struggle** — Where it broke down: volume, latency, correctness, operability?
- [ ] **Separating business logic from infrastructure** — How you separated what the product decides from how it runs.
- [ ] **Migration, rewrite, or incremental evolution?** — fill in: { id: "legacy", label: "Legacy", kicker: "State 1", summary: null, fields: [{ label: "Strengths", value: null 
- [ ] **Migration, rewrite, or incremental evolution?** — fill in: { id: "transition", label: "Migration transition", kicker: "State 2", summary: null, fields: [{ label: "How bo
- [ ] **Migration, rewrite, or incremental evolution?** — fill in: { id: "modern", label: "Modernized", kicker: "State 3", summary: null, fields: [{ label: "What changed", value
- [ ] **Migration, rewrite, or incremental evolution?** — fill in: { name: "Migrate as-is", ratings: [null, null, null, null, null] },
- [ ] **Migration, rewrite, or incremental evolution?** — fill in: { name: "Rewrite", ratings: [null, null, null, null, null] },
- [ ] **Migration, rewrite, or incremental evolution?** — fill in: { name: "Incremental evolution", ratings: [null, null, null, null, null] },
- [ ] **Designing for scale without sacrificing correctness** — How you protected correctness while changing the system underneath.
- [ ] **Making machine-assisted selection operationally useful** — What made machine assistance usable by operations, not just accurate.
- [ ] **Turning technical dependencies into a roadmap** — How dependencies became sequencing. A simplified dependency view would help here.
- [ ] **What we could not afford to change** — fill in: 
- [ ] **How do you know the new system is equivalent?** — The parity-testing approach: what was compared, on what data, and the acceptance threshold.
- [ ] **Migration and operational continuity** — How the cutover worked without disrupting operations.
- [ ] **Measuring the modernization** — approve outcome: Claim throughput (3×, from resume)
- [ ] **Measuring the modernization** — approve outcome: Revenue growth (50%, from resume)
- [ ] **Measuring the modernization** — approve outcome: Pipeline execution speed (30% faster, from resume)
- [ ] **Lessons from building data products** — list items (ownership / retrospective / workflow steps)

### GSAT · `content/professional/gsat.mdx` · status: `draft`

Open questions:
- [ ] Confirm GSAT is the Audit Management platform on your resume (claim assignment, auditing and review workflows). The resume-sourced facts on this page assume it is.
- [ ] Is the RAG-assisted PDF viewer for medical-record review part of GSAT, or a separate product? It would strengthen the document-review section.
- [ ] Confirm you're permitted to describe GSAT publicly, and how to refer to the employer.
- [ ] Confirm the filters (Enterprise, UX) and capabilities.

Empty fields: `subtitle`, `stage`, `scope`, `timeframe`, `problem`, `outcome`

- [ ] **The story in 60 seconds** — summary field: The situation
- [ ] **The story in 60 seconds** — confirm resume-sourced: “Technical Product Manager, owning product strategy and execution for the platform.”
- [ ] **The story in 60 seconds** — confirm resume-sourced: “One platform for claim assignment, auditing and review: work that had been spread across separate steps and tools.”
- [ ] **The story in 60 seconds** — confirm resume-sourced: “Auditors got more done, the business grew, and the work was recognised with a Product Leader Award.”
- [ ] **The story in 60 seconds** — confirm resume-sourced: “Product strategy and execution”
- [ ] **The story in 60 seconds** — list items (ownership / retrospective / workflow steps)
- [ ] **Before there was a platform, there were workarounds** — What did people actually do before GSAT? Tools, spreadsheets, handoffs. Only what you can describe without confidential detail.
- [ ] **Before there was a platform, there were workarounds** — list items (ownership / retrospective / workflow steps)
- [ ] **The real problem wasn't a lack of software** — Why wasn't “buy or build more software” the answer? What was the underlying problem?
- [ ] **Understanding the people behind the process** — Who were the users (roles, not names)? How did you learn how they worked: shadowing, interviews, data?
- [ ] **Making sense of undocumented workflows** — How did you surface steps nobody had written down? One concrete example, anonymised.
- [ ] **Separating requirements from preferences** — How did you tell a genuine requirement from “how we've always done it”? An example of each.
- [ ] **Defining the product vision** — The vision in one or two sentences, as you framed it then.
- [ ] **What belonged in the first release?** — What was in release one, what waited, and the rule you used to decide.
- [ ] **Standardization without sacrificing flexibility** — Where did you standardise, where did you allow variation, and why? This links to the decision library.
- [ ] **Quality assurance as part of the product** — How did QA work before, and how does building it into the product change the outcome?
- [ ] **Building a platform, not a collection of screens** — What made this a platform: shared services, data model, configuration? What did that cost up front?
- [ ] **What we chose not to build** — fill in: 
- [ ] **Bringing engineering and operations together** — How did you get engineering and operations working from the same understanding? Rituals, artefacts, a specific moment.
- [ ] **From discovery to phased delivery** — The phases, roughly how long each took, and what gated each one.
- [ ] **Measuring more than feature completion** — approve outcome: Revenue growth (40% YoY, from resume)
- [ ] **Measuring more than feature completion** — approve outcome: Additional patient cost savings (25%, from resume)
- [ ] **Measuring more than feature completion** — approve outcome: Quality or adoption measure
- [ ] **Measuring more than feature completion** — Which measures you tracked beyond feature completion (adoption, rework, review turnaround), and why those.
- [ ] **What I would do differently** — list items (ownership / retrospective / workflow steps)

### Provider Portal · `content/professional/provider-portal.mdx` · status: `draft`

Open questions:
- [ ] Confirm this is the provider-facing platform on your resume (mobile-ready workflows, onboarding across regions).
- [ ] Your resume also credits UX prototyping and A/B testing with a 50% customer-satisfaction improvement and 40% faster build time. Which product was that?
- [ ] Confirm you can describe the Provider Portal publicly.
- [ ] Self-service and adoption measures need approved figures.

Empty fields: `subtitle`, `stage`, `scope`, `timeframe`, `problem`, `outcome`

- [ ] **The portal experience in 60 seconds** — summary field: The situation
- [ ] **The portal experience in 60 seconds** — confirm resume-sourced: “Technical Product Manager; launched the platform.”
- [ ] **The portal experience in 60 seconds** — confirm resume-sourced: “A provider-facing SaaS platform with mobile-ready workflows.”
- [ ] **The portal experience in 60 seconds** — summary field: What changed
- [ ] **The portal experience in 60 seconds** — list items (ownership / retrospective / workflow steps)
- [ ] **Healthcare administration is already complicated** — What a provider's office deals with, and where this portal fits in their day.
- [ ] **Understanding what providers need** — How you learned what providers needed. Only real research.
- [ ] **Identifying unnecessary friction** — The biggest sources of friction you found.
- [ ] **Mapping the customer journey** — fill in: { id: "discover", label: "Find what's needed", kicker: "Stage 1", fields: [{ label: "User goal", value: null }
- [ ] **Mapping the customer journey** — fill in: { id: "submit", label: "Submit", kicker: "Stage 2", fields: [{ label: "User goal", value: null }, { label: "Fr
- [ ] **Mapping the customer journey** — fill in: { id: "track", label: "Track status", kicker: "Stage 3", fields: [{ label: "User goal", value: null }, { label
- [ ] **Mapping the customer journey** — fill in: { id: "resolve", label: "Resolve and follow up", kicker: "Stage 4", fields: [{ label: "User goal", value: null
- [ ] **Which problems were worth solving first?** — How you prioritised, and what you deliberately deferred.
- [ ] **Designing for clarity and self-service** — The design principles that guided the interface, with an example of each.
- [ ] **Making status and next steps understandable** — How status and next steps are communicated, and what problem that solved.
- [ ] **One platform, different program requirements** — How one portal served programs with different rules.
- [ ] **Reuse versus customization** — Where you reused and where you customised, and the rule for deciding.
- [ ] **The invisible complexity behind a simple interface** — What happens behind the scenes, at a level you can share. A service blueprint fits here.
- [ ] **Balancing security and usability** — A security requirement that created friction, and how you handled it.
- [ ] **Adoption and rollout** — How you rolled it out and drove adoption.
- [ ] **Measuring whether self-service works** — approve outcome: Provider engagement (+300%, from resume)
- [ ] **Measuring whether self-service works** — approve outcome: Self-service adoption
- [ ] **Measuring whether self-service works** — approve outcome: Reduction in assisted contacts
- [ ] **Future improvements** — What you'd improve next and why.

### Brand Kit Plugin · `content/independent/brand-kit.mdx` · status: `draft`

Open questions:
- [ ] Confirm whether this was paid client work or an independent build, and whether the client can be named on the portfolio.
- [ ] Confirm the stage (in use by the client? prototype?).

Empty fields: `subtitle`, `stage`, `scope`, `timeframe`

- [ ] **The problem** — Who this was for and how it started. The public README names the company; confirm whether the portfolio may name it, or keep it as "a preclinical biotech startup".
- [ ] **A check before anything goes out** — One example of a claim it caught, or the rule you were most careful to get right.
- [ ] **What I'd do differently** — In your own words.

### Claude Skills · `content/independent/claude-skills.mdx` · status: `draft`

Open questions:
- [ ] Confirm the stage, and which of these you use day to day.

Empty fields: `subtitle`, `stage`, `scope`, `timeframe`, `problem`

- [ ] **What's in it** — Why you built these three: what was slipping through before?

### Investigator Brochure Builder · `content/independent/ib-builder.mdx` · status: `draft`

Open questions:
- [ ] Confirm you have the right to publish this project. The repository is private, and its README refers to clients.
- [ ] Confirm it's an independent build, not professional or client work, and what your role was.
- [ ] Screenshots of the real app (Mapping, Draft and Review screens) using a synthetic template.

Empty fields: `role`, `timeframe`

- [ ] **The problem with starting from a blank page** — Why drafting an investigator brochure from scratch is hard, from what you've seen or been told. Only first-hand or attributable sources.
- [ ] **Understanding the document workflow** — Who writes, reviews and approves an IB, and where the time goes.
- [ ] **Why a general chatbot isn't enough** — What you saw go wrong when people used general assistants for this kind of document, if you have a first-hand example.
- [ ] **Chunking and retrieval decisions** — If you've prototyped retrieval outside the repo, what you tried and what you learned. Otherwise keep this section as it is.
- [ ] **Extracting facts rather than plausible text** — Confirm this is the intended approach, in your words.
- [ ] **Failure modes** — Failures you hit while building the foundation (a template that broke parsing, a rendering bug), and what each one changed.
- [ ] **Lessons learned** — What building the non-AI foundation first taught you, and whether you'd sequence it the same way again.

### JobJury · `content/independent/jobjury.mdx` · status: `review`

Open questions:
- [ ] Confirm the stage label (working prototype vs shipped).
- [ ] Approve the sections marked "Needs your approval", which describe your own runs.
- [ ] Add a timeframe.

Empty fields: `timeframe`

- [ ] **I stopped trusting resume match scores** — In your words: the moment this became a problem worth solving. Was it your own search, someone you were helping, or something else?
- [ ] **Understanding what job seekers need** — What did you observe or hear from job seekers? Only real conversations, your own experience, or evidence you can point to.
- [ ] **Existing approaches and their limitations** — Which tools did you try or study, and where did each fall short? Describe your experience with them rather than making claims about the products.
- [ ] **Defining the product hypothesis** — approve the written section (hypothesis wording)
- [ ] **Designing the first version** — What did you learn from the first version that you couldn't have learned without building it?
- [ ] **What I deliberately didn't build** — fill in: { what: "Accounts, job scraping or auto-apply", why: null },
- [ ] **The false precision of AI scores** — approve the written section (uses your own run; no employer named)
- [ ] **When the model gets it wrong** — approve the written section (describes a bug found on your own resume)
- [ ] **What changed after implementation** — approve the written section (recent changes)
- [ ] **What's next** — What you plan to build or test next, and why. Only real plans.

### Moona Finance · `content/independent/moona.mdx` · status: `draft`

Open questions:
- [ ] Confirm the stage (prototype, shipped?) and whether a live demo exists.
- [ ] Screenshots of the real app.

Empty fields: `subtitle`, `stage`, `scope`, `timeframe`, `problem`

- [ ] **Motivation** — Why you built Moona. What question about your own finances were you trying to answer?
- [ ] **Scenario design** — Which assumptions you let people change, and which you deliberately fixed.
- [ ] **Financial modeling** — Any modelling choices you'd want to explain: why a normal distribution, why 500 runs.
- [ ] **Making uncertainty visible** — How the real interface shows uncertainty. Real screenshots go here.
- [ ] **UX decisions** — Two or three decisions about how the numbers are presented, and why.
- [ ] **Limitations** — Other limitations you'd name.
- [ ] **Lessons** — What building Moona taught you.

### OneGoodThing · `content/independent/onegoodthing.mdx` · status: `draft`

Open questions:
- [ ] Confirm the stage and whether it's live.
- [ ] Mobile walkthrough screenshots (real app).
- [ ] Any engagement numbers must be real and approved.

Empty fields: `subtitle`, `stage`, `scope`, `timeframe`, `problem`

- [ ] **Origin** — Where the idea came from.
- [ ] **User motivation** — Who it's for and why they'd come back.
- [ ] **Designing for simplicity** — The simplicity decisions: why one entry a day, why 240 characters.
- [ ] **What I excluded** — fill in: 
- [ ] **Engagement measurement** — confirm resume-sourced: “It's live, with an early user base.”
- [ ] **Engagement measurement** — How you'd know whether it builds a habit. Only real data, or the measurement plan.
- [ ] **Lessons** — What building it taught you.
- [ ] **Next steps** — What's next, if anything.

### RepoExplainer · `content/independent/repoexplainer.mdx` · status: `draft`

Open questions:
- [ ] Is RepoExplainer the project your resume calls Repo Insights AI? The resume-sourced statements here assume so.
- [ ] The repository is private. Confirm what can be published, and use a public or synthetic repository for the demo.

Empty fields: `subtitle`, `stage`, `role`, `scope`, `timeframe`, `problem`

- [ ] **Motivation** — Why you built it.
- [ ] **Why file summaries aren't enough** — What summarising files one by one misses.
- [ ] **Deterministic analysis versus LLM reasoning** — confirm resume-sourced: “It ingests a large codebase into a vector database and runs three agents in sequence: a Planner, an Analyst and an Architect.”
- [ ] **Deterministic analysis versus LLM reasoning** — What static analysis handles, what the model handles, and how you combine them.
- [ ] **Confidence and uncertainty** — How confidence is computed and shown.
- [ ] **Architecture and documentation generation** — confirm resume-sourced: “The output is meant for developer onboarding: system architecture documents, entity-relationship diagrams, sequence diagrams and API maps.”
- [ ] **Architecture and documentation generation** — What it generates and how.
- [ ] **Validation** — How you check the generated architecture is right.
- [ ] **Limitations** — Known limitations.
- [ ] **Next steps** — What's next.

### Scheduled Claude Tasks · `content/independent/scheduled-claude-tasks.mdx` · status: `draft`

Open questions:
- [ ] Confirm the stage, and whether the weekly post task is still running.

Empty fields: `subtitle`, `stage`, `scope`, `timeframe`, `problem`

- [ ] **How it's kept honest** — Why version-control a scheduled task at all? What went wrong, or what you wanted to be able to undo.

### Simple AI Agents · `content/independent/simple-ai-agents.mdx` · status: `draft`

Open questions:
- [ ] Confirm the stage, and whether you still use either workflow.

Empty fields: `subtitle`, `stage`, `scope`, `timeframe`, `problem`

- [ ] **Where the model is, and where it isn't** — Was that split deliberate? If so, why does one need a model and the other not? And what did you learn from building on n8n rather than writing code?

### Specialist agents, not one assistant · `content/decisions/agent-specialization.mdx` · status: `draft`

- [ ] **Context and constraints** — Why AIDLC was split into PM, PO, Architect, Developer, QA and Deployment agents, and what you were trying to avoid.
- [ ] **Alternatives considered** — One general agent, a small number of broad agents, or one agent per role. Only what you actually considered.
- [ ] **Evidence I had** — What you saw when one agent did too much: for example, product requirements drifting into database design.
- [ ] **How I evaluated it** — Output quality, reviewability, cost, latency, ease of finding where something went wrong.
- [ ] **Tradeoffs** — What specialisation cost: more handoffs, more context to pass, more places for things to be lost.
- [ ] **My recommendation** — What you recommended.
- [ ] **What we decided** — What was built in the proof of concept, and what stayed a design.
- [ ] **What happened** — What the proof of concept showed.
- [ ] **Looking back** — Whether you'd draw the role boundaries in the same places.

### Tailoring that never invents · `content/decisions/ai-reliability.mdx` · status: `review`

- [ ] **Evidence I had** — Did you see invented content in early tailoring output? A real example would make this much stronger.
- [ ] **What happened** — approve the written section (uses your own run)
- [ ] **Looking back** — What you'd change about the verification step.

### Build, buy or both · `content/decisions/build-vs-buy.mdx` · status: `draft`

- [ ] **Context and constraints** — The pricing problem Audit Pricer had to solve, and the constraints: time, team, expertise, contracts. Vendors can stay unnamed.
- [ ] **Alternatives considered** — Build, buy, hybrid, or others you weighed.
- [ ] **Evidence I had** — What you knew about cost, accuracy and vendor reliability at the time.
- [ ] **How I evaluated it** — The criteria and their relative weight: cost, control, expertise, speed, differentiation, reliability, maintenance.
- [ ] **Tradeoffs** — What depending on an external capability cost you, and what it saved.
- [ ] **My recommendation** — What you recommended.
- [ ] **What we decided** — What was decided.
- [ ] **What happened** — Consequences, including any integration failures and how they were handled.
- [ ] **Looking back** — Whether the line between built and bought was in the right place.

### Migration, rewrite or incremental evolution · `content/decisions/migration-vs-rewrite.mdx` · status: `draft`

- [ ] **Context and constraints** — Why DCS needed to change, and what couldn't be disrupted while it did.
- [ ] **Alternatives considered** — Which of these you considered, and any others: move the existing system as it is, rewrite it, or evolve it piece by piece behind the same interface.
- [ ] **Evidence I had** — What told you the existing approach was struggling: volumes, run times, failures, cost.
- [ ] **How I evaluated it** — Delivery risk, time to value, correctness risk, maintainability, team capacity: which mattered most here?
- [ ] **Tradeoffs** — What you gave up with the chosen path.
- [ ] **My recommendation** — What you recommended.
- [ ] **What we decided** — What was decided.
- [ ] **What happened** — How it went, including how you proved the new system was equivalent.
- [ ] **Looking back** — What you'd do differently.

### The foundation before the AI · `content/decisions/mvp-boundaries.mdx` · status: `draft`

- [ ] **Alternatives considered** — What else you considered for the first release. For example: an AI drafting demo first, or AI and foundation together.
- [ ] **Evidence I had** — What made you sequence it this way: something you saw, were told, or reasoned from.
- [ ] **How I evaluated it** — The criteria that mattered for the first release.
- [ ] **My recommendation** — Confirm in your words.
- [ ] **What happened** — What building it this way made easier or harder.
- [ ] **Looking back** — Would you sequence it the same way again?

### The model judges; code computes · `content/decisions/rules-vs-llm.mdx` · status: `review`

- [ ] **Evidence I had** — approve the written section (describes a run on your own resume)
- [ ] **Looking back** — In your words: would you draw the line in the same place? Anything you'd move from the model to rules, or back?

### Standardization versus customization · `content/decisions/standardization-vs-customization.mdx` · status: `draft`

- [ ] **Context and constraints** — The situation on GSAT: how many teams or programs, how differently they worked, and what made standardising hard (contracts, regulation, habit).
- [ ] **Alternatives considered** — The options you actually weighed. For example: one standard workflow, per-team configuration, or a standard core with defined extension points. Only the ones you considered.
- [ ] **Evidence I had** — What you knew at the time: observed workflows, volumes, error rates, what users said.
- [ ] **How I evaluated it** — The criteria that mattered most, and why.
- [ ] **Tradeoffs** — What each option would cost, and who would pay.
- [ ] **My recommendation** — What you recommended.
- [ ] **What we decided** — What was decided, and by whom, if different from your recommendation.
- [ ] **What happened** — The consequences, good and bad.
- [ ] **Looking back** — Whether you'd make the same call.

### about · `content/pages/about.mdx` · status: `review`

- [ ] **I started my career on the other side of product requirements** — A sentence or two in your own words: what it was like to build from someone else's requirements, and the moment you started wanting to write them.
- [ ] **How engineering shaped my product thinking** — Two or three specific ways engineering changed how you run product. For example: how you write requirements, how you talk about estimates, what you ask in architecture reviews. Concrete beats general here.
- [ ] **How I like to work** — approve the written section (principles drawn from your projects; confirm they're yours)
- [ ] **Why I still build software myself** — In your words. The homepage says building is the fastest way you know to understand a problem; this is where to say what that has looked like.
- [ ] **Things I'm currently exploring** — What you're exploring now, and why. Only real current interests.
- [ ] **Life outside work** — Whatever you'd like to share, or nothing. This section is optional.
- [ ] **Let's connect** — Add an email and Substack link here once you've chosen to make them public (set CONTACT_EMAIL and SUBSTACK_URL).

<!-- generated:end -->
