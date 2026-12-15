import { test, expect } from './fixtures';

// The compact Home layout (DESIGN.md): 700-weight section headers at 36px or less,
// 80px or less of vertical padding per primary section, and 1 to 2 sentences per step.
test('home sections use the compact rhythm and lighter headers', async ({ page }) => {
  await page.goto('/');
  for (const sel of ['.capabilities', '.process', '.cta-section']) {
    const s = await page.locator(sel).evaluate((el) => {
      const c = getComputedStyle(el);
      return { top: parseFloat(c.paddingTop), bottom: parseFloat(c.paddingBottom) };
    });
    expect(s.top, sel).toBeLessThanOrEqual(80);
    expect(s.bottom, sel).toBeLessThanOrEqual(80);
  }
  const h2 = page.locator('.section-header h2').first();
  await expect(h2).toHaveCSS('font-weight', '700');
  expect(parseFloat(await h2.evaluate((el) => getComputedStyle(el).fontSize))).toBeLessThanOrEqual(36);

  const steps = await page.locator('.step-body > p:not(.step-get)').allTextContents();
  expect(steps).toHaveLength(3);
  for (const t of steps) expect(t.split(/\.\s/).length, t).toBeLessThanOrEqual(2);
});
