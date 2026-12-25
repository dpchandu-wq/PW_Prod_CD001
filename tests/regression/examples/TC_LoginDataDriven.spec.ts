import { expect, test } from '@playwright/test';
import { LoginPage } from '../../../pages/examples/LoginPage';

type LoginScenario =
  | {
      name: string;
      username: string;
      password: string;
      expectedUrl: RegExp;
    }
  | {
      name: string;
      username: string;
      password: string;
      expectedError: RegExp;
    };

const loginScenarios: LoginScenario[] = [
  {
    name: 'valid credentials',
    username: 'standard_user',
    password: 'secret_sauce',
    expectedUrl: /inventory\.html$/,
  },
  {
    name: 'invalid username',
    username: 'invalid_user',
    password: 'secret_sauce',
    expectedError: /Username and password do not match/,
  },
  {
    name: 'invalid password',
    username: 'standard_user',
    password: 'wrong_password',
    expectedError: /Username and password do not match/,
  },
];

for (const scenario of loginScenarios) {
  test(`login with ${scenario.name}`, { tag: '@regression' }, async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();
    await loginPage.login(scenario.username, scenario.password);

    if ('expectedUrl' in scenario) {
      await expect(page).toHaveURL(scenario.expectedUrl);
      await expect(loginPage.productsHeading).toBeVisible();
    } else {
      await expect(loginPage.errorMessage).toContainText(scenario.expectedError);
    }
  });
}
