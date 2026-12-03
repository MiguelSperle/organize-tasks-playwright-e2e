import { Locator, Page } from '@playwright/test';
import type { TaskStatus } from '../data/tasks';
import { BasePage } from './base-page';

export class TaskManagementPage extends BasePage {
    readonly newTaskButton: Locator;
    readonly titleInput: Locator;
    readonly descriptionInput: Locator;
    readonly dueDateInput: Locator;
    readonly statusDropdownMenu: Locator;
    readonly createTaskButton: Locator;
    readonly updateTaskButton: Locator;
    readonly tasks: Locator;
    readonly statusDropdownMenuFilter: Locator;
    readonly logoutButton: Locator;

    constructor(readonly page: Page) {
        super(page);
        this.newTaskButton = this.page.getByRole('button', { name: 'New task' });
        this.titleInput = this.page.getByLabel('Title');
        this.descriptionInput = this.page.getByLabel('Description');
        this.dueDateInput = this.page.getByLabel('Due date');
        this.statusDropdownMenu = this.page.getByLabel('Status', { exact: true });
        this.createTaskButton = this.page.getByRole('button', { name: 'Create task' });
        this.updateTaskButton = this.page.getByRole('button', { name: 'Update task' });
        this.tasks = this.page.getByTestId('task-card');
        this.statusDropdownMenuFilter = this.page.getByLabel('Filter by status');
        this.logoutButton = this.page.getByRole('button', { name: 'Log out' });
    }

    async goto(): Promise<void> {
        await this.page.goto('/manage-tasks');
    }

    async fillTaskForm(title?: string, description?: string, dueDate?: string, status?: TaskStatus): Promise<void> {
        if (title !== undefined) await this.titleInput.fill(title);
        if (description !== undefined) await this.descriptionInput.fill(description);
        if (dueDate !== undefined) await this.dueDateInput.fill(dueDate);
        if (status !== undefined) await this.statusDropdownMenu.selectOption(status);
    }

    async createTask(title: string, description: string, dueDate: string, status: TaskStatus): Promise<void> {
        await this.newTaskButton.click();
        await this.fillTaskForm(title, description, dueDate, status);
        await this.createTaskButton.click();
    }

    editTaskButton(title: string): Locator {
        return this.searchTaskByTitle(title).getByRole('button', { name: 'Edit' });
    }

    async updateTask(
        currentTitle: string,
        changes: { newTitle?: string, newDescription?: string, newDueDate?: string, newStatus?: TaskStatus }
    ): Promise<void> {
        await this.editTaskButton(currentTitle).click();
        await this.fillTaskForm(changes.newTitle, changes.newDescription, changes.newDueDate, changes.newStatus);
        await this.updateTaskButton.click();
    }

    searchTaskByTitle(title: string): Locator {
        return this.tasks.filter({
            has: this.page.getByTestId('task-title').getByText(title)
        });
    }

    searchByTaskStatus(title: string, status: TaskStatus): Locator {
        return this.searchTaskByTitle(title).getByText(status);
    }

    deleteTaskButton(title: string): Locator {
        return this.searchTaskByTitle(title).getByRole('button', { name: 'Delete' });
    }

    async deleteTask(title: string): Promise<void> {
        await this.deleteTaskButton(title).click();
    }

    statusBadgeButton(title: string): Locator {
        return this.searchTaskByTitle(title).getByRole('button', { name: 'Pending' });
    }

    async updateTaskStatus(title: string): Promise<void> {
        await this.statusBadgeButton(title).click();
    }

    async filterTasksByStatus(option: 'All' | TaskStatus): Promise<void> {
        await this.statusDropdownMenuFilter.selectOption(option);
    }

    async logout(): Promise<void> {
        await this.logoutButton.click();
    }
}