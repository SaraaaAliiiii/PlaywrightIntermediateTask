import { Page, Locator } from '@playwright/test';

export class TransactionsPage {
  readonly rows: Locator;

  constructor(page: Page) {
    this.rows = page.locator('tbody tr');
  }
}

