import { Routes } from "@angular/router";
import { RemindersIndexComponent } from "./pages/reminders-index/reminders-index.component";

export const remindersRoutes: Routes = [
  {
    path: 'reminders',
    component: RemindersIndexComponent,
  }
]
