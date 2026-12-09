import { test, expect } from '../fixtures';
import { user } from '../data/user';

test.describe('E2E Tests - Registration', () => {
    test.beforeEach(async ({ pm }) => {
        await pm.onRegistrationPage().goto();
    });

    test('should successfully register the user', { tag: '@smoke' }, async ({ pm, page }) => {
        await pm.onRegistrationPage().registerUser(
            user.profile.name, user.credentials.identifiers.username,
            user.credentials.identifiers.email, user.credentials.password
        );

        await expect(pm.onRegistrationPage().searchByText('Registered successfully')).toBeVisible();
    });

    const emptyRegistrationFields: {
        scenario: string; name: string; username: string;
        email: string; password: string; message: string;
    }[] = [
            {
                scenario: 'all fields are empty',
                name: '',
                username: '',
                email: '',
                password: '',
                message: 'Please fill in the fields'
            },
            {
                scenario: 'the name field is empty',
                name: '',
                username: user.credentials.identifiers.username,
                email: user.credentials.identifiers.email,
                password: user.credentials.password,
                message: 'Enter your name'
            },

            {
                scenario: 'the username field is empty',
                name: user.profile.name,
                username: '',
                email: user.credentials.identifiers.email,
                password: user.credentials.password,
                message: 'Enter your username'
            },

            {
                scenario: 'the email field is empty',
                name: user.profile.name,
                username: user.credentials.identifiers.username,
                email: '',
                password: user.credentials.password,
                message: 'Enter your email'
            },

            {
                scenario: 'the password field is empty',
                name: user.profile.name,
                username: user.credentials.identifiers.username,
                email: user.credentials.identifiers.email,
                password: '',
                message: 'Enter a password'
            }
        ];

    for (const { scenario, name, username, email, password, message } of emptyRegistrationFields) {
        test(`should display an error when trying to register the user when ${scenario}`, async ({ pm }) => {
            await pm.onRegistrationPage().registerUser(name, username, email, password);

            await expect(pm.onRegistrationPage().searchByText(message)).toBeVisible();
        });
    }

    test('should display an error when trying to register the user with an invalid email', async ({ pm }) => {
        await pm.onRegistrationPage().registerUser(
            user.profile.name, user.credentials.identifiers.username,
            'invalid_email', user.credentials.password
        );

        await expect(pm.onRegistrationPage().searchByText('Enter a valid email address')).toBeVisible();
    });

    test('should display an error when trying to register the user with a password shorter than 8 characters', async ({ pm }) => {
        await pm.onRegistrationPage().registerUser(
            user.profile.name, user.credentials.identifiers.username,
            user.credentials.identifiers.email, '1234567'
        );

        await expect(pm.onRegistrationPage().searchByText('Use a password with at least 8 characters')).toBeVisible();
    });

    test('should display an error when trying to register the user with data different from the accepted data', async ({ pm }) => {
        await pm.onRegistrationPage().registerUser(
            'Some Different Name', 'some.different.username',
            'somedifferentemail@gmail.com', 'somedifferentpassword'
        );

        await expect(pm.onRegistrationPage().searchByText('Only the user data displayed below will be accepted')).toBeVisible();
    });
});