import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { OrderListModule } from '@wawjs/ngx-prime/orderlist';
import { TagModule } from '@wawjs/ngx-prime/tag';
import { TranslateDirective, TranslateService } from '@wawjs/ngx-translate';
import { DONE_TASKS, IN_PROGRESS_TASKS, TODO_TASKS } from './tasks.data';
import { TASK_PRIORITY_LABEL, TASK_PRIORITY_SEVERITY, type TaskPriority } from './tasks.types';

@Component({
	selector: 'app-tasks',
	imports: [FormsModule, OrderListModule, TagModule, TranslateDirective],
	templateUrl: './tasks.component.html',
	styleUrl: './tasks.component.scss',
})
export class TasksComponent {
	private readonly _translateService = inject(TranslateService);

	readonly todo = signal(TODO_TASKS);
	readonly inProgress = signal(IN_PROGRESS_TASKS);
	readonly done = signal(DONE_TASKS);

	readonly todoHeader = this._translateService.translate('To do');
	readonly inProgressHeader = this._translateService.translate('In progress');
	readonly doneHeader = this._translateService.translate('Done');

	priorityLabel(priority: TaskPriority): string {
		return TASK_PRIORITY_LABEL[priority];
	}

	prioritySeverity(priority: TaskPriority) {
		return TASK_PRIORITY_SEVERITY[priority];
	}
}
