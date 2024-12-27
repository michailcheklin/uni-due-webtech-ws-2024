import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { RouterModule, Router } from '@angular/router';
import { LABEL_OF_EXERCISE_TYPES_TO_LINKS_MAP } from '../../module/sharedconstants';

@Component({
  selector: 'app-homepage',
  imports: [RouterModule, CommonModule],
  templateUrl: './homepage.component.html',
  styleUrl: './homepage.component.css'
})
export class HomepageComponent {
  router = inject(Router)
  labelLinkMap = LABEL_OF_EXERCISE_TYPES_TO_LINKS_MAP;

  changeRoute(newRoute:string){
    this.router.navigate([newRoute]);
    console.log(`Navigating to ${newRoute}`)
  }
}
