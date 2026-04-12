import { Routes } from "@angular/router";
import { GoogleKeepLayoutComponent } from "./layout/google-keep-layout/google-keep-layout.component";

export const dashboardRoutes: Routes = [
  {
    path: '',
    component: GoogleKeepLayoutComponent,
    children: [
      // acá van las rutas hijas: notas, etc.
    ]
  },
  {
    path: '**',
    redirectTo: '',
  }
];

export default dashboardRoutes;
