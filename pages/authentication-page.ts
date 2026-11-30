import { Page, Locator } from '@playwright/test';
import { BasePage } from './base-page';

export class AuthenticationPage extends BasePage {
    readonly identifierInput: Locator;
    readonly passwordInput: Locator;
    readonly authenticateButton: Locator;

    constructor(readonly page: Page) {
        super(page);
        this.identifierInput = this.page.getByLabel('Email or Username');
        this.passwordInput = this.page.getByLabel('Password');
        this.authenticateButton = this.page.getByRole('button', { name: 'Authenticate' });
    }

    async goto(): Promise<void> {
        await this.page.goto('/');
    }

    async authenticateUser(identifier: string, password: string): Promise<void> {
        await this.identifierInput.fill(identifier);
        await this.passwordInput.fill(password);
        await this.authenticateButton.click();
    }
}