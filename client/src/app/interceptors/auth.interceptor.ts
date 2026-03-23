import { Injectable } from '@angular/core';
import {
  HttpEvent,
  HttpHandler,
  HttpInterceptor,
  HttpRequest,
  HttpErrorResponse
} from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';

@Injectable()
export class AuthInterceptor implements HttpInterceptor {
  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    const accessToken = localStorage.getItem('accessToken');
    let authReq = req;
    if (accessToken) {
      authReq = req.clone({
        setHeaders: {
          Authorization: `Bearer ${accessToken}`
        }
      });
    }
    return next.handle(authReq).pipe(
      catchError((error: HttpErrorResponse) => {
        switch (error.status) {
          case 403:
            console.error('403 Forbidden: You do not have permission to access this resource.');
            // Optionally redirect to a forbidden page
            break;
          case 404:
            console.error('404 Not Found: The requested resource could not be found.');
            // Optionally redirect to a not-found page
            break;
          case 500:
            console.error('500 Internal Server Error: Something went wrong on the server.');
            // Optionally redirect to an error page
            break;
          default:
            console.error(`HTTP Error ${error.status}: ${error.message}`);
        }
        return throwError(() => error);
      })
    );
  }
}
