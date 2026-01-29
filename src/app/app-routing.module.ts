import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { AklujEducationComponent } from './akluj-education/akluj-education.component';
import { AklujRestaurantsComponent } from './akluj-restaurants/akluj-restaurants.component';
import { AklujTouristsComponent } from './akluj-tourists/akluj-tourists.component';
import { AklujAboutComponent } from './akluj-about/akluj-about.component';
import { GalleryComponent } from './gallery/gallery.component';
import { ContactComponent } from './contact/contact.component';
import { AuthGuard } from './guards/auth.guard';
import { AppUserDetailsComponent } from './app-user-details/app-user-details.component';

export const routes: Routes = [
  { path: 'login', loadComponent: () => import('./login/login.component').then(m => m.LoginComponent) },
  { path: 'register', loadComponent: () => import('./register/register.component').then(m => m.RegisterComponent) },

  { path: 'home', component: HomeComponent, canActivate: [AuthGuard] },
  { path: 'education', component: AklujEducationComponent, canActivate: [AuthGuard] },
  { path: 'restaurants', component: AklujRestaurantsComponent, canActivate: [AuthGuard] },
  { path: 'tourists', component: AklujTouristsComponent, canActivate: [AuthGuard] },

  {
    path: 'panel',
    loadComponent: () => import('./side-panel/side-panel.component').then(m => m.SidePanelComponent),
    canActivate: [AuthGuard],
    children: [
      { path: 'about', component: AklujAboutComponent },
      { path: 'user', component: AppUserDetailsComponent },
      { path: 'contact', component: ContactComponent },
      { path: 'gallery', component: GalleryComponent },
      { path: '', redirectTo: 'about', pathMatch: 'full' }
    ]
  },

  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: '**', redirectTo: 'home' }
];

