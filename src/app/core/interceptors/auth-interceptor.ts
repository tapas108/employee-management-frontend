import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { AuthService } from '../services/auth';
import { catchError, switchMap, throwError } from 'rxjs';
import { Router } from '@angular/router';

export const authInterceptor: HttpInterceptorFn = (req, next) => {

       const authService = inject(AuthService);
       const router = inject(Router);

    // 👇 Write it HERE
    if (
        req.url.includes('/login') ||
        req.url.includes('/register') ||
        req.url.includes('/refresh-token')
    ) {
        return next(req);
    }

    // Now only protected APIs reach here
    const token = authService.getAccessToken();

    if (token) {

        const authRequest = req.clone({

            setHeaders: {

                Authorization: `Bearer ${token}`

            }

        });

       return next(authRequest).pipe(

    catchError((error) => {

        if (error.status === 401) {

            return authService.refreshToken().pipe(

                switchMap((response) => {

                    authService.saveAccessToken(response.accessToken);

                    const retryRequest = req.clone({

                        setHeaders: {
                            Authorization: `Bearer ${response.accessToken}`
                        }

                    });

                    return next(retryRequest);

                }),

                catchError((refreshError) => {

                    authService.logout();

                    router.navigate(['/login']);

                    return throwError(() => refreshError);

                })

            );

        }

        return throwError(() => error);

    })

);

    }

    return next(req);

};