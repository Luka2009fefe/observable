import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ToDoItem } from '../model/to-do-item.interface';

@Injectable({
  providedIn: 'root',
})
export class GetToDoList {
  public http = inject(HttpClient)

  public getToDoList():Observable<ToDoItem>{
    return this.http.get<ToDoItem>(
      `https://hotelbooking.stepprojects.ge/api/Rooms/GetAll`
    )

  }

}



