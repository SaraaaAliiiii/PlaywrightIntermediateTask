import { Page, Locator } from '@playwright/test';

export class ShoppingPage {
   page: Page;
   FirstItemPrice: Locator;
    FirstItemAddToCartBtn: Locator;
    CartLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.FirstItemPrice = page.getByText('$29.99', { exact: true });
    this.FirstItemAddToCartBtn = page.locator('button').filter({ hasText: 'Add to cart' }).first();
    this.CartLink = page.locator('.shopping_cart_link');
  }
 

   async getFirstItem(): Promise<string> {
         const firstItemPrice = await this.FirstItemPrice.textContent();
         const firstItem = firstItemPrice?.trim().split('$')[1] ?? '';
         return firstItem;
    }

    async AddFirstItemToCart(){
        await this.FirstItemAddToCartBtn.click();
    }

    async GoToCart(){
        await this.CartLink.click();
    }


 
}

