import { test, expect } from './fixtures';
import { builtRoutes } from './routes';

// The floating WhatsApp bubble sits on every page and opens a chat with Mandar
// with a short message typed in.
const HREF = `https://wa.me/919819715970?text=${encodeURIComponent("Hi Mandar, I found 72ai.in and want to talk about an AI project.")}`;

test('every page has the WhatsApp bubble, opening the chat in a new tab', async ({ page }) => {
  for (const route of builtRoutes()) {
    await page.goto(route);
    const link = page.getByRole('link', { name: 'Chat with 72° AI LABS on WhatsApp' });
    await expect(link, route).toBeVisible();
    await expect(link, route).toHaveAttribute('href', HREF);
    await expect(link, route).toHaveAttribute('target', '_blank');
    await expect(link, route).toHaveAttribute('rel', /noopener/);
  }
});

test('a WhatsApp click is tracked when analytics is running', async ({ page, context }) => {
  // Stand in for gtag, which only loads after consent
  await page.addInitScript(() => {
    (window as any).__events = [];
    Object.defineProperty(window, 'gtag', {
      configurable: true,
      get: () => (...args: unknown[]) => (window as any).__events.push(args),
      set: () => {},
    });
  });
  // The fixture answers outside requests with an empty 204, which Chromium treats as
  // "no navigation" and so never opens the new tab. Give wa.me a real page instead.
  await context.route('https://wa.me/**', (route) => route.fulfill({ status: 200, contentType: 'text/html', body: 'ok' }));
  await page.goto('/');
  const popup = context.waitForEvent('page');
  await page.getByRole('link', { name: 'Chat with 72° AI LABS on WhatsApp' }).click();
  expect((await popup).url()).toBe(HREF);
  const events = await page.evaluate(() => (window as any).__events);
  expect(events).toContainEqual(['event', 'whatsapp_click', { action: 'open_whatsapp' }]);
});

test('the floating Book a call button sits clear of the WhatsApp bubble', async ({ page }) => {
  await page.goto('/');
  // Book a call shows once the hero has scrolled away
  await page.locator('#how-it-works, section').nth(2).scrollIntoViewIfNeeded();
  const fab = page.locator('#book-call-fab');
  await expect(fab).toBeVisible();
  const a = (await fab.boundingBox())!;
  const b = (await page.getByRole('link', { name: 'Chat with 72° AI LABS on WhatsApp' }).boundingBox())!;
  const overlap = a.x < b.x + b.width && b.x < a.x + a.width && a.y < b.y + b.height && b.y < a.y + a.height;
  expect(overlap).toBe(false);
});
