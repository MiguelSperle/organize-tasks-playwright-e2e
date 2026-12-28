import { Page } from "@playwright/test";
import { AuthenticationPage } from '../authentication-page';
import { UserRegistrationPage } from '../user-registration-page';
import { TaskManagementPage } from '../task-management-page';

export class PageManager {
    private readonly authenticationPage: AuthenticationPage;
    private readonly userRegistrationPage: UserRegistrationPage;
    private readonly taskManagementPage: TaskManagementPage;

    constructor(private readonly page: Page) {
        this.authenticationPage = new AuthenticationPage(this.page);
        this.userRegistrationPage = new UserRegistrationPage(this.page);
        this.taskManagementPage = new TaskManagementPage(this.page);
    }

    onAuthenticationPage(): AuthenticationPage {
        return this.authenticationPage;
    }

    onUserRegistrationPage(): UserRegistrationPage {
        return this.userRegistrationPage;
    }

    onTaskManagementPage(): TaskManagementPage {
        return this.taskManagementPage;
    }
}