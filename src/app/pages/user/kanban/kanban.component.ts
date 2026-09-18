import { CurrencyPipe } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CardModule } from '@wawjs/ngx-prime/card';
import { OrderListModule } from '@wawjs/ngx-prime/orderlist';
import { TranslateService } from '@wawjs/ngx-translate';
import { DEALS } from '../deals/deals.data';
import { DEAL_STAGES, type Deal, type DealStage } from '../deals/deals.types';

@Component({
	selector: 'app-kanban',
	imports: [FormsModule, OrderListModule, CardModule, CurrencyPipe],
	templateUrl: './kanban.component.html',
	styleUrl: './kanban.component.scss',
})
export class KanbanComponent {
	private readonly _translateService = inject(TranslateService);

	readonly stages = DEAL_STAGES;

	readonly columns: Record<DealStage, ReturnType<typeof signal<Deal[]>>> = Object.fromEntries(
		DEAL_STAGES.map((stage) => [stage, signal(DEALS.filter((deal) => deal.stage === stage))]),
	) as Record<DealStage, ReturnType<typeof signal<Deal[]>>>;

	private readonly _stageHeader: Record<DealStage, string> = {
		new: 'New',
		'in-progress': 'In progress',
		negotiation: 'Negotiation',
		won: 'Won',
		lost: 'Lost',
	};

	private readonly _headers = Object.fromEntries(
		DEAL_STAGES.map((stage) => [stage, this._translateService.translate(this._stageHeader[stage])]),
	) as Record<DealStage, ReturnType<TranslateService['translate']>>;

	header(stage: DealStage): string {
		return this._headers[stage]();
	}

	total(stage: DealStage): number {
		return this.columns[stage]().reduce((sum, deal) => sum + deal.amount, 0);
	}
}
