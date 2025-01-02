import { Component, inject } from '@angular/core';
import { RouterModule, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { LABEL_OF_EXERCISE_TYPES_TO_LINKS_MAP } from '../../module/sharedconstants';
import { ButtonWithLinkComponent } from '../button-with-link/button-with-link.component';

@Component({
	selector: 'app-sidebar',
	imports: [CommonModule, ButtonWithLinkComponent],
	templateUrl: './sidebar.component.html',
	styleUrl: './sidebar.component.css',
})
export class SidebarComponent {
	router = inject(Router);
	sidebarLinkMap = LABEL_OF_EXERCISE_TYPES_TO_LINKS_MAP;
	ngOnInit() {
		console.log(this.sidebarLinkMap); // Log the data to the console to ensure it's populated
	}

	changeRoute(newRoute: string) {
		this.router.navigate([newRoute]);
		console.log(`Navigating to ${newRoute}`);
	}
}
