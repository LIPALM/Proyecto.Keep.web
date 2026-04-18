import { Routes } from "@angular/router";
import { GoogleKeepLayoutComponent } from "./layout/google-keep-layout/google-keep-layout.component";
import { authGuard } from "@auth/guards/auth.guard";

export const dashboardRoutes: Routes = [
  {
    path: '',
    canMatch: [authGuard],
    component: GoogleKeepLayoutComponent,
    children: [
      {
        path: '',
        canMatch: [authGuard],
        loadChildren: () => import('../note/note.routes').then(m => m.noteRoutes)
      },
      {
        path: '',
        canMatch: [authGuard],
        loadChildren: () => import('../reminders/reminders.routes').then(m => m.remindersRoutes)
      },
      {
        path: '',
        canMatch: [authGuard],
        loadChildren: () => import('../trashh/trash.routes').then(m => m.TrashRoutes)
      }
    ]
  },
  {
    path: '**',
    redirectTo: '',
  }
];

export default dashboardRoutes;
