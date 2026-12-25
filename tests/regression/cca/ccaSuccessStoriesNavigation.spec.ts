import { expect, test } from '../fixtures';

test(
  'navigate to Success Stories from the CCA main menu',
  { tag: '@regression' },
  async ({ page, ccaHeaderPage, successStoriesPage }) => {
    // Block location access so the browser does not show a permission prompt.
    await page.context().grantPermissions([], {
      origin: process.env.CCA_BASE_URL ?? 'https://ccaeducate.me',
    });

    // Open the page that contains the CCA main menu.
    await page.goto('/how-to-enroll/');

    // Open the main menu and reveal the About CCA submenu.
    await ccaHeaderPage.openMainMenu();
    await ccaHeaderPage.expandMenuSection('About CCA');

    // Select Success Stories and verify that its page loaded.
    const successStoriesLink = ccaHeaderPage.getMenuLink(/Success Stories/i);
    await expect(successStoriesLink).toBeVisible();
    await successStoriesLink.click();

    await successStoriesPage.expectLoaded();
  },
);
