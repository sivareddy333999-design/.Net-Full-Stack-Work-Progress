import { Injectable } from '@angular/core';

import { User } from '../models/user';

@Injectable({
  providedIn: 'root'
})

export class Auth {

  private users: User[] = [

    {
      email: 'admin@gmail.com',
      password: 'Admin@123',
      role: 'ADMIN',
      name: 'Admin User'
    },

    {
      email: 'employee@gmail.com',
      password: 'Employee@123',
      role: 'EMPLOYEE',
      name: 'Employee User'
    }

  ];

  // Login
  login(email: string, password: string): boolean {

    const user = this.users.find(
      u => u.email === email && u.password === password
    );

    if (user) {

      localStorage.setItem(
        'currentUser',
        JSON.stringify(user)
      );

      return true;
    }

    return false;
  }

  // Get Current User
  getCurrentUser(): User | null {

    const user = localStorage.getItem('currentUser');

    if (!user) {
      return null;
    }

    try {

      return JSON.parse(user) as User;

    } catch {

      localStorage.removeItem('currentUser');

      return null;
    }
  }

  // Check Login
  isLoggedIn(): boolean {

    return this.getCurrentUser() !== null;

  }

  // Get Role
  getUserRole(): string | null {

    return this.getCurrentUser()?.role ?? null;

  }

  // Logout
  logout(): void {

    localStorage.removeItem('currentUser');

  }

}