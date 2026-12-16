# 16 Dec 2026: compact layout across the site, problem-first CTAs, About fixes

All on `feature/compact-layout` (16 commits from `b202fc9` to `9218daa`, pushed). There's no PR into `develop` yet and nothing is live. `CHANGELOG.md` `[Unreleased]` carries each change in buyer terms.

## Home spacing (`acc6c67`)

- Every section drops to 40px of vertical padding (32px on phones), from 80px.
- Section headers go to 30px at most, with balanced line breaks. Recent work and Latest writing now share that style, so "Recent work" stays on 1 line on phones.
- The header-to-content gap goes from 40px to 20px. Cards get 18px padding and 14 to 16px gaps.
- The contact heading loses its forced `<br/>`.
- Desktop Home goes from 4,555px to 3,816px, and phone from 7,894px to 7,123px.

## Nav, footer and page headers (`75f55bc`)

- Nav bar: 76px to 64px, on every page.
- Footer: 264px to 179px on desktop, and 425px to 328px on phones. The copyright and its 2 links now sit on 1 line.
- `PageHeader.astro` titles drop to 36px. The "Projects" label is gone, along with the component's unused eyebrow option.
- The projects index moves to the 1200px column, so its title lines up with the logo. Its first card starts at 308px, up from 416px.
- About 80 lines of footer CSS in `src/pages/index.astro` styled nothing (scoped styles can't reach the Footer component). They're deleted.

## Project and case study pages (`01119fa`, `054958e`, `1386c41`)

- Project pages follow 1 descending type scale: title 36px, sections 22px, subtitle 18px, body 16px, lists 15px, badge 12px. Before, the phone tagline (20px) was larger than the subtitle (18px).
- Case studies: title 44px to 30px, sections 28px to 22px, body 18px to 16px.
- The breadcrumb came out, then went back in at 13px with 12px below it, because Google wants BreadcrumbList schema to match a visible trail.
- CallMind goes from 2,373px to about 1,770px, and LeapBuddy from 2,841px to about 2,110px.

## Copy (`e257d4a`, `0ecd6c0`)

- Solutions: "Need a custom solution? ... [Discuss Your Needs]" becomes "Don't see your problem here? Tell us what's slow, costly or error-prone in your business. On a 30-minute call we'll tell you if AI can fix it, and what it would take. [Tell us the problem]".
- Project pages end with "Have a problem like this one?" and the same line. Case studies and blog posts swap "Get in Touch" for "Tell us the problem".
- Ajay hasn't reviewed this copy yet.

## About page (`a5da4f9`, `0ecd6c0`, `1738835`)

- The title "About 72° AI LABS" was navy on the navy band. It's white now.
- Sections drop to 40px padding. The founder block loses its top padding, because it shares the white band with What We Do, so the gap between them goes from 192px to 40px.
- What We Do: 5 tall arrow-and-name cards become a 2-column list of rows with each group's icon and project count. The icons moved to `src/data/solutionIcons.ts`, shared with the Home cards.
- The page goes from 2,847px to 2,253px.

## Sitemap dates (`9218daa`)

- Restyling `src/pages/projects/[id].astro` re-dated all 17 project pages at once, 3 times in this session. Each page now dates only from its own project entry, solution group, related post and case study. The `NO_CONTENT_COMMITS` list is back to its 1 original entry.
- Limit: a genuine content change to the template (a new section on every project page) won't move the dates. The code comment says so.

## Tests

- `tests/e2e/compact-layout.spec.ts` grows from 1 test to 10: Home rhythm, nav and footer, projects index, project type scale, case study sizes, About title colour, About gap, What We Do list, Solutions CTA, and the problem-first ask on 3 page types.
- Updated: `nav-footer-resources.spec.ts` (no Projects label), `project-seo.spec.ts`, `seo-quick-wins.spec.ts` (the breadcrumb underline test now uses a blog post), `solution-groups.spec.ts` and `sitemap.spec.ts`.
- Full suite: 476 pass, 4 fail, 14 skipped. The 4 failures are older than this branch: the consent tracker test and the Turnstile site-key test, on desktop and mobile. Both need build-time keys this machine doesn't have.

## Pending

- Founder copy ("Who's behind this"): Ajay is writing it. A brand review of the current text found an em dash, a negation sentence, and claims no project backs (pricing, inventory planning, marketing cycles).
- The homepage "See who's behind it" link points at the top of `/about/`, but the founder block is the last section. Add `id="founder"` once the new copy lands.
- On phones the WhatsApp button covers the end of the footer copyright line when the page is scrolled to the bottom.
- The "About the Project" text on project pages runs about 1,100px wide on desktop.
