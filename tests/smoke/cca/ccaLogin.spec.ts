import { expect, test } from '@playwright/test';

test(
  'CCA login pages open in separate browser contexts',
  { tag: '@smoke' },
  async ({ browser }) => {
    test.setTimeout(60_000);
    const firstContext = await browser.newContext();
    const secondContext = await browser.newContext();

    try {
      const ccaPage = await firstContext.newPage();
      const edioLoginPage = await firstContext.newPage();
      const googlePage = await secondContext.newPage();
      const secondEdioLoginPage = await secondContext.newPage();

      await ccaPage.goto(`${process.env.CCA_BASE_URL ?? 'https://ccaeducate.me'}/edio/`, {
        waitUntil: 'domcontentloaded',
        timeout: 45_000,
      });
      await edioLoginPage.goto(process.env.EDIO_LOGIN_URL ?? 'https://www.myedio.com/login/', {
        waitUntil: 'domcontentloaded',
        timeout: 45_000,
      });
      await googlePage.goto(process.env.GOOGLE_URL ?? 'https://www.google.com/', {
        waitUntil: 'domcontentloaded',
        timeout: 45_000,
      });
      await secondEdioLoginPage.goto(process.env.EDIO_LOGIN_URL ?? 'https://www.myedio.com/login/', {
        waitUntil: 'domcontentloaded',
        timeout: 45_000,
      });

      await expect(ccaPage).toHaveURL(/ccaeducate\.me\/edio/);
      await expect(edioLoginPage).toHaveURL(/myedio\.com\/login/);
      await expect(googlePage).toHaveURL(/google\.com/);
      await expect(secondEdioLoginPage).toHaveURL(/myedio\.com\/login/);
    } finally {
      await Promise.all([firstContext.close(), secondContext.close()]);
    }
  },
);
