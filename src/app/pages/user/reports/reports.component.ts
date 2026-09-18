import { CurrencyPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { CardModule } from '@wawjs/ngx-prime/card';
import { ChartModule } from '@wawjs/ngx-prime/chart';
import { TranslateDirective, TranslateService } from '@wawjs/ngx-translate';
import { DEALS_BY_STAGE, KPI_STATS, SALES_TREND, TOP_MANAGERS } from './reports.data';

@Component({
	selector: 'app-reports',
	imports: [CardModule, ChartModule, CurrencyPipe, TranslateDirective],
	templateUrl: './reports.component.html',
	styleUrl: './reports.component.scss',
})
export class ReportsComponent {
	private readonly _translateService = inject(TranslateService);

	readonly kpis = KPI_STATS;
	readonly topManagers = TOP_MANAGERS;

	readonly salesTrend = SALES_TREND;
	readonly dealsByStage = DEALS_BY_STAGE;

	readonly salesTrendHeader = this._translateService.translate('Sales by month');
	readonly dealsByStageHeader = this._translateService.translate('Deals by stage');
	readonly topManagersHeader = this._translateService.translate('Top managers');

	readonly lineChartOptions = {
		plugins: { legend: { display: false } },
		maintainAspectRatio: false,
	};

	readonly doughnutChartOptions = {
		plugins: { legend: { position: 'bottom' } },
		maintainAspectRatio: false,
	};
}
