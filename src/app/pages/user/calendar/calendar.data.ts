import type { CalendarEvent } from './calendar.types';

export const CALENDAR_EVENTS: readonly CalendarEvent[] = [
	{ date: '2026-09-18', time: '09:00', title: 'Team standup', client: '' },
	{ date: '2026-09-18', time: '13:30', title: 'Proposal review', client: 'Acme Corp' },
	{ date: '2026-09-19', time: '11:00', title: 'Contract call', client: 'Globex' },
	{ date: '2026-09-22', time: '15:00', title: 'Kickoff meeting', client: 'Initech' },
	{ date: '2026-09-25', time: '10:00', title: 'Renewal discussion', client: 'Umbrella LLC' },
];
