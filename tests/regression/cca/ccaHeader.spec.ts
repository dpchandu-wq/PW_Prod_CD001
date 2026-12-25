import { expect, test } from '../fixtures';

test(
  'CCA header shows branding and navigation',
  { tag: '@regression' },
  async ({ page, ccaHeaderPage }) => {
    await page.goto('/edio/');

    await expect(ccaHeaderPage.enrollmentAnnouncement).toContainText('Enrolling Now for');
    await expect(ccaHeaderPage.ccaHomeLogo).toBeVisible();
    await expect(ccaHeaderPage.purpleStarSchoolBadge).toBeVisible();
    await expect(ccaHeaderPage.requestInfoButton).toBeVisible();
    await expect(ccaHeaderPage.enrollButton).toBeVisible();

    await ccaHeaderPage.openMainMenu();

    for (const name of [
      'About CCA',
      'Academics',
      'Enrollment',
      'School Life & Community',
      'Contact Us',
      'Blog',
      'Login',
    ]) {
      await expect(ccaHeaderPage.getMenuLink(name)).toBeVisible();
    }
  },
);
