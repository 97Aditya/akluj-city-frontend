import { Component, OnInit } from '@angular/core';
import { AuthService } from '../services/auth.service';
import { Router } from '@angular/router';
import { TokenStorageService } from '../services/token-storage.service';

@Component({
  selector: 'app-headers',
  templateUrl: './headers.component.html',
  styleUrls: ['./headers.component.css']
})
export class HeadersComponent implements OnInit {

  title='Akluj City';
  constructor(public tokenService: TokenStorageService, private router: Router) { }

  ngOnInit(): void {
  }

   logout() {
    this.tokenService.signOut();
    this.router.navigate(['/login']);
  }

}
