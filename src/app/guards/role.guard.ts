import { Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';
import { TokenStorageService } from '../services/token-storage.service';

@Injectable({
  providedIn: 'root'
})
export class RoleGuard implements CanActivate {
  constructor(private tokenService: TokenStorageService, private router: Router) {}

  canActivate(): boolean {
    const user = this.tokenService.getUser();
    if (user && user.roles && user.roles.includes('ROLE_ADMIN')) {
      return true;
    }
    this.router.navigate(['/home']);
    return false;
  }
}
