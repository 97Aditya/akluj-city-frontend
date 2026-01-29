import { Component, OnInit } from '@angular/core';
import { AuthService } from './services/auth.service';
import { NavigationEnd, Router, RouterModule } from '@angular/router';
import { HeadersComponent } from './headers/headers.component';
import { FootersComponent } from './footers/footers.component';
import { CommonModule } from '@angular/common';
import { filter } from 'rxjs/operators';

@Component({
  selector: 'app-root',
  standalone:true,
  imports: [RouterModule, CommonModule, HeadersComponent, FootersComponent],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'Akluj';
 currentRoute: string = '';
  isAuthPage = true;
  constructor(private auth: AuthService, private router: Router) {
    this.router.events.pipe( filter((event): event is NavigationEnd => event instanceof NavigationEnd))
      .subscribe((event: NavigationEnd) => {
        const publicRoutes = ['/login', '/register'];
        this.isAuthPage = publicRoutes.includes(event.urlAfterRedirects);
      });
  }
 

  isLoginPage(): boolean {
    return this.currentRoute === '/login';
  }

  isLoggedIn(): boolean {
    return this.auth.isAuthenticated(); // Check token existence
  }
}
