import { Component, inject } from '@angular/core';
import { ButtonWithLinkComponent } from '../../../components/button-with-link/button-with-link.component';
import { HttpClient } from '@angular/common/http';
import { apiURL } from '../../../module/sharedconstants';

@Component({
	selector: 'app-tutorial.dec2bin',
	imports: [ButtonWithLinkComponent],
	templateUrl: './tutorial.dec2bin.component.html',
	styleUrl: './tutorial.dec2bin.component.css',
})
export class TutorialDec2binComponent {
	httpClient = inject(HttpClient);
	taskID: string = '';

	ngOnInit() {
		this.httpClient
			.post(`${apiURL}/tasks/create-task`, { type: 'dec-bin' })
			.subscribe(
				(response: any) => {
					this.taskID = response.taskID;
				},
				(error: any) => {
					console.error('Error creating task:', error);
				}
			);
	}
}
