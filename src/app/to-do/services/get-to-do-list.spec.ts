import { TestBed } from '@angular/core/testing';

import { GetToDoList } from './get-to-do-list';

describe('GetToDoList', () => {
  let service: GetToDoList;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(GetToDoList);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
