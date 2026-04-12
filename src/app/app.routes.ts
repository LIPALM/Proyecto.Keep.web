import { Routes } from '@angular/router';
import { authGuard } from './features/auth/guards/auth.guard';
import { notAuthenticatedGuard } from './features/auth/guards/not-authenticated.guard';

export const routes: Routes = [
  {
    path: 'auth',
    loadChildren: () => import('./features/auth/aut.routes'),
    canMatch: [notAuthenticatedGuard],
  },
  {
    path: '',
    canMatch: [authGuard],
    loadChildren: () => import('./features/dashboard/dashboard.routes'),
  },
  {
    path: '**',
    redirectTo: 'auth',
  }
];
