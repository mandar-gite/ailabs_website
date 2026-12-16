# Changelog

All notable changes to the 72° AI Labs website will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Changed
- Compact Home layout, after a comparison with datachamps.ai: section headers drop from 800 weight at up to 44px to 700 weight at up to 36px, primary sections from 104px to 80px of vertical padding (56px on phones), capability cards from 32px to 24px of inner padding, and each "How we work" step to 1 to 2 sentences. Capability cards set the icon beside the title, and the last 2 sit centred under the first 3. Recent work and Latest writing cards show 2 lines of text. On phones the hero pipeline graphic drops its window bar, label and floating card, so the hero goes from 997px to 830px. Desktop Home is 4,569px tall, down from 5,110px, and the phone page 7,908px, down from 8,529px. `DESIGN.md` carries the new headline, rhythm and card values. Test in `tests/e2e/compact-layout.spec.ts`.
- Tighter Home spacing, second pass: every section drops to 40px of vertical padding (32px on phones), section headers to up to 30px with balanced line breaks, the header-to-content gap from 40px to 20px, card padding from 24px to 18px and grid gaps to 14 to 16px. Recent work and Latest writing headers now share the section header style, so "Recent work" stays on 1 line on phones. The contact heading loses its forced line break. Desktop Home is 3,816px tall, down from 4,555px, and the phone page 7,123px, down from 7,894px. Other pages are unchanged: the new rules stay in the Home page's scoped styles.
- Tighter header and footer on every page: the nav bar drops from 76px to 64px, and the footer from 264px to 179px on desktop (425px to 328px on phones) with its copyright and 2 links on 1 line. Index page titles (projects, solutions, case studies, about) drop from 44px to 36px with a 16px intro. The projects page loses its "Projects" label, moves to the 1200px column so its title lines up with the logo, and its first card starts at 308px instead of 416px. About 80 lines of unused footer CSS leave `src/pages/index.astro`. Tests in `tests/e2e/compact-layout.spec.ts` and `tests/e2e/nav-footer-resources.spec.ts`.
- Project pages open close to the title: the top padding drops from 80px (96px on desktop) to 24px, and the breadcrumb shrinks to 13px with 12px below it. It stays visible, because Google wants BreadcrumbList schema to match a visible trail. Type follows 1 descending scale: title 36px (28px on phones), section headings 22px, subtitle 18px, tagline and body 16px, lists 15px, category badge 12px. Before, the phone tagline (20px) was larger than the subtitle (18px). The CallMind page drops from 2,373px to about 1,770px on desktop. Tests in `tests/e2e/compact-layout.spec.ts` and `tests/e2e/project-seo.spec.ts`.
- Case study pages get the same treatment: the small breadcrumb (blog posts get it too), and smaller type. Title from 44px to 30px (24px on phones), section headings from 28px to 22px, body from 18px to 16px, tables 14px, category label 12px, with tighter gaps. The LeapBuddy page drops from 2,841px to about 2,110px on desktop. Test in `tests/e2e/compact-layout.spec.ts`.
- Solutions page CTA: "Need a custom solution? ... [Discuss Your Needs]" becomes "Don't see your problem here? Tell us what's slow, costly or error-prone in your business. On a 30-minute call we'll tell you if AI can fix it, and what it would take. [Tell us the problem]". Test in `tests/e2e/compact-layout.spec.ts`.
- The same problem-first ask closes project pages ("Have a problem like this one?" with the 30-minute call line and a "Tell us the problem" button), and the "Get in Touch" link at the end of case studies and blog posts becomes "Tell us the problem".
- About page spacing: sections drop from 96px to 40px of padding (32px on phones), and the founder block loses its top padding because it shares the white band with What We Do. The gap between the two goes from 192px to 40px, and the page from 2,847px to 2,395px on desktop.
- About "What We Do": the 5 tall cards with only an arrow and a name become a 2-column list of 72px rows, each with the group's icon, its name, the number of projects behind it (from `solutions.json`) and an arrow. The icons move from `src/pages/index.astro` to `src/data/solutionIcons.ts`, shared with the Home cards. The About page drops from 2,395px to 2,253px on desktop. Test in `tests/e2e/compact-layout.spec.ts`.

### Fixed
- Project page sitemap dates no longer move when the shared template `src/pages/projects/[id].astro` changes. A restyle used to re-date all 17 project pages at once, and each one needed a `NO_CONTENT_COMMITS` entry. Each page now dates only from its own project entry, solution group, related post and case study. Test in `tests/e2e/sitemap.spec.ts`.
- About page title "About 72° AI LABS" was navy on the navy hero band and couldn't be read. It's white now, and the cream strip between the nav and the band is gone. Test in `tests/e2e/compact-layout.spec.ts`.

