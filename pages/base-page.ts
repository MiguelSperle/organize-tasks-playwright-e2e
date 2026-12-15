import { Page, Locator } from '@playwright/test';

export abstract class BasePage {
    constructor(protected readonly page: Page) { }

    searchByText(text: string): Locator {
        return this.page.getByText(text);
    }
}