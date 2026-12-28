
const { test, expect } = require('@playwright/test');

test('Browser interaction test', async ({ page }) => {

    // Open website
    await page.goto('https://playwright.dev/');

    // Click Get Started
    await page.getByRole('link', {
        name: 'Get started'
    }).click();

    // Verify Installation heading
    await expect(
        page.getByRole('heading', {
            name: 'Installation'
        })
    ).toBeVisible();

    // Take screenshot
    await page.screenshot({
        path: 'installation-page.png'
    });

});
