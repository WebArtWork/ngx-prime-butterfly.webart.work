import { CurrencyPipe } from '@angular/common';
import { Component } from '@angular/core';
import { CardModule } from '@wawjs/ngx-prime/card';
import { TableModule } from '@wawjs/ngx-prime/table';
import { TagModule } from '@wawjs/ngx-prime/tag';
import { TranslateDirective } from '@wawjs/ngx-translate';
import { DEALS } from './deals.data';
import {
	DEAL_STAGE_LABEL,
	DEAL_STAGE_SEVERITY,
	DEAL_STAGES,
	type DealStage,
} from './deals.types';

@Component({
	selector: 'app-deals',
	imports: [CardModule, TableModule, TagModule, CurrencyPipe, TranslateDirective],
	templateUrl: './deals.component.html',
	styleUrl: './deals.component.scss',
})
export class DealsComponent {
	readonly deals = DEALS;

	stageLabel(stage: DealStage): string {
		return DEAL_STAGE_LABEL[stage];
	}

	stageSeverity(stage: DealStage) {
		return DEAL_STAGE_SEVERITY[stage];
	}

	readonly summary = DEAL_STAGES.map((stage) => {
		const stageDeals = DEALS.filter((deal) => deal.stage === stage);

		return {
			stage,
			count: stageDeals.length,
			total: stageDeals.reduce((sum, deal) => sum + deal.amount, 0),
		};
	});
}
