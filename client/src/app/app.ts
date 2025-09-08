import { HttpClient } from '@angular/common/http';
import { Component, inject, OnInit, signal } from '@angular/core';
import { lastValueFrom } from 'rxjs';
import { createAction, createReducer } from '@ngrx/store';

@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {
  //Inject HttpClient
 private http = inject(HttpClient)

 //protected readonly title = signal('client');
 protected readonly title ='Dating App';
 protected members = signal<any>([]);

 async ngOnInit() {
    this.members.set(await this.getMembers());
   }

   async getMembers(){
    try {
      return lastValueFrom(this.http.get('https://localhost:5001/api/members'))
      
    } catch (error) {
      console.log(error);
      throw error;
    }
   }
}