## [0.28.0] - 2026-12-15

### Added
- Floating WhatsApp bubble on every page (`src/components/WhatsAppFab.astro`, in `Layout.astro`), the same round green button as the Redwalnutzz site. It opens a chat with +91 98197 15970 in a new tab with "Hi Mandar, I found 72ai.in and want to talk about an AI project." typed in, and sends `whatsapp_click` once analytics is consented. The Home page "Book a call" button moves left to sit beside it. Test in `tests/e2e/whatsapp.spec.ts` (every route, click tracking, no overlap).

## [0.27.1] - 2026-12-12

### Changed
- `llms.txt`: Mumbai as the base, a "Who it's built for" section in buyer wording (custom ML, document processing, call audits, RAG assistants, computer vision, DPDP-masked reports), 6 common questions, a "Last updated" line, and 3 live posts added to Writing. Citation guidance now says training, coaching and strategy advisory aren't services, and that 72ai.in is unrelated to 72 Street AI / 72street.ai. A 12 Dec GEO baseline found ChatGPT names 72ai only when a prompt reuses the site's own wording, and quotes an old "Mumbai, F&B, advisory" description.
- `/voice-dna/` answers the 2 long-tail queries it reached position 1 for with 0 clicks (Search Console, 12 Sep to 11 Dec): a "How do I make Claude write like a human?" answer under "What is Voice DNA?", the H2 "A Claude skill for natural writing: what's inside the Voice DNA system", and a meta description that says "Claude skill" and "sound human". Test in `tests/e2e/voice-dna-seo.spec.ts`.

## [0.27.0] - 2026-12-10

### Added
- Homepage "How we work": a gold line draws from step 01 to step 03 as the section scrolls past, and each step's disc lights when the line reaches it. A row on desktop (discs now sit above the step text, so the line clears the headings), a column on phones. The text never hides; with reduced motion the line is drawn from the start, and without JavaScript the section looks as before. Tests in `tests/e2e/process-path.spec.ts`.

### Changed
- Homepage hero: the floating badge drops "100%" and reads "Custom-built for your stack".
- Cookie banner: generic wording ("We value your privacy"; cookies and similar technologies to understand how visitors use the site and which organisations visit), and the buttons read "Reject all" and "Accept all". The tools stay named on `/privacy/`, which now says "Accept all".
- Upgraded Astro 5.18 to 7.5, `@astrojs/sitemap` to 3.7.7, `@astrojs/rss` to 4.0.20, and Tailwind 3 to 4 (through `@tailwindcss/vite`; `@astrojs/tailwind` and `tailwind.config.mjs` are gone). CI and deploy now run on Node 22, since Astro 7 needs 22.23.4 or later.
- Content collections moved to `src/content.config.ts` with `glob()` loaders; pages use `entry.id` and `render(entry)`.
- The case studies menu sorts by file name, and date-sorted lists break ties by file name. The new loader doesn't keep file order, so without this the order could change between builds.
- Sitemap `lastmod` skips commits listed in `NO_CONTENT_COMMITS` (`src/utils/sitemapLastmod.mjs`), so the upgrade's template edits don't re-date 15 pages whose content is unchanged.
- `compressHTML: true` keeps Astro 6's whitespace handling. Astro 7's `'jsx'` default glued inline text together ("By Mandar Gite•1 December 2026").
- `global.css`: element defaults (`html`, `body`, `h1`-`h5`, `p`) sit in `@layer base`, so utilities like `leading-relaxed` win again; `@theme inline` pins Tailwind's `text-*` and `rounded-sm`/`rounded-lg` sizes, which our same-named `:root` tokens had been overriding. The built pages match the Astro 5 build in text, links, schema and page height.

## [0.26.0] - 2026-12-09

