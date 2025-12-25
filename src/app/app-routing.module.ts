import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { AklujEducationComponent } from './akluj-education/akluj-education.component';
import { AklujRestaurantsComponent } from './akluj-restaurants/akluj-restaurants.component';
import { AklujTouristsComponent } from './akluj-tourists/akluj-tourists.component';
import { AklujAboutComponent } from './akluj-about/akluj-about.component';
import { GalleryComponent } from './gallery/gallery.component';
import { ContactComponent } from './contact/contact.component';
import { AuthGuard } from './guards/auth.guard';

export const routes: Routes = [
  { path: 'login', loadComponent: () => import('./login/login.component').then(m => m.LoginComponent) },
  { path: 'register', loadComponent: () => import('./register/register.component').then(m => m.RegisterComponent) },
  { path: 'home', component: HomeComponent, canActivate:[AuthGuard]},
  { path: 'education', component: AklujEducationComponent,canActivate:[AuthGuard] },
  { path: 'restaurants', component: AklujRestaurantsComponent, canActivate:[AuthGuard] },
  { path: 'tourists', component: AklujTouristsComponent, canActivate:[AuthGuard] },
  { path: 'about', component: AklujAboutComponent, canActivate:[AuthGuard] },
  { path: 'gallery', component: GalleryComponent, canActivate:[AuthGuard] },
  { path: 'contact', component: ContactComponent, canActivate:[AuthGuard] },
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: '**', redirectTo: 'home' }

];
