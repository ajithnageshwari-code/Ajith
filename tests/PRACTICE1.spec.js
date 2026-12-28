
const { test, expect } = require('@playwright/test');

test('My first Playwright test', async ({ page }) => {

    // Step 1: Open website
    await page.goto('https://playwright.dev/');

    // Step 2: Verify page title
    await expect(page).toHaveTitle(/Playwright/);

    // Step 3: Print message
    console.log('Website opened successfully');

});
