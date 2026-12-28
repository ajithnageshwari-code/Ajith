const { test, expect } = require('@playwright/test');

test('My first browser automation', async ({ page }) => {

    // Open website
    await page.goto('https://playwright.dev/');

    // Verify page title
    await expect(page).toHaveTitle(/Playwright/);

    // Click Get Started
    await page.getByRole('link', {
        name: 'Get started'
    }).click();

    // Verify installation heading
    await expect(
        page.getByRole('heading', {
            name: 'Installation'
        })
    ).toBeVisible();

});