import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth';

export const authGuard: CanActivateFn = (route, state) => {

  const authService = inject(AuthService);
  const router = inject(Router);

  const role = authService.getRole();

  // If no role stored → not logged in
  if (!role) {
    router.navigate(['/']);
    return false;
  }

  // If trying to access admin but not admin
  if (state.url === '/admin' && role !== 'admin') {
    router.navigate(['/dashboard']);
    return false;
  }

  return true;
};