import { Component, inject } from '@angular/core';
import { ButtonWithLinkComponent } from '../../../components/button-with-link/button-with-link.component';
import { HttpClient } from '@angular/common/http';
import { apiURL } from '../../../module/sharedconstants';

@Component({
	selector: 'app-tutorial.hex2dec',
	imports: [ButtonWithLinkComponent],
	templateUrl: './tutorial.hex2dec.component.html',
	styleUrl: './tutorial.hex2dec.component.css',
})
export class TutorialHex2decComponent {
	httpClient = inject(HttpClient);
	taskID: string = '';

	ngOnInit() {
		this.httpClient
			.post(`${apiURL}/tasks/create-task`, { type: 'hex-dec' })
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
