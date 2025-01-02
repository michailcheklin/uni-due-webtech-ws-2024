import { Component, inject, Input } from '@angular/core';
import { RouterModule, Router } from '@angular/router';

@Component({
	selector: 'app-button-with-link',
	imports: [],
	templateUrl: './button-with-link.component.html',
	styleUrl: './button-with-link.component.css',
})
export class ButtonWithLinkComponent {
	router = inject(Router);

	@Input() text: string = '';
	@Input() route: string = '';

	changeRoute(newRoute: string) {
		this.router.navigate([newRoute]);
		console.log(`Navigating to ${newRoute}`);
	}
}
