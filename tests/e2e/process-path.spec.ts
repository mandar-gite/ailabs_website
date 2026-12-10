import type { Page } from '@playwright/test';
import { test, expect } from './fixtures';

// "How we work": a gold line draws between the 3 step discs as the section scrolls
// past, and each disc lights when the line reaches it. Desktop draws a row, phone a column.

const state = (page: Page) =>
  page.evaluate(() => {
    const track = document.querySelector<HTMLElement>('.process .steps-track')!;
    const m = new DOMMatrix(getComputedStyle(track.querySelector('.steps-fill')!).transform);
    const axis = track.dataset.axis ?? null;
    return {
      axis,
      fill: axis === 'y' ? m.d : m.a,
      lit: [...document.querySelectorAll('.process .step')].map((s) => s.classList.contains('is-lit')),
      drawing: document.querySelector('.process')!.classList.contains('is-drawing'),
    };
  });

// Scrolls so the centre of disc i sits at fraction f of the viewport height.
const placeDisc = (page: Page, i: number, f: number) =>
  page.evaluate(([i, f]) => {
    const r = document.querySelectorAll('.process .step-num')[i].getBoundingClientRect();
    window.scrollBy(0, r.top + r.height / 2 - innerHeight * f);
  }, [i, f] as const);

test('the line starts undrawn at the top of the page', async ({ page }) => {
  await page.goto('/');
  await expect.poll(async () => (await state(page)).axis).not.toBeNull();
  const s = await state(page);
  expect(s.drawing).toBe(true);
  expect(s.fill).toBeLessThan(0.05);
  expect(s.lit[2]).toBe(false);
});

test('halfway through, the line is part drawn and only the first discs are lit', async ({ page }, info) => {
  await page.goto('/');
  await expect.poll(async () => (await state(page)).axis).not.toBeNull();
  const { axis } = await state(page);
  expect(axis).toBe(info.project.name === 'mobile' ? 'y' : 'x');
  // Row: first disc at 60% puts progress near 0.5. Column: disc 02 just below the 60% tip.
  if (axis === 'x') await placeDisc(page, 0, 0.6);
  else await placeDisc(page, 1, 0.68);
  await expect.poll(async () => (await state(page)).fill).toBeGreaterThan(0.05);
  const s = await state(page);
  expect(s.fill).toBeLessThan(0.95);
  expect(s.lit[0]).toBe(true);
  expect(s.lit[2]).toBe(false);
});

test('disc 03 lights while it is still on screen', async ({ page }) => {
  await page.goto('/');
  await expect.poll(async () => (await state(page)).axis).not.toBeNull();
  await placeDisc(page, 2, 0.3);
  await expect.poll(async () => (await state(page)).lit[2]).toBe(true);
  const box = (await page.locator('.process .step-num').nth(2).boundingBox())!;
  const vh = page.viewportSize()!.height;
  expect(box.y).toBeGreaterThanOrEqual(0);
  expect(box.y + box.height).toBeLessThanOrEqual(vh);
});

test('past the section, the line is full and every disc is lit', async ({ page }) => {
  await page.goto('/');
  await expect.poll(async () => (await state(page)).axis).not.toBeNull();
  await page.locator('section#contact').scrollIntoViewIfNeeded();
  await expect.poll(async () => (await state(page)).fill).toBe(1);
  expect((await state(page)).lit).toEqual([true, true, true]);
});

test('with reduced motion the line is drawn in full from the start', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await expect.poll(async () => (await state(page)).fill).toBe(1);
  expect((await state(page)).lit).toEqual([true, true, true]);
});

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false });

  test('the steps look as before: no line, every disc navy', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('.process .steps-track')).toBeHidden();
    const bgs = await page.locator('.process .step-num').evaluateAll((els) => els.map((e) => getComputedStyle(e).backgroundColor));
    expect(bgs).toEqual(Array(3).fill('rgb(12, 26, 63)'));
  });
});
