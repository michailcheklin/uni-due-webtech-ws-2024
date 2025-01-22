import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { CONVERSION_MODE_DATA } from '../../module/sharedconstants';
import { ButtonWithLinkComponent } from '../../components/button-with-link/button-with-link.component';

@Component({
	selector: 'app-homepage',
	imports: [CommonModule, ButtonWithLinkComponent],
	templateUrl: './homepage.component.html',
	styleUrl: './homepage.component.css',
})
export class HomepageComponent {
	labelLinkMap = CONVERSION_MODE_DATA;
}
