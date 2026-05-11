import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { AuthService } from '../services/auth-service';
export const authentificationGuardGuard: CanActivateFn = (route, state) => {
  // @ts-ignore
  const authService: any = inject(AuthService);
  // @ts-ignore
  const router: any = inject(Router);
  if (authService.isAuthenticated) {
    //cad il a passé par login
    return true;
  } else {
    return router.navigateByUrl('/login');
  }
};
