import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable } from 'rxjs';

const AUTH_API = 'http://localhost:8080/api/auth/';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private baseUrl = 'http://localhost:8080/api/auth';
  isLoggenIn:boolean= false;
  constructor(private http: HttpClient) {}

  login(credentials: any): Observable<any> {
    this.isLoggenIn = true;
    return this.http.post(`${this.baseUrl}/login`, credentials);
  }

   register(user: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/register`, user);
  }

  isAuthenticated(){
    return this.isLoggenIn;
  }
}
