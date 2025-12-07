import { Component, inject, OnDestroy, OnInit } from '@angular/core';
import { GetToDoList } from '../../services/get-to-do-list';
import { ToDoItem } from '../../model/to-do-item.interface';
import { BehaviorSubject, catchError, finalize, Observable, of, Subject, takeUntil, tap } from 'rxjs';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-to-do-list',
  imports: [CommonModule],
  templateUrl: './to-do-list.html',
  styleUrl: './to-do-list.scss',
})
export class ToDoList implements OnInit, OnDestroy {
  public getToDoListServ = inject(GetToDoList);
  public toDoData: ToDoItem[] | undefined;
  public hasError: boolean = false;
  public subscriptions: any[] = [];
  public name$: BehaviorSubject<string> = new BehaviorSubject('');
  public destroy$ = new Subject();

  ngOnInit() {
    this.getToDoListServ
      .getToDoList()
      .pipe(
        takeUntil(this.destroy$),
        tap((data) => {
          this.toDoData = data as unknown as ToDoItem[];
        }),
        catchError(() => {
          this.hasError = true;
          return of('error');
        }),
        finalize(() => {
          console.log('final');
        })
      )
      .subscribe();
  }
  ngOnDestroy(): void {

    this.destroy$.next;
    this.destroy$.complete();
  }
}




