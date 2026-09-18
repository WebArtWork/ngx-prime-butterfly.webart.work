export type DealStage = 'new' | 'in-progress' | 'negotiation' | 'won' | 'lost';

export interface Deal {
	id: string;
	title: string;
	client: string;
	amount: number;
	stage: DealStage;
	owner: string;
	closeDate: string;
}

export const DEAL_STAGES: readonly DealStage[] = [
	'new',
	'in-progress',
	'negotiation',
	'won',
	'lost',
];

export const DEAL_STAGE_LABEL: Record<DealStage, string> = {
	new: 'New',
	'in-progress': 'In progress',
	negotiation: 'Negotiation',
	won: 'Won',
	lost: 'Lost',
};

export const DEAL_STAGE_SEVERITY: Record<
	DealStage,
	'info' | 'warn' | 'secondary' | 'success' | 'danger'
> = {
	new: 'info',
	'in-progress': 'warn',
	negotiation: 'secondary',
	won: 'success',
	lost: 'danger',
};
