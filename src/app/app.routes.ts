import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'auth',
    loadChildren: () => import('./features/auth/aut.routes'),

  },
  {
    path: '**',
    redirectTo: 'auth',
  }
];
