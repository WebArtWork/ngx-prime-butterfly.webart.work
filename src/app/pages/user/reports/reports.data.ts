export interface KpiStat {
	label: string;
	value: string;
	change: string;
	trend: 'up' | 'down';
	icon: string;
}

export const KPI_STATS: readonly KpiStat[] = [
	{ label: 'Revenue', value: '$76,300', change: '+8.2%', trend: 'up', icon: 'pi pi-wallet' },
	{ label: 'New deals', value: '24', change: '+3', trend: 'up', icon: 'pi pi-briefcase' },
	{ label: 'Lead conversion', value: '32%', change: '+2.4%', trend: 'up', icon: 'pi pi-percentage' },
	{ label: 'Avg. deal size', value: '$3,180', change: '-1.1%', trend: 'down', icon: 'pi pi-chart-line' },
];

export const SALES_TREND = {
	labels: ['Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep'],
	datasets: [
		{
			label: 'Sales',
			data: [42, 48, 51, 60, 58, 67, 76],
			borderColor: '#60a5fa',
			backgroundColor: 'rgba(96, 165, 250, 0.2)',
			fill: true,
			tension: 0.4,
		},
	],
};

export const DEALS_BY_STAGE = {
	labels: ['New', 'In progress', 'Negotiation', 'Won', 'Lost'],
	datasets: [
		{
			data: [2, 2, 1, 1, 1],
			backgroundColor: ['#60a5fa', '#facc15', '#a78bfa', '#4ade80', '#f87171'],
		},
	],
};

export interface TopManager {
	name: string;
	deals: number;
	amount: number;
}

export const TOP_MANAGERS: readonly TopManager[] = [
	{ name: 'Olena Ivanenko', deals: 3, amount: 41700 },
	{ name: 'Ivan Petrenko', deals: 2, amount: 21500 },
	{ name: 'Petro Kovalenko', deals: 2, amount: 14100 },
];
