
const { test, expect } = require('@playwright/test');

// Runs before each test
test.beforeEach(async ({ page }) => {
    await page.goto('https://practicetestautomation.com/practice-test-login/');

    console.log(' completed');
});

// Test 1: Verify username visibility
test('Verify username visibility', async ({ page }) => {
    await expect(page.locator('#username')).toBeVisible();
});

// Test 2: Verify password visibility
test('Verify password visibility', async ({ page }) => {
    await expect(page.locator('#password')).toBeVisible();
});

// Runs after each test
test.afterEach(async () => {
    console.log('Test completed');
});
