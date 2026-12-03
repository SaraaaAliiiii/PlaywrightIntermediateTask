import { Page, Locator } from '@playwright/test';

export class FormAndCheckoutPage {
   page: Page;
   FirstNameField: Locator;
    LastNameField: Locator;
    PostalCodeField: Locator;
    ContinueBtn: Locator;
    ItemTotal: Locator;
    FinishBtn: Locator;
    successMsg: Locator;
    TotalPrice: Locator;

  constructor(page: Page) {
    this.page = page;
    this.FirstNameField = page.getByPlaceholder('First Name');
    this.LastNameField = page.getByPlaceholder('Last Name');
    this.PostalCodeField = page.getByPlaceholder('Zip/Postal Code');
    this.ContinueBtn = page.getByRole('button',{name: 'Continue'});
    this.ItemTotal = page.getByText('$29.99', { exact: true });
    this.FinishBtn = page.getByRole('button', {name: 'Finish'});
    this.successMsg = page.getByRole('heading', { name: 'Thank you for your order!' });
    this.TotalPrice = page.locator('[data-test="total-label"]');
  }

  async FillForm(){
    await this.FirstNameField.fill("Harry");
    await this.LastNameField.fill("Potter");
    await this.PostalCodeField.fill("15120");
    await this.ContinueBtn.click();
  }

   async getTotalItemPrice(): Promise<string> {
    const ItemTotal = await this.ItemTotal.textContent();
    const ItemTotalPrice = ItemTotal?.trim().split('$')[1] ?? '';
    return ItemTotalPrice;
}

async clickOnContinue(){
    await this.ContinueBtn.click();
}

async clickOnFinish(){
    await this.FinishBtn.click();
}

async getFinalTotalPrice(): Promise<string>{
    const TotalPrice = await this.TotalPrice.textContent();
    const Total = TotalPrice?.trim().split('$')[1] ?? '';
    return Total;
}
}