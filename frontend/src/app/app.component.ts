import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { JsonPipe } from '@angular/common';
import { SidebarComponent } from '../components/sidebar/sidebar.component';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
  standalone:true,
  imports: [JsonPipe, SidebarComponent]
})
export class AppComponent implements OnInit {
  title = 'client-app';
  backendData: any;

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
}
