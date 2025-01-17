import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
	selector: 'app-tutorial.dec2bin',
	imports: [],
	templateUrl: './tutorial.dec2bin.component.html',
	styleUrl: './tutorial.dec2bin.component.css',
})
export class TutorialDec2binComponent {constructor(private router: Router) {}

startTasks() {
  this.router.navigate(['/tasks/dec2bin'], { queryParams: { type: 'DEC-BIN' } });
}}
