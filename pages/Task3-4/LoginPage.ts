import { Page, Locator } from '@playwright/test';

export class LoginPage {
   page: Page;
   customerLoginBtn: Locator;
   userSelect: Locator;
   loginBtn: Locator;
   BankManagerLoginBtn : Locator;

  constructor(page: Page) {
    this.page = page;
    this.customerLoginBtn = page.getByRole('button', { name: 'Customer Login' });
    this.userSelect = page.locator('#userSelect');
    this.loginBtn = page.getByRole('button', { name: 'Login' });
    this.BankManagerLoginBtn = page.getByRole('button', { name: 'Bank Manager Login' });
  }
  async goto() {
    await this.page.goto('https://www.way2automation.com/angularjs-protractor/banking/#/login');
  }

  async loginAsCustomer(index: number) {
    await this.customerLoginBtn.click();
    await this.userSelect.selectOption({ index });
    await this.loginBtn.click();
  }

  async loginasBankManager(){
    await this.BankManagerLoginBtn.click();
  }
}