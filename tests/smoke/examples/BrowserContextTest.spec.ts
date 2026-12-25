import { expect, test } from '@playwright/test';

const browserContextUrl = process.env.GOOGLE_URL ?? 'https://www.google.com/';

test('Browser context options', { tag: '@smoke' }, async ({ browser, browserName }) => {
  const context = await browser.newContext({
    permissions:
      browserName === 'firefox'
        ? ['notifications', 'geolocation']
        : ['notifications', 'geolocation', 'microphone'],
    timezoneId: 'Asia/Kolkata',
    viewport: {
      width: 1280,
      height: 720,
    },
    ignoreHTTPSErrors: true,
    locale: 'en-IN',
  });

  try {
    const page = await context.newPage();
    await page.goto(browserContextUrl, {
      waitUntil: 'domcontentloaded',
      timeout: 30_000,
    });
    await expect(page).toHaveURL(/google\.com/);
  } finally {
    await context.close();
  }
});
