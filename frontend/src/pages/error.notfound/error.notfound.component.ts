import { Component, inject } from '@angular/core';
import { RouterModule, Router } from '@angular/router';
import { ButtonWithLinkComponent } from '../../components/button-with-link/button-with-link.component';

@Component({
	selector: 'app-error.notfound',
	imports: [ButtonWithLinkComponent],
	templateUrl: './error.notfound.component.html',
	styleUrl: './error.notfound.component.css',
})
export class ErrorNotfoundComponent {}
