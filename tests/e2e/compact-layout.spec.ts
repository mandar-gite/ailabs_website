import { test, expect } from './fixtures';

// The compact Home layout (DESIGN.md): 700-weight section headers at 30px or less,
// 40px or less of vertical padding per section, and 1 to 2 sentences per step.
test('home sections use the compact rhythm and lighter headers', async ({ page }) => {
  await page.goto('/');
  for (const sel of ['.capabilities', '.process', '.recent-work', '.latest-writing', '.cta-section']) {
    const s = await page.locator(sel).evaluate((el) => {
      const c = getComputedStyle(el);
      return { top: parseFloat(c.paddingTop), bottom: parseFloat(c.paddingBottom) };
    });
    expect(s.top, sel).toBeLessThanOrEqual(40);
    expect(s.bottom, sel).toBeLessThanOrEqual(40);
  }
  // Every section header, including Recent work and Latest writing, shares one style
  for (const h2 of await page.locator('.section-header h2, .section-head-row h2').all()) {
    await expect(h2).toHaveCSS('font-weight', '700');
    await expect(h2).toHaveCSS('text-wrap', /balance/);
    expect(parseFloat(await h2.evaluate((el) => getComputedStyle(el).fontSize))).toBeLessThanOrEqual(30);
  }
  await expect(page.locator('.cta-text h2 br')).toHaveCount(0);

  // Icon beside the title, and 2-line card text in Recent work and Latest writing
  await expect(page.locator('.cap-card .cap-head .cap-icon + h3')).toHaveCount(5);
  for (const p of await page.locator('.work-card p, .post-card p').all()) {
    await expect(p).toHaveCSS('-webkit-line-clamp', '2');
  }

  const steps = await page.locator('.step-body > p:not(.step-get)').allTextContents();
  expect(steps).toHaveLength(3);
  for (const t of steps) expect(t.split(/\.\s/).length, t).toBeLessThanOrEqual(2);
});

// Sitewide chrome: a 64px nav bar and a short footer, with the copyright and its 2 links
// on 1 line on desktop
test('nav and footer use the compact chrome', async ({ page }, testInfo) => {
  await page.goto('/about/');
  expect(Math.round((await page.locator('.nav-inner').boundingBox())!.height)).toBeLessThanOrEqual(64);
  const footer = page.locator('.site-footer');
  const pad = await footer.evaluate((el) => parseFloat(getComputedStyle(el).paddingTop));
  expect(pad).toBeLessThanOrEqual(28);
  if (testInfo.project.name === 'desktop') {
    const mids = await footer.locator('.footer-bottom > :visible').evaluateAll((els) =>
      els.map((e) => { const r = e.getBoundingClientRect(); return r.top + r.height / 2; }));
    expect(Math.max(...mids) - Math.min(...mids)).toBeLessThan(10);
  }
});

test('projects page cards start inside the first screen and line up with the nav', async ({ page }) => {
  await page.goto('/projects/');
  const grid = (await page.locator('#projects-grid').boundingBox())!;
  expect(grid.y).toBeLessThanOrEqual(400);
  const h1 = (await page.locator('h1').boundingBox())!;
  const logo = (await page.locator('.nav-logo').boundingBox())!;
  if (page.viewportSize()!.width >= 1024) expect(Math.abs(h1.x - logo.x)).toBeLessThanOrEqual(2);
});

// Project pages: a small visible breadcrumb (Google wants schema to match visible content),
// then 1 descending type scale (title > section > subtitle > tagline)
test('project page opens on its title with a descending type scale', async ({ page }) => {
  await page.goto('/projects/callmind/');
  await expect(page.locator('.breadcrumb')).toBeVisible();
  const px = (sel: string) => page.locator(sel).first().evaluate((el) => parseFloat(getComputedStyle(el).fontSize));
  const [title, section, sub, tagline, body] = await Promise.all(
    ['.project-title', '.section-heading', '.project-title-sub', '.project-tagline', '.project-description'].map(px),
  );
  expect(title).toBeLessThanOrEqual(36);
  expect(title).toBeGreaterThan(section);
  expect(section).toBeGreaterThan(sub);
  expect(sub).toBeGreaterThan(tagline);
  expect(tagline).toBe(body);
  expect((await page.locator('.project-title').boundingBox())!.y).toBeLessThanOrEqual(190);
});

