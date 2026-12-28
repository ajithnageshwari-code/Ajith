const { test, expect } = require('@playwright/test');

const { LoginPage } = require('../pages/LoginPage');

test('Valid login', async ({ page }) => {

    const login = new LoginPage(page);

    await login.openLoginPage();
    await login.enterUsername('student');
    await login.enterPassword('Password123');
    await login.clickLogin();

    await expect(page).toHaveURL(/logged-in-successfully/);

});

test.beforeEach('Invalid password', async ({ page }) => {

    const login = new LoginPage(page);

    await login.openLoginPage();
    await login.enterUsername('student');
    await login.enterPassword('WrongPassword');
    await login.clickLogin();

  
await expect(
    page.locator('#error')
).toBeVisible();

await expect(
    page.locator('#error')
).toHaveText('Your password is invalid!');


});