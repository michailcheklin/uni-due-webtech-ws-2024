import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface Task {
	id: number;
	description: string;
	number: string;
	correctAnswer: string;
}

@Component({
	selector: 'app-tasks',
	templateUrl: './tasks.component.html',
	styleUrls: ['./tasks.component.css'],
	standalone: true,
	imports: [CommonModule, FormsModule],
})
export class TasksComponent {
	tasks: any[] = []; // Store all tasks generated so far
	currentTask: any | null = null; // Store the currently displayed task
	maxTasks = 10; // Maximum number of tasks allowed
	generatedTaskCount = 0; // Track the number of tasks generated
	answerInputs: { [key: number]: string } = {}; // Store user answers
	feedbackMessage: string = ''; // Feedback for user's answer
	conversionType: string = '';
	targetNumberBase: number = -1;

	constructor(private route: ActivatedRoute) {
		this.route.queryParams.subscribe((params) => {
			this.conversionType = params['type'] || 'BIN-DEC'; // Default to BIN-DEC
		});
	}

	generateTask(): any {
		const taskId = this.generatedTaskCount + 1;
		let number: string;
		let description: string;
		let correctAnswer: string;

		switch (this.conversionType) {
			case 'BIN-DEC':
				number = this.generateRandomNumber();
				description = `Convert the binary number ${number} to decimal.`;
				correctAnswer = parseInt(number, 2).toString();
				this.targetNumberBase = 10;
				break;
			case 'DEC-BIN':
				number = Math.floor(Math.random() * 1000).toString(); // Decimal
				description = `Convert the decimal number ${number} to binary.`;
				correctAnswer = parseInt(number, 10).toString(2);
				this.targetNumberBase = 2;
				break;
			case 'BIN-HEX':
				number = this.generateRandomNumber();
				description = `Convert the binary number ${number} to hexadecimal.`;
				correctAnswer = parseInt(number, 2).toString(16).toUpperCase();
				this.targetNumberBase = 16;
				break;
			case 'HEX-BIN':
				number = Math.floor(Math.random() * 255)
					.toString(16)
					.toUpperCase(); // Hexadecimal
				description = `Convert the hexadecimal number ${number} to binary.`;
				correctAnswer = parseInt(number, 16).toString(2);
				this.targetNumberBase = 2;
				break;
			case 'DEC-HEX':
				number = Math.floor(Math.random() * 1000).toString(); // Decimal
				description = `Convert the decimal number ${number} to hexadecimal.`;
				correctAnswer = parseInt(number, 10).toString(16).toUpperCase();
				this.targetNumberBase = 16;
				break;
			case 'HEX-DEC':
				number = Math.floor(Math.random() * 255)
					.toString(16)
					.toUpperCase(); // Hexadecimal
				description = `Convert the hexadecimal number ${number} to decimal.`;
				correctAnswer = parseInt(number, 16).toString();
				this.targetNumberBase = 10;
				break;
			default:
				number = '';
				description = 'Invalid conversion type.';
				correctAnswer = '';
		}
		console.log({ id: taskId, description, number, correctAnswer });
		return { id: taskId, description, number, correctAnswer };
	}

	generateNextTask() {
		if (this.generatedTaskCount < this.maxTasks) {
			this.generatedTaskCount++;
			const newTask = this.generateTask();
			this.tasks.push(newTask);
			this.currentTask = newTask;
			this.feedbackMessage = ''; // Clear feedback when a new task is generated
		} else {
			alert('You have reached the maximum number of tasks.');
		}
	}

	generateRandomNumber(): string {
		if (this.conversionType === 'BIN-DEC') {
			return (Math.random() * 1023).toString(2); // Binary
		} else if (this.conversionType === 'DEC-BIN') {
			return Math.floor(Math.random() * 1000).toString(); // Decimal
		} else if (this.conversionType === 'HEX-BIN') {
			return Math.floor(Math.random() * 255)
				.toString(16)
				.toUpperCase(); // Hexadecimal
		} else if (this.conversionType === 'BIN-HEX') {
			return Math.floor(Math.random() * 256).toString(2);
		}
		return ''; // Default
	}

	getCorrectAnswer(value: string): string {
		if (this.conversionType === 'BIN-DEC') {
			return parseInt(value, 2).toString(10);
		} else if (this.conversionType === 'DEC-BIN') {
			return parseInt(value, 10).toString(2);
		} else if (this.conversionType === 'HEX-BIN') {
			return parseInt(value, 16).toString(2);
		}
		return '';
	}

	checkAnswer(taskId: number, correctAnswer: string) {
		const userAnswer = this.answerInputs[taskId];
		if (userAnswer === correctAnswer) {
			alert(`Task ${taskId}: Correct!`);
		} else {
			alert(`Task ${taskId}: Incorrect. Try again.`);
		}
	}

	submitAnswer() {
		if (this.currentTask) {
			const userAnswer = this.answerInputs[this.currentTask.id];
			if (
				parseInt(userAnswer, this.targetNumberBase) ===
				parseInt(this.currentTask.correctAnswer, this.targetNumberBase)
			) {
				this.feedbackMessage = 'Correct!';
			} else {
				this.feedbackMessage = 'Wrong. Try again!';
			}
		}
	}
}
