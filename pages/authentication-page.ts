import { Locator } from '@playwright/test';
import { BasePage } from './base-page';

export class AuthenticationPage extends BasePage {
    get identifierInput(): Locator {
        return this.page.getByLabel('Email or Username');
    }

    get passwordInput(): Locator {
        return this.page.getByLabel('Password');
    }

    get authenticateButton(): Locator {
        return this.page.getByRole('button', { name: 'Authenticate' });
    }

    async goto(): Promise<void> {
        await this.page.goto('/');
    }

    async authenticateUser(identifier: string, password: string): Promise<void> {
        if (identifier) await this.identifierInput.fill(identifier);
        if (password) await this.passwordInput.fill(password);
        await this.authenticateButton.click();
    }
}