### Added
- Blog post "Control where your documents go: when a small model on your laptop is enough" at /blog/small-language-models/, the text Ajay approved with Mandar's headline, Aditya's share and body images, and FAQ schema (PR #146)

## [0.25.1] - 2026-12-04

### Fixed
- The gut-feel blog post shows Aditya's image in the body, not only as the share image (PR #143)

## [0.25.0] - 2026-12-04

### Added
- Blog post "Does Marketing have a gut-feel problem?" at /blog/marketing-gut-feel-problem/, Ajay's approved text, with Aditya's share image (PR #140)
- The Contract Risk Radar case study links to the AI contract review article (PR #139)

## [0.24.0] - 2026-12-01

### Added
- Blog post "AI contract review: what it should do before you trust it" at /blog/ai-contract-review/, approved by Mandar and Ajay, with Aditya's image in the body and as the share image (PR #136)

### Fixed
- Older posts are linked from their project pages, topic pages have their own H1s, and llms.txt is current (PR #135)

## [0.23.0] - 2026-11-26

### Added
- 4 case studies: Contract Risk Radar, Farm Wildlife Alerts, GradeQP and Valent, each linked to its project page and back (PR #131). Titles target searched terms from a DataForSEO check: "ai contract review", "crop protection from animals", "ai question paper", "liquidation preference"
- Contract Risk Radar's page says only the company's security team can see the contracts and findings (PR #127)

### Changed
- The Case studies menu shows a short title for each case study (new `navTitle` field), with no project names and no client type (PR #128)
- Footer Resources links are smaller (PR #129)

### Fixed
- Farm Wildlife Alerts no longer says its training images are licence-checked, and a challenge now says what the code does: each animal is classified on its own crop (PR #126)
- Contract Risk Radar's long-contract challenge now says what the code does: 10 obligations per model call, on contracts of nearly 200 clauses (PR #130)

## [0.22.0] - 2026-11-26

### Added
- TreadCycle at /projects/treadcycle/: the tyre replacement GMM proof of concept for an anonymous tyre manufacturer, with the data limit stated (PR #120, Mandar, 26 Nov)
- `CONTRIBUTING.md`, pointing to the 72ai git strategy

### Changed
- The Data Engineering & Reporting group is now ML, Data Engineering & Reporting, across /solutions/, the group lists, schema and `llms.txt`. Its id stays `data-engineering` (PR #119)
- NextSurge Momentum Alpha is now NextSurge (PR #118)

### Fixed
- Sitemap `lastmod` for project pages comes from the page's own `projects.json` entry, its solution entry, its related post, its case study and the template, so 1 project edit no longer re-dates every project page (spec `docs/superpowers/specs/2026-11-26-sitemap-lastmod-per-entry.md`)

## [0.21.0] - 2026-11-26

### Changed
- Full copy for 10 project pages (all but NextSurge): blurb, tagline, title, description, data types, methods, challenges and tags, from the 22 Nov drafts (PR #114)
- CallMind says its pilot is running, in place of "in use there" (Mandar, 26 Nov)

## [0.20.0] - 2026-11-25

### Added
- Case studies in the nav, with a hover menu like Projects, and in the mobile menu and footer
- Footer Resources group: Voice DNA and "Write your AI project brief" (the discovery brief prompt)

### Changed
- Nav links are bold and in the main ink colour
- /projects/ heading is "What we're building", under a "Projects" label
- Voice DNA leaves the main footer links for Resources

### Fixed
- Contract Risk Radar's page and `llms.txt` said it was built on synthetic contracts. It runs on the client's real supplier contracts, on a VM and GPU the client contracts, and the client owns what we build (Mandar, 25 Nov)
- The Voice DNA form note no longer says "Opens Google Form"

## [0.19.0] - 2026-11-25

### Added
- Case studies at /case-studies/: CallMind, LeapBuddy, Report Copilot and DocIntel (the NEXUS work). Each ends with a link to its project page for the technical detail (Ajay, 25 Nov), and each project page links back
- /projects/ links to the case studies
- Titles and descriptions target searched terms: "ai case studies", "call audit", "ai teaching assistant", "data masking", "ngo reporting", "mca filings"
- e2e test that keeps case studies and project pages linked both ways, and keeps drafts unlinked

## [0.18.0] - 2026-11-25

### Added
- 2 CPU-ARC posts: the business edition at /blog/cpu-arc-reasoning-reuse/ and the engineering edition at /blog/cpu-arc-reasoning-caching-technical/, linked to each other
- Aditya's diagram as the share image and inside both posts
- Titles and descriptions target searched terms ("LLM cost optimization", "LLM caching", "semantic caching"), with a link to /solutions/#ai-assistants from each post

## [0.17.1] - 2026-11-24

### Fixed
- /solutions/ intro and the hidden summaries on /, /solutions/ and /projects/ name the 5 solution groups; they still named the 4 practice areas or old sectors
- e2e test fails if any retired practice-area name returns to a page

## [0.17.0] - 2026-11-24

### Changed
- The site moves to 5 solution groups (Mandar, 24 Nov 2026): Document Intelligence, Visual Intelligence, Call & Voice Analytics, AI Assistants, and Data Engineering & Reporting. They replace the 4 practice areas on /solutions/, every project category, the schema (5 Service nodes, Organization description, knowsAbout), About, `llms.txt` and the welcome post
- Homepage "What we build" shows 5 group cards linking to their /solutions/ sections, in place of the 6 sector cards
- About: the grid, intro and meta description name the 5 groups; the old sector list is gone

### Added
- LeapBuddy project page under AI Assistants, described as a staff pilot
- e2e test that keeps the groups consistent across the data, homepage, About and /solutions/

## [0.16.1] - 2026-11-24

### Reverted
- About page, welcome post and LocalBusiness schema go back to their 0.15.1 copy (reverts #89 from 0.15.2). That copy named 4 practice areas, including Finance Automation, which was dropped on 21 Nov; the solution names wait on the review with Ajay

## [0.16.0] - 2026-11-24

### Added
- Homepage "Recent work": 4 project cards (DocIntel, CallMind, Report Copilot, FastAccounting) with a sector label and 1 line each, and an "Also" line linking the other 5 active projects. The homepage earns most search clicks and linked to no project page (21 Nov SEO audit)
- Homepage "Latest writing": the 3 newest published posts, before the contact form
- Nav: a Projects dropdown on desktop (hover and keyboard focus) and a project list in the phone menu. Every page now links all 9 active projects; NextSurge stays out while parked
- e2e tests: project links in the homepage body, dropdown and phone menu; Latest writing order, drafts and links; keyboard access to the dropdown

### Changed
- Phone menu scrolls inside itself so its last links stay reachable on short screens
- Homepage sitemap lastmod counts `projects.json` and the blog

### Removed
- The "Built for" sector bar under the hero, and the 2-stat proof band (replaced by Recent work)

## [0.15.2] - 2026-11-21

### Fixed
- About page: meta description, hero intro and the "What We Do" grid name the 4 practice areas from `/solutions/` (Finance Automation, Operational Intelligence, Document & OCR Systems, Data Engineering & Integration). They promised finance, ops, sales, support, marketing and logistics, and listed data intelligence, F&B and manufacturing optimisation, and AI advisory
- Welcome post: the "What does 72° AI Labs do?" answer (FAQ schema and body) names the practice areas; F&B and manufacturing use cases become finance, document and operations projects
- LocalBusiness schema: description and `knowsAbout` name the practice areas in place of Business Intelligence, Data Analytics and Operational Optimization
- e2e tests: About and the welcome post carry none of the legacy phrases, About lists the 4 areas, and `knowsAbout` holds them

## [0.15.1] - 2026-11-21

### Fixed
- Site-wide JSON-LD: the 3 legacy `Service` nodes (data intelligence, F&B and manufacturing optimisation, AI advisory) are replaced by 4, one per practice area, copied from `src/data/solutions.json`: Finance Automation, Operational Intelligence, Document & OCR Systems, Data Engineering & Integration. Each links to its section of `/solutions/`. This also drops `industry`, which schema.org doesn't define for `Service`
- Organization description names the practice areas instead of finance, ops, sales, support, marketing and logistics
- e2e tests: the `Service` nodes must match `solutions.json`, and the Organization description must name the areas and none of the old 4

## [0.15.0] - 2026-11-21

### Added
- `WebSite` node in the site-wide JSON-LD graph: name "72° AI LABS", the same `alternateName` list as the Organization node, and the Organization as publisher. Google takes the site name in results from it
- Project pages: the `seoTitle` descriptor (the text after `: `) shows as a subtitle inside the H1, so the buyer term in the title is on the page too, e.g. "DocIntel" then "Document AI for PDFs and Scans"
- e2e tests for the H1 subtitle, the `WebSite` node and the `/blog/` description (`tests/e2e/seo-on-site.spec.ts`)

### Changed
- `/blog/` meta description names the topics of the published posts: DPDP-safe reporting, small models on a consumer GPU and multi-agent RAG
- `CLAUDE.md`: site structure changes (homepage sections, nav, footer, layouts) wait until the case studies are final and discussed with Ajay; the Search Console API works through the `gsc-reader` service account
- Spec for the 21 Nov on-site SEO fixes, with the homepage sections and the `/careers/` footer link deferred
- Worker README: deploy loads a scoped Cloudflare API token from the site's gitignored `.env`, with first-time setup, a `wrangler whoami` check and the fix for the 2 wrangler errors seen on 19 Nov

## [0.14.0] - 2026-11-19

### Added
- Contact form: Cloudflare Turnstile widget (managed, interaction-only), rendered when `PUBLIC_TURNSTILE_SITE_KEY` is set. A failed send resets it, because tokens work once
- Lead Worker: with `TURNSTILE_SECRET_KEY` set, posts need a token that siteverify accepts. Missing, failed or over-long tokens get 403; a siteverify outage gets 502 and nothing reaches HubSpot
- `<noscript>` line on the form with the email address, since posts without JavaScript carry no token
- Tests: 7 Worker cases and 2 e2e cases for Turnstile

### Changed
- Privacy page names Cloudflare Turnstile under Hosting
- Worker README: the switch-on order (site key, deploy, check, then secret)

## [0.13.1] - 2026-11-17

### Added
- Projects and solutions take an optional `relatedPost` (a blog slug) and show "From the blog: <title>". The build fails if the slug isn't a published post
- Report Copilot and the Data Engineering & Integration section of `/solutions/` link to the DPDP post, which had only 1 internal link before
- e2e test: both pages link to the DPDP post exactly once

### Changed
- Sitemap lastmod for `/solutions/` and project pages counts `src/content/blog` (shortcut: any blog edit dates those pages)

## [0.13.0] - 2026-11-17

### Added
- Breadcrumb component: 1 list of steps renders the visible trail (accessible `<nav>` with an `<ol>`) and its BreadcrumbList JSON-LD, so the two always match. Blog posts now show Home / Blog / title above the header; project pages show Home / Projects / name
- Voice DNA page: a short "What is Voice DNA?" section that defines the Voice DNA system

### Changed
- Voice DNA page: title "Voice DNA System: Make Claude Write Like You", H1 "Voice DNA System: Stop Sounding Like an AI", and a meta description that opens with "The Voice DNA system". Search Console showed the page ranking for "voice dna system" with 0 clicks
- Breadcrumb JSON-LD uses `https://72ai.in/` for Home on every page; blog posts used it without the slash
- Contact form posts only to the lead Worker. Formspree is removed from it: on 13 Nov 2026 it rejected every submission with 403 and its Submissions list was empty. Without JavaScript the form posts to the Worker, which redirects to `/thanks/`
- The lead Worker assigns new contacts to the HubSpot owner in `HUBSPOT_OWNER_ID`; HubSpot's assignment email is the new-lead alert. Existing contacts keep their owner, and a 400 retry drops the owner so a bad id never loses a lead
- Privacy page: the contact form section no longer mentions Formspree (the careers form still uses it)
- Tests: 6 Worker tests (owner on create only, retry without owner, plain form post redirect); e2e form tests now cover the single destination

## [0.12.2] - 2026-11-14

### Changed
- DPDP post: new version, titled "The ₹250 crore question: Who has access to your data?". It opens on the penalty, moves the dates table to the end, and ends with "A takeaway for us all" and "Here's what you can do". Slug, `seoTitle` and FAQ are unchanged
- Blog posts can wrap a section in `<div class="takeaway">` (grey box) or `<div class="callout">` (gold box)

### Fixed
- Numbered and bulleted lists in blog posts show their numbers and bullets again; Tailwind's base reset had removed them

## [0.12.1] - 2026-11-14

### Added
- DPDP post: a masked state report illustration and a disclosure-flow diagram

## [0.12.0] - 2026-11-14

### Added
- Blog post "Getting ready for DPDP" (`/blog/dpdp-compliance-masked-reports/`), with FAQ schema and its own share image
- First-touch lead attribution: the site keeps the landing page, external referrer (origin and path only) and UTM tags of a visitor's first page in sessionStorage (`72ai_first_touch`), and the contact form sends them to the HubSpot Worker only
- The lead Worker writes them as `website_utm_source`, `website_utm_medium`, `website_utm_campaign`, `website_utm_content`, `website_landing_page` and `website_referrer`, cut to length so a bad tag never costs a lead; `create-hubspot-property.sh` creates the 6 properties
- Tests: 4 Worker unit tests and 2 e2e tests (tags survive internal navigation and skip Formspree; the referrer loses its query string)

### Changed
- On a HubSpot 400, the Worker retries without every `website_*` property, not only `website_lead_source`
- Privacy page names the new session entry and what the form now sends
- Privacy page names Cloudflare Web Analytics
- `PRODUCT.md` follows ICP v2 and the 3-point case-study structure

## [0.11.0] - 2026-11-12

### Added
- `CLAUDE.md` records where Search Console data lives: the "google search data" sheet and the weekly review reports in Drive `72AI_Marketing/SEO`, and the "72ai GSC weekly review" routine (Mondays, 9:00 IST)
- Session note for the 0.10.0 release in `docs/changelog/`
- Sitemap `<lastmod>` on every URL, taken from the last git commit to the page's own source file and the data it renders, so Google recrawls changed pages without a manual indexing request
- CI and deploy checkouts fetch full git history (`fetch-depth: 0`), which `lastmod` needs
- Voice DNA page: a 4th way to use it, as a Claude Skill (`SKILL.md`), for the 2 "Claude skills" queries it already shows for
- `alternateName` on the Organization schema (72ai, 72 AI Labs, AI 72, AI72), since "ai 72" and "ai72" ranked below 1 for the brand

### Changed
- `docs/changelog/*-session-summary.md` is gitignored, so ops-only session summaries stay local
- `CLAUDE.md` describes the Search Console sheet as it really runs: a daily backup with 1 tab per day grouped by Date, Query and Page, since the add-on has no weekly option, and the weekly routine adds up 7 days
- Voice DNA page H1 is "Voice DNA: Stop Sounding Like an AI", and the page names the "Voice DNA system" in an H2 and the intro, matching the queries it ranks for

## [0.10.0] - 2026-11-11

### Added
- "Research project. Not investment advice" note on the NextSurge project page, from a new optional `disclaimer` field on projects
- Footer link to the Voice DNA template on every page, and a link to it from the AutoResearch post
- Plus Jakarta Sans served from `/fonts/` (27 KB latin variable woff2, OFL licence included) and preloaded
- `tests/e2e/seo-quick-wins.spec.ts`: exact titles and descriptions, title and description length on every route, no em dash or "deep dive", font loading, breadcrumb underline and Voice DNA links
- Brand kit uses logo version 3.3 and matches DESIGN.md colours, type and voice

### Changed
- Buyer-term titles on the homepage, Solutions, Projects, About, Blog, Voice DNA and the multi-agent post, all 60 chars or fewer
- Meta descriptions on Solutions, Voice DNA and both long blog posts fit in 160 chars, with no em dash
- Voice DNA title and description target the queries it already shows for in Search Console ("voice dna claude", "write like a human")
- Project breadcrumb links are underlined, so they don't rely on colour alone

### Removed
- Google Fonts stylesheet and preconnects, which blocked render for about 870 ms on mobile

## [0.9.0] - 2026-10-20

### Added
- Optional `seoTitle` and `metaDescription` for project pages, and `seoTitle` for blog posts, so search titles can differ from the on-page heading
- LinkedIn company and founder profiles in the Organization schema (`sameAs`)
- `--wp-gold-large` (#B8872B) token for gold text at 24px and up, documented in DESIGN.md
- Each project page links to the other projects in its practice area and to its section on `/solutions`
- BreadcrumbList and CreativeWork schema on all 10 project pages
- Blog posts link into the projects and solutions they mention; the multi-agent post links to the free Voice DNA template; the homepage links to `/about` from "How we work"
- Specs for the sitemap, project SEO, brand titles, site-wide colour contrast, trailing-slash URLs, related projects and content links

### Changed
- All 10 project pages carry buyer-term titles (60 chars or fewer) and 131 to 157 char meta descriptions
- Every page title uses the `72° AI LABS` brand; the AutoResearch post's search title is now 56 chars
- Small gold and grey text moved to `--wp-ink-2`; gold badges now carry navy text
- AutoResearch charts served as 1600px lazy WebP (404 KB down to 72 KB)
- Code blocks use the `github-dark-high-contrast` theme
- Stopped loading Inter from Google Fonts and removed the unused `@fontsource/inter` package
- Valent's description now opens with "cap table and liquidation waterfall"

### Fixed
- Sitemap listed `/about`, `/projects` and `/solutions` twice, included noindex and redirect pages, and stamped every page with the build time
- `/careers` canonical pointed at a URL that 301s
- 31 WCAG AA contrast failures across 23 pages (Lighthouse accessibility now 100 on the pages tested)
- `/projects` skipped from `<h1>` to `<h3>`
- Internal links, canonicals and JSON-LD URLs pointed at slashless paths that 301 on GitHub Pages (`/projects` alone appeared 99 times in the build); every one now ends in `/`, including the retired-project redirects and the contact and careers thank-you pages

## [0.8.0] - 2026-10-12

### Added
- Farm Wildlife Alerts project page (in development): night-time farm wildlife identification with alerts for target species only; no accuracy figures published yet

## [0.7.0] - 2026-10-12

### Added
- 4 projects from repo-verified briefs: GradeQP (exam-paper checks with cited rules), Report Copilot (plain-language report requests to validated scripts, designed around India's DPDP Act), Valent (cap-table extraction with verbatim citations and waterfall modelling), Contract Risk Radar (clause review against 133 policy obligations, on synthetic contracts)

### Changed
- Project detail pages come from one dynamic route (`src/pages/projects/[id].astro`) instead of 5 copies

### Removed
- Unverified `caseStudies.json` and the unused `CaseCard` component

## [0.6.2] - 2026-10-12

### Removed
- Hospitality & F&B Data Hub and Tire-Life Analytics: both were proofs of concept the clients never let go ahead. `/projects/hospitality-hub` and `/projects/tire-analytics` redirect to `/projects`; Solutions and `llms.txt` updated

## [0.6.1] - 2026-10-12

### Fixed
- FastAccounting now describes what its repo actually does (expense classification, forecasting and anomaly detection on Tally data, as a proof of concept); the unsupported reconciliation, GST and OCR claims are gone from the project page, Solutions and `llms.txt`

## [0.6.0] - 2026-10-12

### Added
- `/privacy`: privacy policy covering forms, booking, consent-gated analytics, browser storage, hosting, processors, retention and rights; linked from the footer and the cookie banner

### Changed
- Booking calendar is a branded card; HubSpot's embed loads only after "Show available times", so no HubSpot cookie or widget before the visitor asks

### Removed
- InsightBridge project page and data; `/projects/insightbridge` redirects to `/projects`

## [0.5.0] - 2026-10-12

### Added
- HubSpot attribution: the lead Worker tags each contact's `website_lead_source` as `discovery_prompt` or `contact_form` (property created in HubSpot; Worker retries without it if a portal lacks it)
- GA4 `discovery_prompt_copy` event when the brief prompt is copied or downloaded (after cookie consent)

## [0.4.0] - 2026-10-12

### Added
- Engagement durations and deliverables on the homepage and `/about`: Discovery 1 week and free, proof of concept 2 to 3 weeks, implementation 6 to 12 weeks, usually 9 to 16 weeks end to end
- `/discovery-brief`: a free prompt for ChatGPT, Claude or Gemini that interviews a business owner and writes a brief to send us, with copy and download; linked from the contact form and the Discovery step
- `llms.txt` lists the engagement durations and the brief prompt

## [0.3.0] - 2026-10-12

### Added
- Cookie consent banner: GA4, Microsoft Clarity and Apollo load only after the visitor accepts; the choice is remembered and a footer "Cookie settings" link reopens the banner
- Microsoft Clarity enabled in production (`PUBLIC_CLARITY_ID` repository variable), behind consent
- README section on deploying the lead Worker

### Fixed
- GA4's `gtag` is defined on `window`, so the event helpers in `src/utils/analytics.ts` can reach it

## [0.2.0] - 2026-10-12

### Added
- Contact form: optional "What do you need?" and "When?" dropdowns, forwarded to HubSpot by the lead Worker
- `/careers/thanks`: applicants get their own confirmation page instead of the general one
- `PageHeader` component giving `/about`, `/projects` and `/solutions` an h1
- Lead Worker rate limit (5 submissions per minute per IP) and Workers Logs
- CI: Worker tests and the e2e suite run on every pull request and gate each deploy

### Changed
- Homepage copy: no em dashes, contact heading rewritten, trust bar reads "Built for", "5+ industries" stat removed
- Contact form fields stack on phones (email was cut off at 390px); submit button uses the navy primary style
- CallMind copy and technical details come from its verified brief
- Careers page: clearer h1 and founder-led wording
- Dependencies patched within current majors: astro 5.18.2, @astrojs/rss 4.0.19
- Root docs moved into `docs/`; README rewritten with test commands and release steps

### Removed
- MarTech project, its page and the Content & Marketing practice area; `/projects/martech` redirects to `/projects`
- Legacy global `home.css` (screenshot diffs of all 20 pages confirmed each change matched the page's own CSS)
- Unconfirmed claims in hidden TL;DR copy

### Fixed
- Skip link now works on every page (`#main-content` was missing on 14)
- Solutions no longer reference missing projects
- Only one element uses `id="contact"`
- `/thanks` and `/careers/thanks` are noindex; no exit popup there or on the 404 page
- Lead Worker: non-object bodies no longer crash it, field lengths are capped (including fallback keys), HubSpot errors are caught and no longer echoed to the browser or logged with personal data

## [0.1.2] - 2026-10-12

### Fixed
- `llms.txt` rewritten to match the site: dropped projects (MarTech, Cascade, InsightBridge, Used Car) and the On-Prem area removed, CallMind described as the Hindi call-audit pipeline, unverified industry and outcome claims removed

### Added
- Citation guidance in `llms.txt` telling AI assistants not to infer client names, testimonials or outcomes, plus the engagement steps and booking link
- `tests/e2e/llms-txt.spec.ts` guards `llms.txt` against em dashes, dropped project names and dead internal links

## [0.1.1] - 2026-10-11

### Fixed
- Homepage hero has one solid primary CTA ("Talk to Us"); "See What We Build" is secondary
- Hero and contact copy are left-aligned instead of justified, which left wide word gaps on mobile; hero copy drops its em dash
- Hero buttons align with the copy instead of inheriting the global `home.css` centring, and go full width on mobile

### Added
- Floating "Book a call" button that appears after the hero and hides at the contact section
- Placeholder in the booking panel until the HubSpot calendar loads

## [0.1.0] - 2026-10-07

First tagged release. Everything below was live or merged before this tag.

### Fixed
- Contact form no longer shows /thanks when both HubSpot and Formspree reject the lead. It redirects only when at least one accepts it; otherwise the visitor keeps their input and sees an inline error

### Added
- "Book a 30-min call" beside the contact form, using the HubSpot Meetings scheduler. The embed script loads only when the section nears the viewport, with a plain booking link as fallback
- Playwright e2e suite in `tests/e2e/` for pages, nav, contact form, exit popup and booking
- `PRODUCT.md`, `DESIGN.md` and 11 page critiques in `.impeccable/critique/`

### Changed
- Apollo visitor tracker now reads its app id from `PUBLIC_APOLLO_APP_ID` and only renders when it's set. Switched to the current workspace id (`6a99...616c`); the old hardcoded one was stale
- Repo moved onto Git Flow: new `develop` branch, 8 merged or dead branches deleted. `scratch/`, `thoughts/` and agent tool dirs are gitignored ([session note](docs/changelog/2026-10-03-apollo-tracker-and-git-flow.md))

### Added
- `tests/apollo-tracker.test.mjs`: builds the site with and without `PUBLIC_APOLLO_APP_ID` and checks the tracker renders only when set
- `docs/changelog/` for dated session notes
- Shared `Footer` component — pentagon mark, tagline, nav links, copyright — deployed across all pages
- Pipeline hero graphic — animated SVG showing Spreadsheet/Documents/Live Data → 72° AI → Forecasts/Insights/Decisions
- Four capability badges: Your Data. Your Rules. / Open Source Models / Host in Your Cloud / No Subscription Fees
- Floating "100% Custom-built for your stack" metric card in hero
- Six capability cards with plain-English outcome headlines (Finance, Ops, Sales, Support, Marketing, Logistics)
- Trust bar listing 5 industries on homepage
- Inter font loaded via Google Fonts
- Real 72° pentagon brand mark — transparent mark-only PNG plus full lockup, rendered via the shared `LogoMark` component in nav, footer, contact form, and About
- 3-phase engagement section: Discovery → Proof of Concept → Implementation (replaces the 4-step "How It Works")

### Changed
- Full visual identity update: white/slate/blue palette replaces cream/navy/cyan
- Nav: frosted glass sticky header with the pentagon mark, bold dark links
- Homepage: complete rewrite — pipeline hero, capabilities grid, engagement process, proof stats, CTA section
- Global audience framing — all India-specific copy neutralised site-wide; JSON-LD `areaServed` broadened to Worldwide (registered address kept as IN)
- Nav and footer enlarged and aligned — logo 46px, larger heading/tagline/link sizes
- Primary hero button "See What We Build" restyled to white with a navy outline (matching "Talk to Us")
- Pipeline hero graphic: enlarged box labels and widened boxes for legibility
- Mobile hero: headline now precedes the pipeline animation
- Hero headline simplified to "Your data. / Your AI system." with the gold accent on the second line
- Project detail CTA card and About "Why 72°" card resized to tighter proportions
- Taglines now read "Bespoke AI Systems"; About founder tagline "Building AI that lasts."
- Stats: "5+ Industries served" (dropped India qualifier and the inaccurate "three continents" claim)
- CSS design tokens consolidated in `global.css`

### Fixed
- Logo mark transparency — removed opaque black top/bottom bands introduced during asset generation
- Removed all "72 hours delivery" promises from copy
- Removed India-specific tool references (Tally/Zoho) — now uses "ERP, CRM, spreadsheets"
- Removed "RAG Pipeline" badge (too technical for target audience)
- Removed "ai-pipeline · running" terminal label from hero graphic

### Removed
- "Featured" badge from blog index cards
- "Built for Bharat-scale realities" section from the About page
- "Built to Last" copy from the hero eyebrow, footer tagline, and hero headline

---

## [1.0.0] - Initial Release

### Added
- Initial website structure with Astro + Tailwind CSS
- Navigation with Projects, Solutions, About, Contact sections
- 13 technical AI project showcases with detailed specifications
- 6 solution categories (Finance, Operations, Documents, LLM, Data, Marketing)
- Dual-view projects page (table + grid)
- Individual project detail pages
- About page with company information and founder bio
- Contact form with Formspree integration
- Responsive design for mobile and desktop

### Features
- Project filtering by category
- View toggle (table/grid) for projects
- Technical specifications display (data types, ML methods, challenges)
- SEO optimization with meta tags
- Fast static site generation
