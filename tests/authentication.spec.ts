import { test, expect } from '../fixtures';
import { user } from '../data/user';
import { Cookie } from '@playwright/test';
import { AUTH_STATE_PATH } from '../constants';

test.describe('authentication', () => {
    test.beforeEach(async ({ pm }) => {
        await pm.onAuthenticationPage().goto();
    });

    const identifiers: string[] = Object.values(user.credentials.identifiers);

    for (const identifier of identifiers) {
        test(`should successfully authenticate the user using ${identifier}`, { tag: '@smoke' }, async ({ pm, page }) => {
            await pm.onAuthenticationPage().authenticateUser(identifier, user.credentials.password);

            const cookies = await page.context().cookies();
            const sessionCookie = cookies.find(cookie => cookie.name === 'session-identifier');

            expect(sessionCookie).toBeDefined();

            await expect(page).toHaveURL('/manage-tasks');
        });
    }

    const emptyAuthenticationFields: {
        scenario: string; identifier: string; password: string; message: string
    }[] = [
            { scenario: 'all fields are empty', identifier: '', password: '', message: 'Please fill in the fields' },
            { scenario: 'the identifier field is empty', identifier: '', password: user.credentials.password, message: 'Enter your email or username' },
            { scenario: 'the password field is empty', identifier: user.credentials.identifiers.email, password: '', message: 'Enter a password' },
        ];

    for (const { scenario, identifier, password, message } of emptyAuthenticationFields) {
        test(`should display an error when trying to authenticate the user when ${scenario}`, async ({ pm }) => {
            await pm.onAuthenticationPage().authenticateUser(identifier, password);

            await expect(pm.onAuthenticationPage().searchByText(message)).toBeVisible();
        });
    }

    const incorrectAuthenticationCredentials: {
        scenario: string; identifier: string; password: string
    }[] = [
            { scenario: 'an incorrect password', identifier: user.credentials.identifiers.email, password: 'incorrect_password' },
            { scenario: 'an incorrect identifier', identifier: 'incorrect_identifier', password: user.credentials.password },
            { scenario: 'an incorrect identifier and password', identifier: 'incorrect_identifier', password: 'incorrect_password' }
        ];

    for (const { scenario, identifier, password } of incorrectAuthenticationCredentials) {
        test(`should display an error when trying to authenticate the user with ${scenario}`, async ({ pm }) => {
            await pm.onAuthenticationPage().authenticateUser(identifier, password);

            await expect(pm.onAuthenticationPage().searchByText('Incorrect credentials')).toBeVisible();
        });
    }

    test.describe('logout', () => {
        test.use({ storageState: AUTH_STATE_PATH });

        test('should successfully end the session when logging out', { tag: '@smoke' }, async ({ pm, page }) => {
            await pm.onTaskManagementPage().goto();

            await pm.onTaskManagementPage().logout();

            const cookies: Cookie[] = await page.context().cookies();
            const sessionCookie = cookies.find(cookie => cookie.name === 'session-identifier');

            expect(sessionCookie).toBeUndefined();

            await expect(page).toHaveURL('/');
        });
    });
});