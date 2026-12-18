import { test, expect } from '../fixtures';
import { AUTHENTICATION_STATE_PATH } from '../constants';
import { tasks, TaskStatus } from '../data/tasks';

test.use({ storageState: AUTHENTICATION_STATE_PATH });

test.describe('E2E Tests - Task Filter', () => {
    test.beforeEach(async ({ pm }) => {
        await pm.onTaskManagementPage().goto();
    });

    const statusFilterOptions: {
        option: 'All' | TaskStatus; visibleTitles: string[]; hiddenTitles: string[]
    }[] = [
            {
                option: 'All',
                visibleTitles: tasks.map(task => task.title),
                hiddenTitles: []
            },
            {
                option: 'Pending',
                visibleTitles: tasks.filter(task => task.status === 'Pending').map(task => task.title),
                hiddenTitles: tasks.filter(task => task.status !== 'Pending').map(task => task.title)
            },
            {
                option: 'In progress',
                visibleTitles: tasks.filter(task => task.status === 'In progress').map(task => task.title),
                hiddenTitles: tasks.filter(task => task.status !== 'In progress').map(task => task.title)
            },
            {
                option: 'Completed',
                visibleTitles: tasks.filter(task => task.status === 'Completed').map(task => task.title),
                hiddenTitles: tasks.filter(task => task.status !== 'Completed').map(task => task.title)
            },
        ];

    for (const { option, visibleTitles, hiddenTitles } of statusFilterOptions) {
        test(`should filter the tasks using the "${option}" option`, async ({ pm, tasksInStorage }) => {
            await pm.onTaskManagementPage().filterTasksByStatus(option);

            for (const visibleTitle of visibleTitles) {
                await expect(pm.onTaskManagementPage().searchByText(visibleTitle)).toBeVisible();
            }

            for (const hiddenTitle of hiddenTitles) {
                await expect(pm.onTaskManagementPage().searchByText(hiddenTitle)).toBeHidden();
            }
        });
    }
});