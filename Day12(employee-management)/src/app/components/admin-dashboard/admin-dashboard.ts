import { Component } from '@angular/core';

import { CommonModule } from '@angular/common';

import { EmployeeList } from '../employee-list/employee-list';

import { Auth } from '../../services/auth';

import { EMPLOYEES } from '../../data/employees';

@Component({

  selector: 'app-admin-dashboard',

  standalone: true,

  imports: [
    CommonModule,
    EmployeeList
  ],

  templateUrl: './admin-dashboard.html',

  styleUrl: './admin-dashboard.css'

})

export class AdminDashboard {

  employees = EMPLOYEES;

  constructor(public authService: Auth) {}

  get user() {
    return this.authService.getCurrentUser();
  }

}