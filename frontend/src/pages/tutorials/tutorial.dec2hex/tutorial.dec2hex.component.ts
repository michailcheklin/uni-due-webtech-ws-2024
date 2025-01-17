import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
	selector: 'app-tutorial.dec2hex',
	imports: [],
	templateUrl: './tutorial.dec2hex.component.html',
	styleUrl: './tutorial.dec2hex.component.css',
})
export class TutorialDec2hexComponent {
	constructor(private router: Router) {}
	
	  startTasks() {
		this.router.navigate(['/tasks/dec2hex'], { queryParams: { type: 'DEC-HEX' } });
	  }
}
