import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/Task3-4/LoginPage';
import { AddCustomerPage } from '../pages/Task3-4/AddCustomerPage';

test('Fourth Task', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const addCustomerPage = new AddCustomerPage(page);
  await loginPage.goto();
  await loginPage.loginasBankManager();
  

 await addCustomerPage.AddCustomer();
 await addCustomerPage.customerExists();
 await addCustomerPage.openAccount();
  await addCustomerPage.deleteCustomer();

 
});
