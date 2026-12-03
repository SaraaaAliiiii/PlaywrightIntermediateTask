import { Page, Locator, expect } from '@playwright/test';

export class AccountPage {
   page: Page;
   accountSelect: Locator;
   depositBtn: Locator;
   withdrawBtn: Locator;
   transactionsBtn: Locator;
   amountField: Locator;
   submitBtn: Locator;
   validationMsg: Locator;
   balance: Locator;
   depositFieldLabel: Locator;
   withdrawFieldLabel: Locator;

  constructor(page: Page) {
    this.page = page;
    this.accountSelect = page.locator('#accountSelect');
    this.depositBtn = page.getByRole('button', { name: 'Deposit', exact: true }).first();
    this.withdrawBtn = page.getByRole('button', { name: 'Withdrawl', exact: true });
    this.transactionsBtn = page.getByRole('button', { name: 'Transactions' });
    this.amountField = page.getByPlaceholder('amount');
    this.submitBtn = page.locator('form button[type="submit"]');
    this.validationMsg = page.locator('.error.ng-binding');
    this.balance = page.locator('.center strong').nth(1);
    this.depositFieldLabel = page.getByText('Amount to be Deposited');
    this.withdrawFieldLabel = page.getByText('Amount to be Withdrawn');
  }

  async selectAccount(index: number) {
    await this.accountSelect.selectOption({ index });
  }

  async deposit(amount: string) {
    await this.depositBtn.click();
    await expect(this.depositFieldLabel).toBeVisible();
    await this.amountField.fill(amount);
    await this.submitBtn.click();
  }

  async withdraw(amount: string) {
    await this.withdrawBtn.click();
    await expect(this.withdrawFieldLabel).toBeVisible();
    await this.amountField.fill(amount);
    await expect(this.amountField).toHaveValue(amount);
    await this.submitBtn.click();
  }

  async openTransactions() {
    await this.transactionsBtn.click();
    await expect(this.page.getByRole('table')).toBeVisible();

  }
}