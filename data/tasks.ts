export type TaskStatus = 'Pending' | 'In progress' | 'Completed';

type Task = {
    id: number;
    title: string;
    description: string;
    dueDate: string;
    status: TaskStatus;
};

export const tasks: Task[] = [
    {
        id: 1,
        title: 'Write English Abstract',
        description: 'Create a 200-word summary in English',
        dueDate: '2027-03-02',
        status: 'Pending'
    },
    {
        id: 2,
        title: 'Write Spanish Abstract',
        description: 'Create a 200-word summary in Spanish',
        dueDate: '2027-02-01',
        status: 'In progress'
    },
    {
        id: 3,
        title: 'Write French Abstract',
        description: 'Create a 200-word summary in French',
        dueDate: '2027-01-01',
        status: 'Completed'
    }
];