import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/Task2/LoginPage';
import { ShoppingPage } from '../pages/Task2/ShoppingPage';
import { CartPage } from '../pages/Task2/CartPage';
import { FormAndCheckoutPage } from '../pages/Task2/FormAndCheckoutPage';

test('Second Task', async ({ page }) => {
  test.slow();
  const loginPage = new LoginPage(page);
  const shoppingPage = new ShoppingPage(page);
  const cartPage = new CartPage(page);
  const formAndCheckoutPage = new FormAndCheckoutPage(page);

  await loginPage.goto();
  await loginPage.login();
  
  await shoppingPage.getFirstItem();
  await shoppingPage.AddFirstItemToCart();
  await shoppingPage.GoToCart();

  await cartPage.checkout();
  await formAndCheckoutPage.FillForm();


// 1st assertion
  await expect(Number(shoppingPage.FirstItemPrice)).toBe(Number(formAndCheckoutPage.ItemTotal));
  
  // 2nd assertion
  const totalPrice = await formAndCheckoutPage.getFinalTotalPrice();
  const firstItemPrice = await shoppingPage.getFirstItem();
  await expect(Number(totalPrice)).toBeGreaterThan(Number(firstItemPrice));
  
  await formAndCheckoutPage.clickOnFinish();
await expect(formAndCheckoutPage.successMsg).toBeVisible();

});