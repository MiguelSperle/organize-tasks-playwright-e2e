import { test, expect } from '../fixtures';
import { AUTH_STATE_PATH } from '../constants';
import { tasks, TaskStatus } from '../data/tasks';
import { formatDate } from '../utils/date';

test.use({ storageState: AUTH_STATE_PATH });

test.describe('task management', () => {
    test.beforeEach(async ({ pm }) => {
        await pm.onTaskManagementPage().goto();
    });

    test.describe('task creation', () => {
        test('should successfully create a task', { tag: '@smoke' }, async ({ pm }) => {
            await pm.onTaskManagementPage().createTask(
                tasks[0].title, tasks[0].description, tasks[0].dueDate, tasks[0].status
            );

            await expect(pm.onTaskManagementPage().searchByText('Task created')).toBeVisible();
            await expect(pm.onTaskManagementPage().searchByText(tasks[0].title)).toBeVisible();
        });

        test('should display an error when trying to create a task without a title', async ({ pm }) => {
            await pm.onTaskManagementPage().createTask(
                '', tasks[0].description, tasks[0].dueDate, tasks[0].status
            );

            await expect(pm.onTaskManagementPage().searchByText('Title is required')).toBeVisible();
        });
    });

    test.describe('task update', () => {
        test('should successfully update an existing task completely', { tag: '@smoke' }, async ({ pm, tasksInStorage }) => {
            const taskUpdateValues: {
                newTitle: string; newDescription: string; newDueDate: string; newStatus: TaskStatus
            } = {
                newTitle: 'Write Portuguese Abstract',
                newDescription: 'Create a 200-word summary in Portuguese',
                newDueDate: '2027-03-03',
                newStatus: 'In progress'
            };

            await pm.onTaskManagementPage().updateTask(tasks[0].title, {
                newTitle: taskUpdateValues.newTitle,
                newDescription: taskUpdateValues.newDescription,
                newDueDate: taskUpdateValues.newDueDate,
                newStatus: taskUpdateValues.newStatus
            });

            await expect(pm.onTaskManagementPage().searchByText('Task updated')).toBeVisible();
            await expect(pm.onTaskManagementPage().searchByText(taskUpdateValues.newTitle)).toBeVisible();
            await expect(pm.onTaskManagementPage().searchByText(taskUpdateValues.newDescription)).toBeVisible();
            await expect(pm.onTaskManagementPage().searchByText(formatDate(taskUpdateValues.newDueDate))).toBeVisible();
            await expect(pm.onTaskManagementPage().searchByTaskStatus(taskUpdateValues.newTitle, taskUpdateValues.newStatus)).toBeVisible();
        });

        const singleFieldUpdates: (
            | { field: 'title'; changes: { newTitle: string } }
            | { field: 'description'; changes: { newDescription: string } }
            | { field: 'dueDate'; changes: { newDueDate: string } }
            | { field: 'status'; changes: { newStatus: TaskStatus } }
        )[] = [
                { field: 'title', changes: { newTitle: 'Write English Abstract Content' } },
                { field: 'description', changes: { newDescription: 'Create a 100-word summary in English' } },
                { field: 'dueDate', changes: { newDueDate: '2027-01-15' } },
                { field: 'status', changes: { newStatus: 'Completed' } },
            ];

        for (const { field, changes } of singleFieldUpdates) {
            test(`should successfully update only the ${field} and keep the other fields intact`, { tag: '@smoke' }, async ({ pm, tasksInStorage }) => {
                const expectedTaskValues: {
                    title: string; description: string; dueDate: string; status: TaskStatus
                } = {
                    title: 'newTitle' in changes ? changes.newTitle : tasks[0].title,
                    description: 'newDescription' in changes ? changes.newDescription : tasks[0].description,
                    dueDate: 'newDueDate' in changes ? changes.newDueDate : tasks[0].dueDate,
                    status: 'newStatus' in changes ? changes.newStatus : tasks[0].status,
                };

                await pm.onTaskManagementPage().updateTask(tasks[0].title, changes);

                await expect(pm.onTaskManagementPage().searchByText('Task updated')).toBeVisible();
                await expect(pm.onTaskManagementPage().searchByText(expectedTaskValues.title)).toBeVisible();
                await expect(pm.onTaskManagementPage().searchByText(expectedTaskValues.description)).toBeVisible();
                await expect(pm.onTaskManagementPage().searchByText(formatDate(expectedTaskValues.dueDate))).toBeVisible();
                await expect(pm.onTaskManagementPage().searchByTaskStatus(expectedTaskValues.title, expectedTaskValues.status)).toBeVisible();
            });
        }

        test('should successfully update the task status when clicking the status badge button', async ({ pm, tasksInStorage }) => {
            await pm.onTaskManagementPage().updateTaskStatus(tasks[0].title);

            await expect(pm.onTaskManagementPage().searchByText('Task status updated')).toBeVisible();
            await expect(pm.onTaskManagementPage().searchByTaskStatus(tasks[0].title, 'In progress')).toBeVisible();
        });

        test('should display an error when trying to update a task with an empty title', async ({ pm, tasksInStorage }) => {
            await pm.onTaskManagementPage().updateTask(tasks[0].title, { newTitle: '' });

            await expect(pm.onTaskManagementPage().searchByText('Title is required')).toBeVisible();
        });
    });

    test.describe('task deletion', () => {
        test('should successfully delete an existing task', { tag: '@smoke' }, async ({ pm, tasksInStorage }) => {
            await pm.onTaskManagementPage().deleteTask(tasks[0].title);

            await expect(pm.onTaskManagementPage().searchByText('Task deleted')).toBeVisible();
            await expect(pm.onTaskManagementPage().searchByText(tasks[0].title)).toBeHidden();
        });
    });
});