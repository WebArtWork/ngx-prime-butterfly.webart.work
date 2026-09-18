import type { Task } from './tasks.types';

export const TODO_TASKS: Task[] = [
	{
		id: 't1',
		title: 'Prepare proposal for Acme Corp',
		client: 'Acme Corp',
		assignee: 'Olena Ivanenko',
		dueDate: '2026-09-22',
		priority: 'high',
		status: 'todo',
	},
	{
		id: 't2',
		title: 'Call Globex about renewal terms',
		client: 'Globex',
		assignee: 'Ivan Petrenko',
		dueDate: '2026-09-25',
		priority: 'medium',
		status: 'todo',
	},
	{
		id: 't3',
		title: 'Update pricing sheet',
		client: 'Initech',
		assignee: 'Petro Kovalenko',
		dueDate: '2026-09-30',
		priority: 'low',
		status: 'todo',
	},
];

export const IN_PROGRESS_TASKS: Task[] = [
	{
		id: 't4',
		title: 'Draft CRM implementation plan',
		client: 'Globex',
		assignee: 'Ivan Petrenko',
		dueDate: '2026-09-20',
		priority: 'high',
		status: 'in-progress',
	},
	{
		id: 't5',
		title: 'Collect requirements for mobile MVP',
		client: 'Initech',
		assignee: 'Olena Ivanenko',
		dueDate: '2026-09-24',
		priority: 'medium',
		status: 'in-progress',
	},
];

export const DONE_TASKS: Task[] = [
	{
		id: 't6',
		title: 'Send onboarding email to Umbrella LLC',
		client: 'Umbrella LLC',
		assignee: 'Petro Kovalenko',
		dueDate: '2026-09-12',
		priority: 'low',
		status: 'done',
	},
	{
		id: 't7',
		title: 'Close out lost deal report for Hooli',
		client: 'Hooli',
		assignee: 'Ivan Petrenko',
		dueDate: '2026-09-08',
		priority: 'medium',
		status: 'done',
	},
];
