import { test, expect } from '../fixtures';
import { tasks, type TaskStatus } from '../data/tasks';

test.describe('E2E Tests - Task Filter', () => {
    test.beforeEach(async ({ pm, configureAuthenticationState }) => {
        await pm.onTaskManagementPage().goto();
    });

    const filterOptions: { filterOption: 'All' | TaskStatus; visibleTitles: string[]; hiddenTitles: string[] }[] = [
        {
            filterOption: 'All',
            visibleTitles: tasks.map(task => task.title),
            hiddenTitles: []
        },
        {
            filterOption: 'Pending',
            visibleTitles: tasks.filter(task => task.status === 'Pending').map(task => task.title),
            hiddenTitles: tasks.filter(task => task.status !== 'Pending').map(task => task.title)
        },
        {
            filterOption: 'In progress',
            visibleTitles: tasks.filter(task => task.status === 'In progress').map(task => task.title),
            hiddenTitles: tasks.filter(task => task.status !== 'In progress').map(task => task.title)
        },
        {
            filterOption: 'Completed',
            visibleTitles: tasks.filter(task => task.status === 'Completed').map(task => task.title),
            hiddenTitles: tasks.filter(task => task.status !== 'Completed').map(task => task.title)
        },
    ];

    for (const { filterOption, visibleTitles, hiddenTitles } of filterOptions) {
        test(`should filter the tasks using the "${filterOption}" filter option`, async ({ pm, tasksInStorage }) => {
            await pm.onTaskManagementPage().filterBy(filterOption);

            for (const visibleTitle of visibleTitles) {
                await expect(pm.onTaskManagementPage().searchByText(visibleTitle)).toBeVisible();
            }

            for (const hiddenTitle of hiddenTitles) {
                await expect(pm.onTaskManagementPage().searchByText(hiddenTitle)).toBeHidden();
            }
        });
    }
});