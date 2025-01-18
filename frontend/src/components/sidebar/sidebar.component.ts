import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { LABEL_OF_EXERCISE_TYPES_TO_LINKS_MAP } from '../../module/sharedconstants';
import { ButtonWithLinkComponent } from '../button-with-link/button-with-link.component';
import { changeRoute } from '../../module/sharedconstants';

@Component({
	selector: 'app-sidebar',
	imports: [CommonModule, ButtonWithLinkComponent],
	templateUrl: './sidebar.component.html',
	styleUrl: './sidebar.component.css',
})
export class SidebarComponent {
	router = inject(Router);
	sidebarLinkMap = LABEL_OF_EXERCISE_TYPES_TO_LINKS_MAP;
	ngOnInit() {}

	navigateToHomepage = () => changeRoute(this.router, '', {});
}
