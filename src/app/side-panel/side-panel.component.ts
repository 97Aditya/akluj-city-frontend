import { CommonModule } from '@angular/common';
import { Component, Input, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { TokenStorageService } from '../services/token-storage.service';
import { PanelTitleDirective } from '../directives/panel-title.directive';

type TabType = 'about' | 'user' | 'contact' | 'gallery';

@Component({
  selector: 'app-side-panel',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule, PanelTitleDirective],
  templateUrl: './side-panel.component.html',
  styleUrls: ['./side-panel.component.css']
})
export class SidePanelComponent {

  @Input() open = false;

  tabs: TabType[] = ['about', 'user', 'contact', 'gallery'];
  activeTab: TabType = 'about';

  constructor(public tokenService: TokenStorageService, private router: Router) { }
  close() {
    this.open = false;
  }
  onClose() {
    this.router.navigate(['/home'])
  }
  logout() {
    this.tokenService.signOut();
    this.router.navigate(['/login']);
  }

}
