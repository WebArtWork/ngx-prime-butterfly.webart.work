import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CardModule } from '@wawjs/ngx-prime/card';
import { DatePickerModule } from '@wawjs/ngx-prime/datepicker';
import { TagModule } from '@wawjs/ngx-prime/tag';
import { TranslateDirective, TranslateService } from '@wawjs/ngx-translate';
import { CALENDAR_EVENTS } from './calendar.data';

@Component({
	selector: 'app-calendar',
	imports: [FormsModule, CardModule, DatePickerModule, TagModule, TranslateDirective],
	templateUrl: './calendar.component.html',
	styleUrl: './calendar.component.scss',
})
export class CalendarComponent {
	private readonly _translateService = inject(TranslateService);

	readonly eventsHeader = this._translateService.translate('Events');

	readonly selectedDate = signal(new Date('2026-09-18'));

	readonly eventsForSelectedDate = computed(() => {
		const iso = this._toIso(this.selectedDate());
		return CALENDAR_EVENTS.filter((event) => event.date === iso);
	});

	private _toIso(date: Date): string {
		return date.toISOString().slice(0, 10);
	}
}