// Case study pages: a small visible breadcrumb with its schema, a 30px-or-smaller title and 16px body text
test('case study page opens on its title at the compact sizes', async ({ page, request }) => {
  await page.goto('/case-studies/leapbuddy/');
  await expect(page.locator('.breadcrumb')).toBeVisible();
  const px = (sel: string) => page.locator(sel).first().evaluate((el) => parseFloat(getComputedStyle(el).fontSize));
  const [title, h2, body] = await Promise.all(['.case-title', '.post-content h2', '.post-content p'].map(px));
  expect(title).toBeLessThanOrEqual(30);
  expect(title).toBeGreaterThan(h2);
  expect(h2).toBeGreaterThan(body);
  expect(body).toBe(16);
  expect(await (await request.get('/case-studies/leapbuddy/')).text()).toContain('BreadcrumbList');
});

// The About title sits on a navy band, so it must be white to be readable
test('About page title is visible on its navy band', async ({ page }) => {
  await page.goto('/about/');
  await expect(page.locator('.about-hero h1')).toHaveCSS('color', 'rgb(255, 255, 255)');
});

// Solutions ends with a problem-first ask, not a generic "Discuss Your Needs"
test('Solutions CTA asks for the problem', async ({ page }) => {
  await page.goto('/solutions/');
  const cta = page.locator('.cta-box');
  await expect(cta.locator('h3')).toHaveText("Don't see your problem here?");
  await expect(cta.getByRole('link', { name: 'Tell us the problem' })).toHaveAttribute('href', '/#contact');
  await expect(page.locator('main')).not.toContainText('Discuss Your Needs');
});

// Every page ends with the same problem-first ask
test('project, case study and blog pages end with the problem-first ask', async ({ page }) => {
  for (const path of ['/projects/callmind/', '/case-studies/leapbuddy/', '/blog/ai-contract-review/']) {
    await page.goto(path);
    await expect(page.getByRole('link', { name: 'Tell us the problem' }), path).toHaveAttribute('href', '/#contact');
    await expect(page.locator('main'), path).not.toContainText('Get in Touch');
  }
  await page.goto('/projects/callmind/');
  await expect(page.locator('.cta-card h3')).toHaveText('Have a problem like this one?');
});

// About: no double padding between What We Do and the founder block (both white)
test('About founder block sits close to the section above it', async ({ page }) => {
  await page.goto('/about/');
  const lastService = (await page.locator('.services-section .service-item').last().boundingBox())!;
  const founder = (await page.locator('.founder-card').boundingBox())!;
  expect(founder.y - (lastService.y + lastService.height)).toBeLessThanOrEqual(48);
});

// About "What We Do": 1 compact row per group, with its icon and the project count from solutions.json
test('About What We Do is a compact list with icons and project counts', async ({ page }) => {
  await page.goto('/about/');
  const rows = page.locator('.services-list .service-item');
  await expect(rows).toHaveCount(5);
  await expect(rows.locator('svg')).toHaveCount(5);
  await expect(rows.filter({ hasText: 'Document Intelligence' }).locator('.service-count')).toHaveText('4 projects');
  await expect(rows.filter({ hasText: 'Call & Voice Analytics' }).locator('.service-count')).toHaveText('1 project');
  // the old cards were about 160px; a row stays under 100px even when a long name wraps on phones
  for (const r of await rows.all()) expect((await r.boundingBox())!.height).toBeLessThan(100);
});
