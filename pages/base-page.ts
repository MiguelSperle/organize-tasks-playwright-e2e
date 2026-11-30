import { Page, Locator } from '@playwright/test';

export class BasePage {
    constructor(readonly page: Page) { }

    searchByText(text: string): Locator {
        return this.page.getByText(text);
    }
}