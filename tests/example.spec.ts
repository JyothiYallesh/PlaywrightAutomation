import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://app.testim.io/#/signin');
  await page.getByRole('textbox', { name: 'work email' }).fill('Jyothi.y@aventragroup.com');
  await page.getByRole('textbox', { name: 'password Forgot your password' }).fill('Levelup@12345');
  await page.locator('div').filter({ hasText: /^Sign In$/ }).click();
});