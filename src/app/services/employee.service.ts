import { Injectable } from '@angular/core';
export interface emp{  //module level declaration
  id:number;
  name:string;
  dept:string;
  salary:number;
}

@Injectable({
  providedIn: 'root'
})
export class EmployeeService {

  constructor() { }
  emp={
    id:101,
    name:"abc",
    dept:"CS",
    salary:200
  }
}
