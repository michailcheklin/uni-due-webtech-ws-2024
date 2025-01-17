import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
	selector: 'app-tutorial.hex2dec',
	imports: [],
	templateUrl: './tutorial.hex2dec.component.html',
	styleUrl: './tutorial.hex2dec.component.css',
})
export class TutorialHex2decComponent {
	
		constructor(private router: Router) {}
	
	  startTasks() {
		this.router.navigate(['/tasks/hex2dec'], { queryParams: { type: 'HEX-DEC' } });
	  }
}
