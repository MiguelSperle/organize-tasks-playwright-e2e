export type AuthenticationCredentialsWithScenario = {
    scenario: string;
    identifier: string;
    password: string;
};

export type EmptyAuthenticationField = AuthenticationCredentialsWithScenario & {
    message: string;
};