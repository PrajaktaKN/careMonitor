import { Routes } from '@angular/router';
import { Login } from './login/login';
import { authGuard } from './auth-guard-service';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: Login },
  {
    path: 'dashboard',
    loadComponent: () => import('./dashboard/dashboard').then(m => m.Dashboard),canActivate: [authGuard] 
  },
  {
    path: 'list',
    loadComponent: () => import('./list/list').then(m => m.List),canActivate: [authGuard]
  },

  { path: '**', redirectTo: 'login' }
];
