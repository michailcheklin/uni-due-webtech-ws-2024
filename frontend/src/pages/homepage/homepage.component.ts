import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { LABEL_OF_EXERCISE_TYPES_TO_LINKS_MAP } from '../../module/sharedconstants';
import { ButtonWithLinkComponent } from '../../components/button-with-link/button-with-link.component';

@Component({
	selector: 'app-homepage',
	imports: [CommonModule, ButtonWithLinkComponent],
	templateUrl: './homepage.component.html',
	styleUrl: './homepage.component.css',
})
export class HomepageComponent {
	labelLinkMap = LABEL_OF_EXERCISE_TYPES_TO_LINKS_MAP;
}
