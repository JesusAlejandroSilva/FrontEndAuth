import { Routes } from '@angular/router';
import { LoginComponent } from './components/login/login.component';
import { UsersComponent } from './components/users/users.component';
import { authGuard } from './services/auth.guard';

export const routes: Routes = [
  { path: '', component: LoginComponent },
  { path: 'users', component: UsersComponent, canActivate: [authGuard] }, 
  { path: '**', redirectTo: '' } 
];