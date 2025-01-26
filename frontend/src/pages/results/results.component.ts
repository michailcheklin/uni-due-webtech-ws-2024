import { ActivatedRoute } from '@angular/router';
import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { TaskService } from '../../services/task-service/task-service.service';
import * as ConversionHelper from './conversion-helper';


@Component({
	selector: 'app-results',
	imports: [CommonModule],
	templateUrl: './results.component.html',
	styleUrl: './results.component.css',
})
export class ResultsComponent {
	taskType: string = '';
	tasks: any[] = []; 			// Store tasks fetched from the backend
	taskId: string = ''; 		// Store the taskID from the URL
	errorMessage: string = ''; 	// For error handling
	taskSrc: string = '';		// String of teh conversion source
	taskDst: string = '';		// String of the conversion destination
	explanation = '';

	constructor(private route: ActivatedRoute, private http: HttpClient) {}

	taskService = inject(TaskService);

	ngOnInit() {
		// Get taskID from the route that will look like: /results/:taskID
		this.route.paramMap.subscribe((params) => {
			this.taskId = params.get('taskID') || ''; 	// Retrieve taskID
			if (this.taskId) {
				this.fetchTaskData(); 					// Fetch data for the given taskID
			} else {
				this.errorMessage = 'Task ID not found';// Handle possible errors for manually entered IDs
			}
		});
	}

	fetchTaskData() {
		// Here, ` must be used because using ' would treat ${} as a string literal
		this.taskService.getTypeOfTaskByID(this.taskId).subscribe((data) => {
			this.taskType = data.type;				// Know the conversion types involved
		});

		this.taskService.getAnswersOfTaskByID(this.taskId).subscribe({
			next: (data) => {
				console.log(data);
				this.tasks = data.answers || [];
				this.processTasks(this.tasks);
			},
			error: (error) => {
				this.errorMessage =
					'Failed to fetch data, try to refresh the page.';
				console.error(error);
			},
		});
	}

	processTasks(tasks: any[]) {
		this.tasks = tasks.map((task) => {
			console.log(task);
			const taskName = task.taskName;
			// Setting the strings depending on the case
			switch (this.taskType) {
				case 'bin-dec':
					this.taskSrc = 'binary';
					this.taskDst = 'decimal';
					break;
				case 'bin-hex':
					this.taskSrc = 'binary';
					this.taskDst = 'hexadecimal';
					break;
				case 'dec-bin':
					this.taskSrc = 'decimal';
					this.taskDst = 'binary';
					break;
				case 'dec-hex':
					this.taskSrc = 'decimal';
					this.taskDst = 'hexadecimal';
					break;
				case 'hex-bin':
					this.taskSrc = 'hexadecimal';
					this.taskDst = 'binary';
					break;
				case 'hex-dec':
					this.taskSrc = 'hexadecimal';
					this.taskDst = 'decimal';
					break;
				default:
					this.taskSrc = 'unknown';
					this.taskDst = 'unknown';
					break;
			}

			return {
				...task,
				givenAnswer: task.givenAnswer, 	// Default empty givenAnswer to "0"
				expanded: false, 				// Add expanded property (default as false)
				correct: task.givenAnswer === task.correctAnswer, // Check if givenAnswer matches correctAnswer
				taskName,
			};
		});
	}

	get performanceMessage(): string {
		const correctCount = this.tasks.filter((task) => task.correct).length;
		// Set the motivational message at the top of the results page
		if (correctCount === 10) {
			return 'Excellent! You got all answers correct!';
		} else if (correctCount >= 8) {
			return 'Great job! You scored above 80%';
		} else if (correctCount >= 5) {
			return 'Good effort! You scored above 50%';
		} else {
			return 'Keep practicing! You can improve!';
		}
	}

	toggleExpand(selectedTask: any) {
		if (selectedTask.expanded) { // If this task was expanded, close all on click
			this.tasks.forEach((task) => (task.expanded = false));
		} else {					 // Otherwise, close all and expand the clicked one
			this.tasks.forEach((task) => (task.expanded = false));
			selectedTask.expanded = true;
		}
		this.explanation = '';		 // In all cases, reset the explanation
	}

	explainConversion(
		taskSrc: string,
		taskDst: string,
		taskName: string,
		correctAnswer: string
	): string {
		let explanation = `Converting ${taskName} from ${taskSrc} to ${taskDst}:\n`;

		const givenTask = taskName;
		// Binary to Decimal
		if (taskSrc === 'binary' && taskDst === 'decimal') {
			explanation = ConversionHelper.convertBinaryToDecimalExplanation(
				givenTask,
				correctAnswer
			);
		}
		// Decimal to Binary
		else if (taskSrc === 'decimal' && taskDst === 'binary') {
			explanation = ConversionHelper.convertDecimalToBinaryExplanation(
				givenTask,
				correctAnswer
			);
		}
		// Binary to Hexadecimal
		else if (taskSrc === 'binary' && taskDst === 'hexadecimal') {
			explanation = ConversionHelper.convertBinaryToHexExplanation(
				givenTask,
				correctAnswer
			);
		}
		// Hexadecimal to Binary
		else if (taskSrc === 'hexadecimal' && taskDst === 'binary') {
			explanation = ConversionHelper.convertHexToBinaryExplanation(
				givenTask,
				correctAnswer
			);
		}
		// Decimal to Hexadecimal
		else if (taskSrc === 'decimal' && taskDst === 'hexadecimal') {
			explanation = ConversionHelper.convertDecimalToHexExplanation(
				givenTask,
				correctAnswer
			);
		}
		// Hexadecimal to Decimal
		else if (taskSrc === 'hexadecimal' && taskDst === 'decimal') {
			explanation = ConversionHelper.convertHexToDecimalExplanation(
				givenTask,
				correctAnswer
			);
		}

		return explanation;
	}

}
