import { Page, Locator } from '@playwright/test';

export class LoginPage {
  readonly page: Page;
  readonly userName: Locator;
  readonly password: Locator;
  readonly logIn: Locator;

  constructor(page: Page) {
    this.page = page;
    this.userName = page.locator('#Username');
    this.password = page.locator('#Password');
    this.logIn = page.locator('button', { hasText: 'Log In' });
  }

  async navigate() {
    await this.page.goto('/Prod/Account/Login');
  }

  async login(username: string, password: string) {
    await this.userName.fill(username);
    await this.password.fill(password);
    await this.logIn.click();
  }
}