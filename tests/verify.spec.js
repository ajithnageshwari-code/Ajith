
const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/Loginpage');

// Open login page before each test
test.beforeEach(async ({ page }) => {
    await page.goto('https://practicetestautomation.com/practice-test-login/');
});

// Test 1: Username field is visible
test('Verify username field visibility', async ({ page }) => {
      await expect(page.locator('#username')).toBeVisible();




});

// Test 2: Password field is visible
test.beforeEach('Verify password field visibility', async ({ page }) => {
    await expect(page.locator('#password')).toBeVisible();
});

// Test 3: Submit button is enabled
test.beforeEach('Verify submit button is enabled', async ({ page }) => {
    await expect(page.locator('#submit')).toBeEnabled();
});

// Test 4: Page title contains Test Login
test.beforeEach('Verify page title', async ({ page }) => {
    await expect(page).toHaveTitle(/Test Login/);
});

// Execute after each test
test.afterEach(async () => {
    console.log('Test completed');
});
