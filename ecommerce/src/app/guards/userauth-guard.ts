import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const userauthGuard: CanActivateFn = (route, state) => {

    const router = inject(Router);
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");
  const allowedRoles = route.data['role']as string[]

  if (!token){
    return router.createUrlTree(["/login"]);
  }
  if(role && allowedRoles.includes(role)){
    return true;

  }
  return router.createUrlTree(['unathorized']);



};
