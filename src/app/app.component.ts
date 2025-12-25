import { Component } from '@angular/core';
import { AuthService } from './services/auth.service';
import { NavigationEnd, Router } from '@angular/router';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'Akluj';
 currentRoute: string = '';
  isAuthPage = false;
  constructor(private auth: AuthService, private router: Router) {
    this.router.events.subscribe(event => {
      if (event instanceof NavigationEnd) {
        this.isAuthPage = ['/login', '/register'].some(path => event.url.includes(path));
      }
    });
  }

  isLoginPage(): boolean {
    return this.currentRoute === '/login';
  }

  isLoggedIn(): boolean {
    return this.auth.isAuthenticated(); // Check token existence
  }
}
