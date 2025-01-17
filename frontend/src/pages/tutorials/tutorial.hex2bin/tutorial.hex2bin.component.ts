import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
	selector: 'app-tutorial.hex2bin',
	imports: [],
	templateUrl: './tutorial.hex2bin.component.html',
	styleUrl: './tutorial.hex2bin.component.css',
})
export class TutorialHex2binComponent {
	
	constructor(private router: Router) {}

  startTasks() {
    this.router.navigate(['/tasks/hex2bin'], { queryParams: { type: 'HEX-BIN' } });
  }
}
