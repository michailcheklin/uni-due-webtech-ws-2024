import { Component, inject } from '@angular/core';
import { RouterModule, Router } from '@angular/router';

@Component({
  selector: 'app-sidebar',
  imports: [],
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.css'
})
export class SidebarComponent {
  router = inject(Router)

  changeRoute(newRoute:string){
    this.router.navigate([newRoute]);
    console.log(`Navigating to ${newRoute}`)
  }
}
