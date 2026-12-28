const { test, expect } = require('@playwright/test');

test('Launch Browser  test', async ({ page }) => {

    // Open website
    await page.goto(' https://www.google.com');

    console.log('Google opened successfully');

    await expect(page).toHaveTitle("Google");

await page.close();
});
