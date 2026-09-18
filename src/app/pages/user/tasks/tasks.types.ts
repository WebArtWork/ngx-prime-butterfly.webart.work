export type TaskStatus = 'todo' | 'in-progress' | 'done';
export type TaskPriority = 'low' | 'medium' | 'high';

export interface Task {
	id: string;
	title: string;
	client: string;
	assignee: string;
	dueDate: string;
	priority: TaskPriority;
	status: TaskStatus;
}

export const TASK_PRIORITY_LABEL: Record<TaskPriority, string> = {
	low: 'Low',
	medium: 'Medium',
	high: 'High',
};

export const TASK_PRIORITY_SEVERITY: Record<TaskPriority, 'info' | 'warn' | 'danger'> = {
	low: 'info',
	medium: 'warn',
	high: 'danger',
};
