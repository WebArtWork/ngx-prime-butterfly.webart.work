import { Component } from '@angular/core';
import { CardModule } from '@wawjs/ngx-prime/card';
import { TagModule } from '@wawjs/ngx-prime/tag';
import { TranslateDirective } from '@wawjs/ngx-translate';
import { CONTACTS } from './contacts.data';

@Component({
	selector: 'app-contacts',
	imports: [CardModule, TagModule, TranslateDirective],
	templateUrl: './contacts.component.html',
	styleUrl: './contacts.component.scss',
})
export class ContactsComponent {
	readonly contacts = CONTACTS;
}
