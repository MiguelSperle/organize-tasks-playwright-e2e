import { Locator, Page } from '@playwright/test';
import type { TaskStatus } from '../data/tasks';
import { BasePage } from './base-page';

export class TaskManagementPage extends BasePage {
    readonly newTaskButton: Locator;
    readonly titleInput: Locator;
    readonly descriptionInput: Locator;
    readonly dueDateInput: Locator;
    readonly statusDropdown: Locator;
    readonly createTaskButton: Locator;
    readonly editTaskButton: Locator;
    readonly updateTaskButton: Locator;
    readonly tasks: Locator;
    readonly deleteTaskButton: Locator;
    readonly statusBadgeButton: Locator;

    constructor(readonly page: Page) {
        super(page);
        this.newTaskButton = this.page.getByRole('button', { name: 'New task' });
        this.titleInput = this.page.getByLabel('Title');
        this.descriptionInput = this.page.getByLabel('Description');
        this.dueDateInput = this.page.getByLabel('Due date');
        this.statusDropdown = this.page.getByLabel('Status', { exact: true });
        this.createTaskButton = this.page.getByRole('button', { name: 'Create task' });
        this.editTaskButton = this.page.getByRole('button', { name: 'Edit' });
        this.updateTaskButton = this.page.getByRole('button', { name: 'Update task' });
        this.tasks = this.page.getByTestId('task-card');
        this.deleteTaskButton = this.page.getByRole('button', { name: 'Delete' });
        this.statusBadgeButton = this.page.getByRole('button', { name: 'Pending' });
    }

    async goto(): Promise<void> {
        await this.page.goto('/manage-tasks');
    }

    async fillTaskForm(title?: string, description?: string, dueDate?: string, status?: TaskStatus): Promise<void> {
        if (title !== undefined) await this.titleInput.fill(title);
        if (description !== undefined) await this.descriptionInput.fill(description);
        if (dueDate !== undefined) await this.dueDateInput.fill(dueDate);
        if (status !== undefined) await this.statusDropdown.selectOption(status);
    }

    async createTask(title: string, description: string, dueDate: string, status: TaskStatus): Promise<void> {
        await this.newTaskButton.click();
        await this.fillTaskForm(title, description, dueDate, status);
        await this.createTaskButton.click();
    }

    async updateTask(changes: { newTitle?: string, newDescription?: string, newDueDate?: string, newStatus?: TaskStatus }): Promise<void> {
        await this.editTaskButton.click();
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

    async deleteTask(): Promise<void> {
        await this.deleteTaskButton.click();
    }

    async updateTaskStatus(): Promise<void> {
        await this.statusBadgeButton.click();
    }
}