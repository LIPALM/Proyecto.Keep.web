import { inject } from '@angular/core';
import { CanMatchFn, Router } from '@angular/router';
import { AuthService } from 'src/app/core/services/auth.service';

export const notAuthenticatedGuard: CanMatchFn = () => {
  const authService = inject(AuthService);
  const router = inject(Router);

  if (authService.isAuthenticated()) {
    router.navigateByUrl('/'); // ya está logueado, redirige al inicio
    return false;
  }

  return true; // no está logueado, puede ver login/register
};
