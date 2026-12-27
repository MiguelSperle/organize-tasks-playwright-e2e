import { Locator } from '@playwright/test';
import { BasePage } from './base-page';

export class AuthenticationPage extends BasePage {
    get emailOrUsernameField(): Locator {
        return this.page.getByLabel('Email or Username');
    }

    get passwordField(): Locator {
        return this.page.getByLabel('Password');
    }

    get authenticateButton(): Locator {
        return this.page.getByRole('button', { name: 'Authenticate' });
    }

    async goto(): Promise<void> {
        await this.page.goto('/');
    }

    async authenticateUser(emailOrUsername: string, password: string): Promise<void> {
        if (emailOrUsername) await this.emailOrUsernameField.fill(emailOrUsername);
        if (password) await this.passwordField.fill(password);
        await this.authenticateButton.click();
    }
}