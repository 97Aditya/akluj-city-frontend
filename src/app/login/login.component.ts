import { Component, OnInit } from '@angular/core';
import { AuthService } from '../services/auth.service';
import { Router } from '@angular/router';
import { TokenStorageService } from '../services/token-storage.service';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit {

  ngOnInit(): void {

  }

  username = '';
  password = '';
  errorMessage = '';

  constructor(private authService: AuthService, private tokenStorage: TokenStorageService, private router: Router) { }

  onSubmit(): void {
    const credentials = { username: this.username, password: this.password };
    this.authService.login(credentials).subscribe({
      next: (data) => {
        this.tokenStorage.saveToken(data.token);
        this.tokenStorage.saveUser(data);
        this.router.navigate(['/home']);
        // if(data.roles.includes('ROLE_ADMIN')){
        //   this.router.navigate(['/home']);
        // }else{
        //   this.router.navigate(['/user']);
        // }
      },
      error: (err) => {
        this.errorMessage = 'Invalid username or password';
      }
    });
  }
}
