import { HttpInterceptorFn } from '@angular/common/http';
import { catchError, throwError } from 'rxjs';
import { inject } from '@angular/core';
import { AuthService } from '../services/auth-service';
export const appHttpInterceptorInterceptor: HttpInterceptorFn = (req, next) => {
  // @ts-ignore
  const authService = inject(AuthService);

  // @ts-ignore
  const token = authService.accessToken;




  if (!req.url.includes('/auth/login')) {
    // @ts-ignore
    const token = authService.accessToken;

    const clonedReq = req.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`,
      },
    });



    return next(clonedReq).pipe(

      catchError((err) => {
        if (err.status === 401) {
          // @ts-ignore
          authService.logout();
        }

        return throwError(() => err);
      }),
    );
  }

  return next(req);
};;
