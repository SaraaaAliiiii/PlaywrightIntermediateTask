import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/Task3-4/LoginPage';
import { AccountPage } from '../pages/Task3-4/AccountPage';
import { TransactionsPage } from '../pages/Task3-4/TransactionsPage';

test('Third Task', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const accountPage = new AccountPage(page);
  const transactionsPage = new TransactionsPage(page);
  await loginPage.goto();
  await loginPage.loginAsCustomer(1);
  await accountPage.selectAccount(1);

  //deposit 
  await accountPage.deposit('1000');
  await expect(accountPage.validationMsg).toHaveText('Deposit Successful');
  await expect(accountPage.balance).toHaveText('1000');

  //withdraw
  await accountPage.withdraw('100');
  await expect(accountPage.balance).toHaveText('900');
  await expect(accountPage.validationMsg).toHaveText('Transaction successful');

  //transactions
  
  await  accountPage.openTransactions();
  await expect(transactionsPage.rows).toHaveCount(2);
  
});
