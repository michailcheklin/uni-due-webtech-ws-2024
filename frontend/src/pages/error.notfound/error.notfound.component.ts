import { Component, inject } from '@angular/core';
import { RouterModule, Router } from '@angular/router';

@Component({
	selector: 'app-error.notfound',
	imports: [],
	templateUrl: './error.notfound.component.html',
	styleUrl: './error.notfound.component.css',
})
export class ErrorNotfoundComponent {
	router = inject(Router);

	changeRoute(newRoute: string) {
		this.router.navigate([newRoute]);
		console.log(`Navigating to ${newRoute}`);
	}
}
