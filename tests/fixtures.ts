import { test as base, expect } from '@playwright/test';
import { CcaHeaderPage } from '../pages/CcaHeaderPage';
import { SuccessStoriesPage } from '../pages/SuccessStoriesPage';

type CcaFixtures = {
  ccaHeaderPage: CcaHeaderPage;
  successStoriesPage: SuccessStoriesPage;
};

export const test = base.extend<CcaFixtures>({
  ccaHeaderPage: async ({ page }, use) => {
    await use(new CcaHeaderPage(page));
  },
  successStoriesPage: async ({ page }, use) => {
    await use(new SuccessStoriesPage(page));
  },
});

export { expect };
