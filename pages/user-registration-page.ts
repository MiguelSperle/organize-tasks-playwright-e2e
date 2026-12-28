import { Locator } from '@playwright/test';
import { BasePage } from './base-page';

export class UserRegistrationPage extends BasePage {
    get nameField(): Locator {
        return this.page.getByLabel('Name', { exact: true });
    }

    get usernameField(): Locator {
        return this.page.getByLabel('Username', { exact: true });
    }

    get emailField(): Locator {
        return this.page.getByLabel('Email', { exact: true });
    }

    get passwordField(): Locator {
        return this.page.getByLabel('Password');
    }

    get registerButton(): Locator {
        return this.page.getByRole('button', { name: 'Register' });
    }

    async goto(): Promise<void> {
        await this.page.goto('/register');
    }

    async registerUser(name: string, username: string, email: string, password: string): Promise<void> {
        if (name) await this.nameField.fill(name);
        if (username) await this.usernameField.fill(username);
        if (email) await this.emailField.fill(email);
        if (password) await this.passwordField.fill(password);
        await this.registerButton.click();
    }
}