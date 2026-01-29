import { HttpErrorResponse, HttpEvent, HttpHandler, HttpInterceptor, HttpRequest } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';

@Injectable()
export class ErrorInterceptor implements HttpInterceptor  {

 intercept(
    req: HttpRequest<any>,
    next: HttpHandler
  ): Observable<HttpEvent<any>> {

    return next.handle(req).pipe(
      catchError((error: HttpErrorResponse) => {

        console.error('HTTP Error:', error);

        if (error.status === 401) {
          console.log('Unauthorized request, redirecting to login...');
          // example: this.router.navigate(['/login']);
        } 
        else if (error.status >= 500) {
          console.log('Server error occurred.');
        }

        // Re-throw original error
        return throwError(() => error);
      })
    );
  }
}