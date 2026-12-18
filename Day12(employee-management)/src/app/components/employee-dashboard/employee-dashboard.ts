import { Component } from '@angular/core';

import { CommonModule } from '@angular/common';

import { Auth } from '../../services/auth';

import { Task } from '../../models/employee';

@Component({

  selector: 'app-employee-dashboard',

  standalone: true,

  imports: [
    CommonModule
  ],

  templateUrl: './employee-dashboard.html',

  styleUrl: './employee-dashboard.css'

})

export class EmployeeDashboard {

  constructor(public authService: Auth) {}

  get user() {
    return this.authService.getCurrentUser();
  }

  // Employee Profile
  employee = {

    id: 102,

    department: 'IT',

    designation: 'Software Developer',

    phone: '9876543210',

    joiningDate: '01-06-2026'

  };

  // Assigned Tasks
  tasks: Task[] = [

    {
      id: 1,
      title: 'Angular Learning',
      description: 'Learn Angular Components and Routing',
      status: 'Completed'
    },

    {
      id: 2,
      title: 'Employee Dashboard',
      description: 'Develop Employee Dashboard',
      status: 'In Progress'
    },

    {
      id: 3,
      title: 'API Integration',
      description: 'Integrate REST API',
      status: 'Pending'
    },

    {
      id: 4,
      title: 'Testing',
      description: 'Test Application Functionality',
      status: 'Pending'
    }

  ];

}