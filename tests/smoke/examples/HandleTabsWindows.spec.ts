import { expect, test } from '@playwright/test';

const tabWindowPracticeUrl = process.env.TAB_WINDOW_PRACTICE_URL ?? 'https://sdetqa.vercel.app/autoplay';

test('handle new tab', { tag: '@smoke' }, async ({ context }) => {
  const page = await context.newPage();
  await page.goto(tabWindowPracticeUrl);

  const [, newPage] = await Promise.all([
    page.getByRole('button', { name: 'New Tab' }).click(),
    context.waitForEvent('page'),
  ]);

  await expect(newPage).toHaveURL(/playwright.dev/);
});

test('handle new window', { tag: '@smoke' }, async ({ context }) => {
  const page = await context.newPage();
  await page.goto(tabWindowPracticeUrl);

  const [, newPage] = await Promise.all([
    page.getByRole('button', { name: 'New Window' }).click(),
    context.waitForEvent('page'),
  ]);

  await expect(newPage).toHaveURL(/playwright.dev/);
});
