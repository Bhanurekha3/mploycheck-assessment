import { Routes } from '@angular/router';
import { Login } from './pages/login/login';
import { Dashboard } from './pages/dashboard/dashboard';
import { Admin } from './pages/admin/admin';
import { authGuard } from './guards/auth-guard';


export const routes: Routes = [

  { path: '', component: Login },
  {
  path: 'dashboard',
  loadComponent: () =>
    import('./pages/dashboard/dashboard').then(m => m.Dashboard),
  canActivate: [authGuard]
},
  {
  path: 'admin',
  loadComponent: () =>
    import('./pages/admin/admin').then(m => m.Admin),
  canActivate: [authGuard]
},

  { path: '**', redirectTo: '' }

];
