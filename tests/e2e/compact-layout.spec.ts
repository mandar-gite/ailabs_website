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
