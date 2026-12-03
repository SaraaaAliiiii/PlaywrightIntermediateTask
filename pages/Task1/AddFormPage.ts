import { Page, Locator, expect } from '@playwright/test';

export class AddFormPage {
   page: Page;
   userRoleDropdown: Locator;
   statusDropdown: Locator;
   employeeName: Locator;
   username: Locator;
   password: Locator;
   confirmPassword: Locator;
   saveBtn: Locator;

  constructor(page: Page) {
    this.page = page;
    this.userRoleDropdown = page.locator('.oxd-input-group').filter({ hasText: 'User Role' }).locator('.oxd-select-text');
    this.statusDropdown = page.locator('.oxd-input-group').filter({ hasText: 'Status' }).locator('.oxd-select-text');
    this.employeeName = page.getByPlaceholder('Type for hints...');
    this.username = page.locator('.oxd-input-group').filter({ hasText: 'Username' }).locator('input');
    this.password = page.locator('.oxd-input-group').filter({ has: page.getByText('Password', { exact: true }) }).locator('input');
    this.confirmPassword = page.locator('.oxd-input-group').filter({ hasText: 'Confirm Password' }).locator('input');
    this.saveBtn = page.getByRole('button', { name: 'Save' });
  }


  async selectEmployee(firstName: string) {
    await this.employeeName.click();
    await this.page.keyboard.type(firstName, {delay: 1000});
    await this.page.keyboard.press('ArrowDown');
    await this.page.keyboard.press('Enter');
    await expect(this.employeeName).not.toBeEmpty();
  }

    async selectDropdown(dropdown: Locator, option: string) {
    await dropdown.click();
    await this.page.getByRole('option', { name: option, exact: true }).click();
  }


  async addUser(role: string, firstName: string, status: string, user: string, pass: string) {
    await this.selectDropdown(this.userRoleDropdown, role);
    await this.selectEmployee(firstName);
    await this.selectDropdown(this.statusDropdown, status);
    await this.username.fill(user);
    await this.password.fill(pass);
    await this.confirmPassword.fill(pass);
    await this.saveBtn.click();
  }
}