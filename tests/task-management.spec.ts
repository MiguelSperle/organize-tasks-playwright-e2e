import { test, expect } from '../fixtures';
import { AUTH_STATE_PATH } from '../constants';
import { tasks } from '../data/tasks';
import { formatDate } from '../utils/date';
import type * as TMT from '../types/task-management.types';

test.use({ storageState: AUTH_STATE_PATH });

test.describe('task management', () => {
    test.beforeEach(async ({ pm }) => {
        await pm.onTaskManagementPage().goto();
    });

    test('should successfully create a task', { tag: '@smoke' }, async ({ pm }) => {
        await pm.onTaskManagementPage().createTask(
            tasks[0].title, tasks[0].description, tasks[0].dueDate, tasks[0].status
        );

        await expect(pm.onTaskManagementPage().searchByText('Task created')).toBeVisible();
        await expect(pm.onTaskManagementPage().searchByText(tasks[0].title)).toBeVisible();
    });

    test('should successfully update an existing task completely', async ({ pm, taskInStorage }) => {
        const taskUpdateValues: TMT.TaskUpdateValues = {
            newTitle: 'Write Portuguese Abstract',
            newDescription: 'Create a 200-word summary in Portuguese',
            newDueDate: '2027-03-03',
            newStatus: 'In progress'
        };

        await pm.onTaskManagementPage().updateTask({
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

    const singleFieldUpdates: TMT.SingleFieldTaskUpdate[] = [
        { field: 'title', changes: { newTitle: 'Write English Abstract Content' } },
        { field: 'description', changes: { newDescription: 'Create a 100-word summary in English' } },
        { field: 'dueDate', changes: { newDueDate: '2027-01-15' } },
        { field: 'status', changes: { newStatus: 'Completed' } },
    ];

    for (const { field, changes } of singleFieldUpdates) {
        test(`should successfully update only the ${field} and preserves the other fields`, async ({ pm, taskInStorage }) => {
            const expectedTaskValues: TMT.ExpectedTaskValues = {
                title: changes.newTitle ?? tasks[0].title,
                description: changes.newDescription ?? tasks[0].description,
                dueDate: changes.newDueDate ?? tasks[0].dueDate,
                status: changes.newStatus ?? tasks[0].status,
            };

            await pm.onTaskManagementPage().updateTask(changes);

            await expect(pm.onTaskManagementPage().searchByText('Task updated')).toBeVisible();
            await expect(pm.onTaskManagementPage().searchByText(expectedTaskValues.title)).toBeVisible();
            await expect(pm.onTaskManagementPage().searchByText(expectedTaskValues.description)).toBeVisible();
            await expect(pm.onTaskManagementPage().searchByText(formatDate(expectedTaskValues.dueDate))).toBeVisible();
            await expect(pm.onTaskManagementPage().searchByTaskStatus(expectedTaskValues.title, expectedTaskValues.status)).toBeVisible();
        });
    }

    test('should successfully delete an existing task', async ({ pm, taskInStorage }) => {
        await pm.onTaskManagementPage().deleteTask();

        await expect(pm.onTaskManagementPage().searchByText('Task deleted')).toBeVisible();
        await expect(pm.onTaskManagementPage().searchByText(tasks[0].title)).toBeHidden();
    });
});