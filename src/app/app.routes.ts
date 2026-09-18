import { Routes } from '@angular/router';
import { MetaGuard } from '@wawjs/ngx-core';
import { adminsGuard, authenticatedGuard, guestGuard } from '@wawjs/ngx-bos';

export const routes: Routes = [
	{
		path: '',
		redirectTo: 'sign',
		pathMatch: 'full',
	},
	{
		path: '',
		canActivate: [guestGuard],
		loadComponent: () =>
			import('./layouts/guest/guest.component').then(
				(m) => m.GuestComponent,
			),
		children: [
			{
				path: 'sign',
				canActivate: [MetaGuard],
				data: {
					meta: {
						title: 'Вхід',
					},
				},
				loadChildren: () =>
					import('./pages/guest/sign/sign.routes').then(
						(m) => m.routes,
					),
			},
		],
	},
	{
		path: '',
		canActivate: [authenticatedGuard],
		loadComponent: () =>
			import('./layouts/user/user.component').then(
				(m) => m.UserComponent,
			),
		children: [
			{
				path: 'dashboard',
				canActivate: [MetaGuard],
				data: {
					meta: {
						title: 'Панель',
					},
				},
				loadChildren: () =>
					import('./pages/user/dashboard/dashboard.routes').then(
						(m) => m.routes,
					),
			},
			{
				path: 'profile',
				canActivate: [MetaGuard],
				data: {
					meta: {
						title: 'Мій профіль',
					},
				},
				loadChildren: () =>
					import('./pages/user/profile/profile.routes').then(
						(m) => m.routes,
					),
			},
			{
				path: 'settings',
				canActivate: [MetaGuard],
				data: {
					meta: {
						title: 'Мої налаштування',
					},
				},
				loadChildren: () =>
					import('./pages/user/settings/settings.routes').then(
						(m) => m.routes,
					),
			},
			{
				path: 'deals',
				canActivate: [MetaGuard],
				data: {
					meta: {
						title: 'Угоди',
					},
				},
				loadChildren: () =>
					import('./pages/user/deals/deals.routes').then(
						(m) => m.routes,
					),
			},
			{
				path: 'tasks',
				canActivate: [MetaGuard],
				data: {
					meta: {
						title: 'Задачі',
					},
				},
				loadChildren: () =>
					import('./pages/user/tasks/tasks.routes').then(
						(m) => m.routes,
					),
			},
			{
				path: 'calendar',
				canActivate: [MetaGuard],
				data: {
					meta: {
						title: 'Календар',
					},
				},
				loadChildren: () =>
					import('./pages/user/calendar/calendar.routes').then(
						(m) => m.routes,
					),
			},
			{
				path: 'reports',
				canActivate: [MetaGuard],
				data: {
					meta: {
						title: 'Звіти',
					},
				},
				loadChildren: () =>
					import('./pages/user/reports/reports.routes').then(
						(m) => m.routes,
					),
			},
			{
				path: 'kanban',
				canActivate: [MetaGuard],
				data: {
					meta: {
						title: 'Канбан',
					},
				},
				loadChildren: () =>
					import('./pages/user/kanban/kanban.routes').then(
						(m) => m.routes,
					),
			},
			{
				path: 'contacts',
				canActivate: [MetaGuard],
				data: {
					meta: {
						title: 'Контакти',
					},
				},
				loadChildren: () =>
					import('./pages/user/contacts/contacts.routes').then(
						(m) => m.routes,
					),
			},
		],
	},
	{
		path: 'admin',
		canActivate: [adminsGuard],
		loadComponent: () =>
			import('./layouts/user/user.component').then(
				(m) => m.UserComponent,
			),
		children: [
			{
				path: 'users',
				canActivate: [MetaGuard],
				data: {
					meta: {
						title: 'Користувачі',
					},
				},
				loadChildren: () =>
					import('@wawjs/ngx-bos').then((m) => m.usersRoutes),
			},
			{
				path: 'clients',
				canActivate: [MetaGuard],
				data: {
					meta: {
						title: 'Клієнти',
					},
				},
				loadChildren: () =>
					import('@wawjs/ngx-bos').then((m) => m.clientsRoutes),
			},
			{
				path: 'forms',
				canActivate: [MetaGuard],
				data: {
					meta: {
						title: 'Форми',
					},
				},
				loadChildren: () =>
					import('@wawjs/ngx-bos').then((m) => m.formsRoutes),
			},
			{
				path: 'form/:formId',
				canActivate: [MetaGuard],
				data: {
					meta: {
						title: 'Форми',
					},
				},
				loadChildren: () =>
					import('@wawjs/ngx-bos').then((m) => m.formRoutes),
			},
		],
	},
	{
		path: '**',
		redirectTo: 'profile',
		pathMatch: 'full',
	},
];
