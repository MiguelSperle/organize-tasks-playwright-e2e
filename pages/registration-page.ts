import { Locator } from '@playwright/test';
import { BasePage } from './base-page';

export class RegistrationPage extends BasePage {
    get nameInput(): Locator {
        return this.page.getByLabel('Name', { exact: true });
    }

    get usernameInput(): Locator {
        return this.page.getByLabel('Username', { exact: true });
    }

    get emailInput(): Locator {
        return this.page.getByLabel('Email', { exact: true });
    }

    get passwordInput(): Locator {
        return this.page.getByLabel('Password');
    }

    get registerButton(): Locator {
        return this.page.getByRole('button', { name: 'Register' });
    }

    async goto(): Promise<void> {
        await this.page.goto('/register');
    }

    async registerUser(name: string, username: string, email: string, password: string): Promise<void> {
        if (name) await this.nameInput.fill(name);
        if (username) await this.usernameInput.fill(username);
        if (email) await this.emailInput.fill(email);
        if (password) await this.passwordInput.fill(password);
        await this.registerButton.click();
    }
}