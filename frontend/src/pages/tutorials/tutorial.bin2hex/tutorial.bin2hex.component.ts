import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
	selector: 'app-tutorial.bin2hex',
	imports: [],
	templateUrl: './tutorial.bin2hex.component.html',
	styleUrl: './tutorial.bin2hex.component.css',
})
export class TutorialBin2hexComponent {
	constructor(private router: Router) {}

  startTasks() {
    this.router.navigate(['/tasks/bin2hex'], { queryParams: { type: 'BIN-HEX' } });
  }
}
