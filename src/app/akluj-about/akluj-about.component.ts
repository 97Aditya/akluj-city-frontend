import { Component, OnInit } from '@angular/core';
import { UsdToInrPipe } from '../pipes/usdToInr.pipe';
import { FormsModule } from '@angular/forms';
import { CapitalizePipe } from '../pipes/capitalize.pipe';
import { AppIfRoleDirective } from '../directives/app-if-role.directive';
import { AuthService } from '../services/auth.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-akluj-about',
  standalone: true,
  imports:[CommonModule, UsdToInrPipe, FormsModule, CapitalizePipe, AppIfRoleDirective],
  templateUrl: './akluj-about.component.html',
  styleUrls: ['./akluj-about.component.css']
})
export class AklujAboutComponent implements OnInit {
  amount : any;
  role = '';
   cityInfo = {
    name: 'Akluj',
    district: 'Solapur',
    state: 'Maharashtra',
    description: `
      Akluj is a well-known town in Malshiras Taluka of Solapur district,
      Maharashtra. It is recognized for its educational institutions,
      sugar factories, and well-developed infrastructure.
    `,
    highlights: [
      'Educational hub of Malshiras Taluka',
      'Sugar industries and agriculture-based economy',
      'Well-connected by road transport',
      'Peaceful and developing town'
    ]
  };
  constructor(private authService: AuthService) { }

  ngOnInit(): void {
  // this.role = localStorage.getItem('role') || '';
  }

}
