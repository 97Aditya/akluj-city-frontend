import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { AklujEducationComponent } from './akluj-education/akluj-education.component';
import { AklujRestaurantsComponent } from './akluj-restaurants/akluj-restaurants.component';
import { AklujTouristsComponent } from './akluj-tourists/akluj-tourists.component';
import { AklujAboutComponent } from './akluj-about/akluj-about.component';
import { GalleryComponent } from './gallery/gallery.component';
import { ContactComponent } from './contact/contact.component';
import { LoginComponent } from './login/login.component';
import { RegisterComponent } from './register/register.component';
import { AuthGuard } from './guards/auth.guard';

const routes: Routes = [
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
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

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
