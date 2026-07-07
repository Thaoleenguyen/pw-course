import { test, expect } from 'playwright/test';

test('login successful', async ({ page }) => {
  await page.goto('https://www.demoblaze.com/');
  await page.getByRole('link', { name: 'Log in' }).click();
  await page.locator('#loginusername').fill('ducgiangtester');
  await page.locator('#loginpassword').fill('123456');
  await page.locator('#loginpassword').press('Enter');
  await page.getByRole('button', { name: 'Log in' }).click();
});
