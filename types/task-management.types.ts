import type { TaskStatus } from '../data/tasks';

export type TaskUpdateValues = {
    newTitle: string;
    newDescription: string;
    newDueDate: string;
    newStatus: TaskStatus;
};

export type SingleFieldTaskUpdate = {
    field: string;
    changes: Partial<TaskUpdateValues>;
};

export type ExpectedTaskValues = {
    title: string;
    description: string;
    dueDate: string;
    status: TaskStatus;
};