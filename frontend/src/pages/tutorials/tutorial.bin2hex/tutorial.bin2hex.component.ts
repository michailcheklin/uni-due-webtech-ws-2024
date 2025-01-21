import { Component, inject } from '@angular/core';
import { ButtonWithLinkComponent } from '../../../components/button-with-link/button-with-link.component';
import { apiURL } from '../../../module/sharedconstants';
import { HttpClient } from '@angular/common/http';

@Component({
	selector: 'app-tutorial.bin2hex',
	imports: [ButtonWithLinkComponent],
	templateUrl: './tutorial.bin2hex.component.html',
	styleUrl: './tutorial.bin2hex.component.css',
})
export class TutorialBin2hexComponent {
	httpClient = inject(HttpClient);
	taskID: string = '';

	ngOnInit() {
		this.httpClient
			.post(`${apiURL}/tasks/create-task`, { type: 'bin-hex' })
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
