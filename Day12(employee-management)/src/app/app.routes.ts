import { Routes } from '@angular/router';

import { Login } from './components/login/login';

import {
  authGuard,
  roleGuard
} from './guards/auth-guard';

export const routes: Routes = [

  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  },

  {
    path: 'login',
    component: Login
  },

  {
    path: 'admin/dashboard',

    loadComponent: () =>
      import('./components/admin-dashboard/admin-dashboard')
        .then(m => m.AdminDashboard),

    canActivate: [authGuard, roleGuard],

    data: {
      role: 'ADMIN'
    }
  },

  {
    path: 'admin/employees',

    loadComponent: () =>
      import('./components/employee-list/employee-list')
        .then(m => m.EmployeeList),

    canActivate: [authGuard, roleGuard],

    data: {
      role: 'ADMIN'
    }
  },

  {
    path: 'employee/dashboard',

    loadComponent: () =>
      import('./components/employee-dashboard/employee-dashboard')
        .then(m => m.EmployeeDashboard),

    canActivate: [authGuard, roleGuard],

    data: {
      role: 'EMPLOYEE'
    }
  },

  {
    path: 'unauthorized',

    loadComponent: () =>
      import('./components/unauthorized/unauthorized')
        .then(m => m.Unauthorized)
  },

  {
    path: '**',
    redirectTo: 'login'
  }

];