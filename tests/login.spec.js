
const { test, expect } = require('@playwright/test');

test('Verify successful login', async ({ page }) => {

    await page.goto(
        'https://practicetestautomation.com/practice-test-login/'
    );

    // Enter username
await page.locator('//*[@id="username"]').fill('student');
    // Enter password
await page.locator('//*[@id="password"]').fill('Password123');
    // Click submit
    await page.locator('#submit').click();
    // Verify successful login
    await expect(page).toHaveURL(/logged-in-successfully/);

    await expect(
        page.getByText('Logged In Successfully')
    ).toBeVisible();

});
