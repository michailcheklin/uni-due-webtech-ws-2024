import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-tutorial-bin2dec',
  templateUrl: './tutorial.bin2dec.component.html',
  styleUrls: ['./tutorial.bin2dec.component.css'],
  standalone: true,
  imports: [CommonModule, RouterModule], // Import necessary modules
})
export class TutorialBin2decComponent {
  constructor(private router: Router) {}

  startTasks() {
	console.log('Navigating to tasks...'); // Debug log
	this.router.navigate(['/tasks/bin2dec']).then(
	  success => console.log('Navigation success:', success),
	  error => console.error('Navigation error:', error)
	);
  }
  
}
