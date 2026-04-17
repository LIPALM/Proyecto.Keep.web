import { Routes } from "@angular/router";
import { NoteIndexComponent } from "./page/note-index/note-index.component";

export const noteRoutes: Routes = [
  {
    path: 'notes',
    component: NoteIndexComponent,
  }
]
