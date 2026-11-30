import { Page, Locator } from '@playwright/test';
import { BasePage } from './base-page';

export class RegistrationPage extends BasePage {
    readonly nameInput: Locator;
    readonly usernameInput: Locator;
    readonly emailInput: Locator;
    readonly passwordInput: Locator;
    readonly registerButton: Locator;

    constructor(readonly page: Page) {
        super(page);
        this.nameInput = this.page.getByLabel('Name', { exact: true });
        this.usernameInput = this.page.getByLabel('Username', { exact: true });
        this.emailInput = this.page.getByLabel('Email', { exact: true });
        this.passwordInput = this.page.getByLabel('Password');
        this.registerButton = this.page.getByRole('button', { name: 'Register' });
    }

    async goto(): Promise<void> {
        await this.page.goto('/register');
    }

    async registerUser(name: string, username: string, email: string, password: string): Promise<void> {
        await this.nameInput.fill(name);
        await this.usernameInput.fill(username);
        await this.emailInput.fill(email);
        await this.passwordInput.fill(password);
        await this.registerButton.click();
    }
}