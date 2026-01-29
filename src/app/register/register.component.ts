import { Component, OnInit } from '@angular/core';
import { AuthService } from '../services/auth.service';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent implements OnInit {

  ngOnInit(): void {
  }

  registerData = {
    username: '',
    email: '',
    password: '',
    roles: [] as string[]
  };

  availableRoles = ['ROLE_USER', 'ROLE_ADMIN'];
  selectedRole = 'ROLE_USER';
  message = '';

  constructor(private authService: AuthService, private router: Router) {
  }


  register(): void {
    this.registerData.roles = [this.selectedRole];
    this.authService.register(this.registerData).subscribe({
      next: () => {
        this.message = 'Registration successful! Redirecting to login...';
        setTimeout(() => this.router.navigate(['/login']), 2000);
      },
      error: err => {
        this.message = 'Error: ' + (err.error?.message || 'Something went wrong');
      }
    });
  }
}
