import { Component } from '@angular/core';
import { emp,EmployeeService } from 'src/app/services/employee.service';

@Component({
  selector: 'app-employee',
  templateUrl: './employee.component.html',
  styleUrls: ['./employee.component.css']
})
export class EmployeeComponent {
  empObject!:emp;
  constructor(empInstance:EmployeeService){
    this.empObject=empInstance.emp; 

  }
}
