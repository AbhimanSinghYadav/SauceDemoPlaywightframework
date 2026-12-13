
import { Page, Locator } from '@playwright/test';
import { testData } from '../data/testData';

class LoginPage {

    page: Page;
    username: Locator;
    password: Locator;
    loginbutton: Locator;

    constructor(page: Page) {

        this.page = page;

        this.username = page.locator('#user-name');
        this.password = page.locator('#password');
        this.loginbutton = page.locator('#login-button');
    }

    async openapp() {

        await this.page.goto('/');
    }

    async dologin() {

        await this.username.fill(testData.user.username);
        await this.password.fill(testData.user.password);
        await this.loginbutton.click();
    }
}

export default LoginPage;
