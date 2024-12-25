import { Component, inject } from '@angular/core';
import { RouterModule, Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-sidebar',
  imports: [CommonModule],
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.css'
})
export class SidebarComponent {
  router = inject(Router)
  sidebarLinkMap:{label:string, link:string}[] = [
    {
      label:"Binary to Decimal",
      link:"/bin-to-dec"
    },
    {
      label:"Binary to Hexadecimal",
      link:"/bin-to-hex"
    },
    {
      label:"Decimal to Binary",
      link:"/dec-to-bin"
    },
    {
      label:"Decimal to Hexadecimal",
      link:"/dec-to-hex"
    },
    {
      label:"Hexadecimal to Binary",
      link:"/hex-to-bin"
    },
    {
      label:"Hexadecimal to Decimal",
      link:"/hex-to-dec"
    },
  ];
  ngOnInit() {
    console.log(this.sidebarLinkMap); // Log the data to the console to ensure it's populated
  }

  changeRoute(newRoute:string){
    this.router.navigate([newRoute]);
    console.log(`Navigating to ${newRoute}`)
  }
}
