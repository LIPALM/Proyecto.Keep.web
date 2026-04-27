import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { FormUtils } from '@auth/shared/utils/form-utils';
import { Image, FilePlus, LucideAngularModule, Loader2, LoaderCircle, Pencil, Trash2 } from 'lucide-angular';
import { FormErrorLabelComponent } from "src/app/shared/components/form-error-label/form-error-label.component";
import { NoteService } from '../../service/note.service';
import { NoteModel } from '../../models/note.model';
import { ValidityToggleComponent } from "src/app/shared/controls/validity-toggle/validity-toggle.component";
import { filter, finalize, switchMap } from 'rxjs';
import { NoteFormComponent } from "../form/note-form/note-form.component";
import { NoteInterface } from '../../models/note.interface';
import { DatePipe, NgClass } from '@angular/common';
import { DialogService } from '@auth/shared/controls/dialog/dialog.service';
import { DialogConfirmComponent } from '@auth/shared/controls/dialog-confirm-index/dialog-confirm-index.component';
// import {  } from '@auth/shared/controls/dialog-confirm/dialog-confirm-component';

@Component({
  selector: 'app-note-index',
  imports: [
    LucideAngularModule,
    ReactiveFormsModule,
    NoteFormComponent,
    DatePipe,
    NgClass
],
  templateUrl: './note-index.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})

export class NoteIndexComponent {
  readonly LoaderCircle  = LoaderCircle
  readonly Pencil  = Pencil
  readonly Trash2 = Trash2

  #dialogService = inject(DialogService);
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

  noteDelete(note: NoteInterface) {
    this.#dialogService.open(DialogConfirmComponent, {
      // size: {
      //   width: '700px',
      //   minWidth: '320px',
      //   maxWidth: '95%',
      //   height: 'auto',
      //   maxHeight: '90vh'
      // },
      data: {
        itemName: note.title ,
      }
    })
    .afterClosed()
    .pipe(
      filter(response => !!response),
      switchMap(() => this.#noteService.deleteNote$(note.id))
    )
    .subscribe({
      next: () => {
        this.getAllNotes();
      },
      error: (e) => {
        console.log('Error al eliminar la nota:', e);
      }
    })
  }


}
