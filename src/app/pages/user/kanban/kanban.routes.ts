import { Routes } from '@angular/router';

export const routes: Routes = [
	{
		path: '',
		loadComponent: () => import('./kanban.component').then((m) => m.KanbanComponent),
	},
];
