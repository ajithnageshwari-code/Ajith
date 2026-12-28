
const { test, expect } = require('@playwright/test');

test('Verify successful login', async ({ page }) => {

    await page.goto(
        'https://practicetestautomation.com/practice-test-login/'
    );

    // Enter username
await page.locator('//*[@id="username"]').fill('student');

await expect(page.locator('//*[@id="username"]')).toHaveValue('student');

    // Enter password
await page.locator('//*[@id="password"]').fill('Password123');

await expect(page.locator('//*[@id="password"]')).toHaveValue('Password123');

console.log('Username and Password values are correct');

    // Click submit
    await page.locator('#submit').click();
    // Verify successful login
    await expect(page).toHaveURL(/logged-in-successfully/);


    await page.screenshot({
        path: 'login-success.png',
        fullPage: true,
    });

    await expect(
        page.getByText('Logged In Successfully')
    ).toBeVisible();



});
