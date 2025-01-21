import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ButtonWithLinkComponent } from '../../../components/button-with-link/button-with-link.component';
import { HttpClient } from '@angular/common/http';
import { apiURL } from '../../../module/sharedconstants';

@Component({
	selector: 'app-tutorial-bin2dec',
	templateUrl: './tutorial.bin2dec.component.html',
	styleUrls: ['./tutorial.bin2dec.component.css'],
	standalone: true,
	imports: [CommonModule, ButtonWithLinkComponent], // Import necessary modules
})
export class TutorialBin2decComponent implements OnInit {
	httpClient = inject(HttpClient);
	taskID: string = '';

	ngOnInit() {
		this.httpClient
			.post(`${apiURL}/tasks/create-task`, { type: 'bin-dec' })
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
