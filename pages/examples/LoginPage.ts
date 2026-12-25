import type { Locator, Page } from '@playwright/test';

export class LoginPage {
  constructor(private readonly page: Page) {}

  get usernameInput(): Locator {
    return this.page.getByPlaceholder('Username');
  }

  get passwordInput(): Locator {
    return this.page.getByPlaceholder('Password');
  }

  get loginButton(): Locator {
    return this.page.getByRole('button', { name: 'Login' });
  }

  get errorMessage(): Locator {
    return this.page.locator('[data-test="error"]');
  }

  get productsHeading(): Locator {
    return this.page.locator('[data-test="title"]');
  }

  async goto(): Promise<void> {
    await this.page.goto(process.env.SAUCE_DEMO_URL ?? 'https://www.saucedemo.com/', {
      waitUntil: 'domcontentloaded',
    });
  }

  async login(username: string, password: string): Promise<void> {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }
}
