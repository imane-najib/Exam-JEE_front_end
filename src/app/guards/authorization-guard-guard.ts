import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { AuthService } from '../services/auth-service';
export const authorizationGuardGuard: CanActivateFn = (route, state) => {
  // @ts-ignore
  const authService: any = inject(AuthService);
  // @ts-ignore
  const router: any = inject(Router);

  if (authService.roles.includes('ADMIN')) {
    return true;
  } else {
    return router.navigateByUrl('admin/not-authorized'); // redirection
  }
};
