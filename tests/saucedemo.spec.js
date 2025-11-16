
import { test, expect } from '@playwright/test';

test('User can login, add product to cart, verify it, and logout', async ({ page }) => {

  await page.goto('https://www.saucedemo.com/');
  await page.waitForTimeout(1000);

  await page.fill('[data-test="username"]', 'standard_user');
  await page.fill('[data-test="password"]', 'secret_sauce');
  await page.waitForTimeout(500);
  await page.click('[data-test="login-button"]');
  await page.waitForTimeout(2000); 

  await expect(page.locator('[data-test="inventory-list"]')).toBeVisible();
  await page.waitForTimeout(1000);

  const firstProductContainer = page.locator('[data-test="inventory-item"]').first();

  const firstProductName = await firstProductContainer.locator('[data-test="inventory-item-name"]').innerText();
  await page.waitForTimeout(500);

  await firstProductContainer.locator('button[data-test^="add-to-cart-"]').click();
  await page.waitForTimeout(1000);

  await page.click('[data-test="shopping-cart-link"]');
  await page.waitForTimeout(1000);

  const cartProductName = await page.locator('[data-test="inventory-item-name"]').innerText();
  expect(cartProductName).toBe(firstProductName);
  await page.waitForTimeout(500);

  await page.click('#react-burger-menu-btn');
  await page.waitForTimeout(500);

  await page.click('[data-test="logout-sidebar-link"]');
  await page.waitForTimeout(1000);

  await expect(page.locator('[data-test="login-button"]')).toBeVisible();
});
