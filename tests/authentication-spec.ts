import { test, expect } from '../fixtures';
import { user } from '../data/user';
import type { Cookie } from '@playwright/test';

test.describe('E2E Tests - Authentication', () => {
    test.beforeEach(async ({ pm }) => {
        await pm.onAuthenticationPage().goto();
    });

    const identifiers: string[] = Object.values(user.credentials.identifiers);

    for (const identifier of identifiers) {
        test(`should successfully authenticate the user using ${identifier}`, { tag: '@smoke' }, async ({ pm, page }) => {
            await pm.onAuthenticationPage().authenticateUser(identifier, user.credentials.password);

            const cookies: Cookie[] = await page.context().cookies();
            const sessionCookie: Cookie | undefined = cookies.find(cookie => cookie.name === 'session');

            expect(sessionCookie).toBeDefined();

            await expect(page).toHaveURL('/manage-tasks');
        });
    }

    const emptyAuthenticationFields: {
        scenario: string; emailOrUsername: string; password: string; message: string
    }[] = [
            { scenario: 'all fields are empty', emailOrUsername: '', password: '', message: 'Please fill in the fields' },
            { scenario: 'the "Email or Username" field is empty', emailOrUsername: '', password: user.credentials.password, message: 'Enter your email or username' },
            { scenario: 'the "Password" field is empty', emailOrUsername: user.credentials.identifiers.email, password: '', message: 'Enter your password' },
        ];

    for (const { scenario, emailOrUsername, password, message } of emptyAuthenticationFields) {
        test(`should display an error when trying to authenticate the user when ${scenario}`, async ({ pm }) => {
            await pm.onAuthenticationPage().authenticateUser(emailOrUsername, password);

            await expect(pm.onAuthenticationPage().searchByText(message)).toBeVisible();
        });
    }

    const incorrectAuthenticationCredentials: {
        scenario: string; emailOrUsername: string; password: string
    }[] = [
            { scenario: 'an incorrect password', emailOrUsername: user.credentials.identifiers.email, password: 'incorrect_password' },
            { scenario: 'an incorrect identifier', emailOrUsername: 'incorrect_identifier', password: user.credentials.password },
            { scenario: 'an incorrect identifier and password', emailOrUsername: 'incorrect_identifier', password: 'incorrect_password' }
        ];

    for (const { scenario, emailOrUsername, password } of incorrectAuthenticationCredentials) {
        test(`should display an error when trying to authenticate the user with ${scenario}`, async ({ pm }) => {
            await pm.onAuthenticationPage().authenticateUser(emailOrUsername, password);

            await expect(pm.onAuthenticationPage().searchByText('Incorrect credentials')).toBeVisible();
        });
    }
});