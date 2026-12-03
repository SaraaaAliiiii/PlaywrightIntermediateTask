import { Page, Locator } from '@playwright/test';

export class CartPage {
   page: Page;
   CheckoutBtn: Locator;
    

  constructor(page: Page) {
    this.page = page;
    this.CheckoutBtn = page.getByRole('button', { name: 'Checkout'});
  }

  async checkout(){
    await this.CheckoutBtn.click();
  }

}