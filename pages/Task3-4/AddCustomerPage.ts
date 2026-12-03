import { Page, Locator, expect, Dialog } from '@playwright/test';

export class AddCustomerPage {
   page: Page;
   addCustomerBtn : Locator;
   firstName : Locator;
   lastName : Locator;
   postCode: Locator;
   submitBtn: Locator;
   customersBtn: Locator;
   searchField: Locator;
   openAccountBtn : Locator;
   customerField: Locator;
   currencyField: Locator;
   processBtn: Locator;
   deleteBtn : Locator;
   

  constructor(page: Page) {
    this.page = page;
    this.addCustomerBtn = page.locator(".btn.btn-lg.tab[ng-class='btnClass1']");
    this.firstName = page.getByRole('textbox', { name: 'First Name' });
    this.lastName = page.getByRole('textbox', {name: 'Last Name'});
    this.postCode = page.getByRole('textbox',{name: 'Post Code'});
    this.submitBtn = page.locator('button.btn.btn-default');
    this.customersBtn = page.getByRole('button', { name: 'Customers' });
    this.searchField = page.getByRole('textbox', { name: 'Search Customer' });
    this.openAccountBtn = page.getByRole('button', { name: 'Open Account' });
    this.customerField = page.locator('#userSelect');
    this.currencyField = page.locator('#currency');
    this.processBtn = page.getByRole('button', { name: 'Process' });
    this.deleteBtn = page.locator('button').filter({ hasText: 'Delete' }).first();
  }


  async AddCustomer() {
  await this.addCustomerBtn.click();
  await this.firstName.fill('Sara');
  await this.lastName.fill('Ali');
  await this.postCode.fill('19393');

  const dialogPromise = this.page.waitForEvent('dialog');
  const clickPromise = this.submitBtn.click();      

  const dialog = await dialogPromise;
  expect(dialog.message()).toContain('Customer added successfully with customer id');
  await dialog.accept();

  await clickPromise;                              
}

async customerExists(){
  await this.customersBtn.click();
  await this.searchField.fill('Sara');
await expect(this.page.locator('tbody tr').first().locator('td').nth(0)).toContainText('Sara');
}

async openAccount() {
  await this.openAccountBtn.click();
  await this.customerField.selectOption({ label: 'Sara Ali' });
  await this.currencyField.selectOption({ label: 'Pound' });

  const dialogPromise = this.page.waitForEvent('dialog');
  const clickPromise = this.processBtn.click();    

  const dialog = await dialogPromise;
  expect(dialog.message()).toContain('Account created successfully with account Number');
  await dialog.accept();

  await clickPromise;
}

async deleteCustomer(){

  await this.customersBtn.click();
  await this.searchField.fill('Sara');
  await expect(this.page.locator('tbody tr').first().locator('td').nth(3)).not.toBeEmpty();
  await this.deleteBtn.click();
  await this.searchField.fill('Sara');
  await expect(this.page.locator('tbody tr')).toHaveCount(0);}
}