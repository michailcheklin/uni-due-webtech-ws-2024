import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
	LABEL_OF_EXERCISE_TYPES_TO_LINKS_MAP,
	AMOUNT_OF_EXERCISES_PER_TASK,
} from '../../module/sharedconstants';

@Component({
	selector: 'app-tasks',
	templateUrl: './tasks.component.html',
	styleUrls: ['./tasks.component.css'],
	standalone: true,
	imports: [CommonModule, FormsModule],
})
export class TasksComponent implements OnInit {
	taskID: string | null = '';
	taskType: string | null = '';
	answerInputs: string[] = Array(AMOUNT_OF_EXERCISES_PER_TASK).fill('');
	tasks: {
		index: number;
		taskName: string;
		correctAnswer: string;
	}[] = [];
	sourceBase: number = 0;
	targetBase: number = 0;

	constructor(private route: ActivatedRoute) {}

	ngOnInit() {
		this.taskID = this.route.snapshot.paramMap.get('taskID');
		this.taskType = this.route.snapshot.paramMap.get('type');

		const entry = LABEL_OF_EXERCISE_TYPES_TO_LINKS_MAP.find(
			(item) => item.abbreviation === this.taskType
		);

		if (entry) {
			this.sourceBase = entry.sourceBase;
			this.targetBase = entry.targetBase;
		}

		for (let i = 0; i < AMOUNT_OF_EXERCISES_PER_TASK; i++) {
			const randomNumber: number = this.generateRandomNumber();
			debugger;
			this.tasks.push({
				index: i,
				taskName: randomNumber.toString(this.sourceBase),
				correctAnswer: randomNumber.toString(this.targetBase),
			});
			debugger;
		}
		debugger;
	}

	generateRandomNumber(): number {
		return Math.floor(Math.random() * 1000);
	}

	redirectToResults() {
		alert('Redirect to Results coming soon.');
	}

	getNameOfNumberBase(baseNumber: number) {
		switch (baseNumber) {
			case 2:
				return 'Binary';
			case 10:
				return 'Decimal';
			case 16:
				return 'Hexadecimal';
			default:
				return 'Invalid';
		}
	}
}
