import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ButtonWithLinkComponent } from '../../../components/button-with-link/button-with-link.component';

@Component({
	selector: 'app-tutorial-bin2dec',
	templateUrl: './tutorial.bin2dec.component.html',
	styleUrls: ['./tutorial.bin2dec.component.css'],
	standalone: true,
	imports: [CommonModule, ButtonWithLinkComponent], // Import necessary modules
})
export class TutorialBin2decComponent {}
