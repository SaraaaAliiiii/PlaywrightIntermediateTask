import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/Task1/LoginPage';
import { Homepage } from '../pages/Task1/Homepage';
import { AdminPage } from '../pages/Task1/AdminPage';
import { AddFormPage } from '../pages/Task1/AddFormPage';

test('First Task', async ({ page }) => {
  test.slow();
  const loginPage = new LoginPage(page);
  const homepage = new Homepage(page);
  const adminPage = new AdminPage(page);
  const addFormPage = new AddFormPage(page);

  await loginPage.goto();
  await loginPage.login();

  const firstName = await homepage.getFirstName();
  console.log('First name is:', firstName);

  await homepage.navigateToAdmin();
  const countBefore = await adminPage.getNumberOfRecords();
  console.log('Records before:', countBefore);

  await adminPage.clickOnAddBtn();
  await addFormPage.addUser('Admin', firstName, 'Enabled', 'LinkDevQCUser12', 'P@ssw0rd');

  
  const countAfter = await adminPage.getNumberOfRecordsAfter();
  console.log('Records after: ', countAfter );
  await expect(countAfter).toBeGreaterThan(countBefore);});