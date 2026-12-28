
class LoginPage {
    constructor(page) {
        this.page = page;

        // Locators
        this.username = page.locator('#username');
        this.password = page.locator('#password');
        this.loginButton = page.locator('#submit');
    }

    // Open Login Page
    async openLoginPage() {
        await this.page.goto('https://practicetestautomation.com/practice-test-login/');
    }

    // Enter Username
    async enterUsername(username) {
        await this.username.fill(username);
    }

    // Enter Password
    async enterPassword(password) {
        await this.password.fill(password);
    }

    // Click Login Button
    async clickLogin() {
        await this.loginButton.click();
    }
}

module.exports = { LoginPage };
