import { Page } from '@playwright/test';

export class LoginPage {
    private page: Page;
    private usernameInputSelector = 'input[name="username"]';
    private passwordInputSelector = 'input[name="password"]';
    private loginButtonSelector = 'button[type="submit"]';

    constructor(page: Page) {
        this.page = page;
    }

    async navigateToLogin() {
        await this.page.goto('https://app.testim.io/#/signin');
    }

    async login(username: string, password: string) {
        await this.page.fill(this.usernameInputSelector, username);
        await this.page.fill(this.passwordInputSelector, password);
        await this.page.click(this.loginButtonSelector);
    }
}