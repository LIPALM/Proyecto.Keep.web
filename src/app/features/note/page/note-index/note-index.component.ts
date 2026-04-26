import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { FormUtils } from '@auth/shared/utils/form-utils';
import { Image, FilePlus, LucideAngularModule, Loader2, LoaderCircle, Pencil, Trash2 } from 'lucide-angular';
import { FormErrorLabelComponent } from "src/app/shared/components/form-error-label/form-error-label.component";
import { NoteService } from '../../service/note.service';
import { NoteModel } from '../../models/note.model';
import { ValidityToggleComponent } from "src/app/shared/controls/validity-toggle/validity-toggle.component";
import { finalize } from 'rxjs';
import { NoteFormComponent } from "../form/note-form/note-form.component";
import { NoteInterface } from '../../models/note.interface';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-note-index',
  imports: [
    LucideAngularModule,
    ReactiveFormsModule,
    NoteFormComponent,
    DatePipe
  ],
  templateUrl: './note-index.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})

export class NoteIndexComponent {
  readonly LoaderCircle  = LoaderCircle
  readonly Pencil  = Pencil
  readonly Trash2 = Trash2

  #noteService = inject(NoteService);

  isLoading = signal(false);

  noteList = signal<NoteInterface[]>([]);



  constructor() {
    this.getAllNotes();
  }

  getAllNotes() {
    this.isLoading.set(true);
    this.#noteService.getAllNotes$()
    .pipe(
      finalize(() => this.isLoading.set(false))
    )
    .subscribe({
      next: (allNotes) => {
        this.noteList.set(allNotes || []);
        console.log('notas cargadas:', allNotes);
      },
      error: (e) => {
        this.noteList.set([]);
        console.log('Error al cargar las notas:', e);
      }
    })
  }
}
