import { inject } from '@angular/core';
import {
  CanActivateFn,
  Router
} from '@angular/router';

import { Auth } from '../services/auth';

// Authentication Guard
export const authGuard: CanActivateFn = () => {

  const authService = inject(Auth);

  const router = inject(Router);

  if (authService.isLoggedIn()) {

    return true;

  }

  return router.createUrlTree(['/login']);

};


// Role-Based Guard
export const roleGuard: CanActivateFn = (route) => {

  const authService = inject(Auth);

  const router = inject(Router);

  const user = authService.getCurrentUser();

  if (!user) {

    return router.createUrlTree(['/login']);

  }

  const requiredRole = route.data['role'];

  if (user.role === requiredRole) {

    return true;

  }

  return router.createUrlTree(['/unauthorized']);

};