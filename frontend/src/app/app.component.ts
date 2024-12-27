import { Component, OnInit, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { SidebarComponent } from '../components/sidebar/sidebar.component';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { LABEL_OF_EXERCISE_TYPES_TO_LINKS_MAP } from '../module/sharedconstants';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
  standalone:true,
  imports: [SidebarComponent, CommonModule, RouterModule]
})
export class AppComponent implements OnInit {
  title = 'client-app';
  backendData: any;
  router = inject(Router)

  labelLinkMap = LABEL_OF_EXERCISE_TYPES_TO_LINKS_MAP;

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.http.get('http://localhost:3000').subscribe(
      (data) => {
        this.backendData = data;
      },
      (error) => {
        console.error('Error fetching data from backend', error);
      }
    );
  }

  changeRoute(newRoute:string){
    this.router.navigate([newRoute]);
    console.log(`Navigating to ${newRoute}`)
  }
}
