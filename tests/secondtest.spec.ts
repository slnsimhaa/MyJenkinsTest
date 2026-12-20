import { test, expect } from '@playwright/test';
test('Google Title Test', async ({ page }) => {
  await page.goto('https://www.google.com/');
  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle('Google');
  await expect(page).toHaveURL('https://www.google.com/')
  console.log("Google Tested")
  console.log("Test completed successfully")
});