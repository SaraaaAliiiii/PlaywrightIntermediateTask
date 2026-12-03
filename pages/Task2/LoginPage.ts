import { Page, Locator } from '@playwright/test';

export class LoginPage {
   page: Page;
   usernameField: Locator;
   passwordField: Locator;
   loginBtn: Locator;

  constructor(page: Page) {
    this.page = page;
    this.usernameField = page.getByPlaceholder('Username');
    this.passwordField = page.getByPlaceholder('Password');
    this.loginBtn = page.getByRole('button', { name: 'Login' });
  }
  async goto() {
    await this.page.goto('https://www.saucedemo.com/');
  }

  async login() {
    await this.usernameField.fill("standard_user");
    await this.passwordField.fill("secret_sauce");
    await this.loginBtn.click();
  }

 
}