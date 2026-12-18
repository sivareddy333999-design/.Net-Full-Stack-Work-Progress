import { Component } from '@angular/core';

import { CommonModule } from '@angular/common';

import { Employee } from '../../models/employee';

import { EMPLOYEES } from '../../data/employees';

@Component({

  selector: 'app-employee-list',

  standalone: true,

  imports: [
    CommonModule
  ],

  templateUrl: './employee-list.html',

  styleUrl: './employee-list.css'

})

export class EmployeeList {

  employees: Employee[] = EMPLOYEES.map(emp => ({ ...emp }));

  nextId: number = 106;

  // Add Employee
  addEmployee(): void {

    const newEmployee: Employee = {

      id: this.nextId++,

      name: 'New Employee',

      email: 'newemployee@gmail.com',

      department: 'IT',

      designation: 'Developer',

      salary: 25000

    };

    this.employees.push(newEmployee);

  }

  // Edit Employee
  editEmployee(employee: Employee): void {

    const newName = window.prompt(
      'Enter Employee Name:',
      employee.name
    );

    if (newName && newName.trim()) {

      employee.name = newName.trim();

    }

  }

  // Delete Employee
  deleteEmployee(id: number): void {

    const confirmDelete = window.confirm(
      'Are you sure you want to delete this employee?'
    );

    if (confirmDelete) {

      this.employees = this.employees.filter(
        emp => emp.id !== id
      );

    }

  }

}