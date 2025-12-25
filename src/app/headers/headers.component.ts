import { Component, OnInit } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { TokenStorageService } from '../services/token-storage.service';
import { CommonModule } from '@angular/common';
import { GreetPipe } from '../pipes/greet.pipe';
import { BackgroundColorDirective } from '../directives/background-color.directive';

@Component({
  selector: 'app-headers',
  standalone: true,
  imports:[CommonModule, RouterModule, GreetPipe, BackgroundColorDirective],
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
