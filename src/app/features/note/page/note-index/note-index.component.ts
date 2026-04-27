import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { FormUtils } from '@auth/shared/utils/form-utils';
import { Image, FilePlus, LucideAngularModule, Loader2, LoaderCircle, Pencil, Trash2, Shredder } from 'lucide-angular';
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
import { NoteUsuarioInterface } from '../../models/note-usuario.interface';
import { AuthService } from '@auth/core/services/auth.service';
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
  readonly Shredder = Shredder

  #dialogService = inject(DialogService);
  #noteService = inject(NoteService);
  #authService = inject(AuthService);

  hasError = signal(false);

  isLoading = signal(false);

  noteUsuarioList = signal<NoteUsuarioInterface[]>([]);

  constructor() {
    this.getByUsuarioId();
  }

  getByUsuarioId() {
    this.isLoading.set(true);
    const currentUser = this.#authService.currentUser();

    if (!currentUser?.sub) {
      this.noteUsuarioList.set([]);
      this.isLoading.set(false);
      console.log('No authenticated user found');
      return;
    }

    this.#noteService.getByUsuarioId$(currentUser.sub)
    .pipe(
      finalize(() => this.isLoading.set(false))
    )
    .subscribe({
      next: (response) => {
        this.noteUsuarioList.set(response || []);
        console.log('notas cargadas:', response);
      },
      error: (e) => {
        this.noteUsuarioList.set([]);
        console.log('Error al cargar las notas:', e);
      }
    })

    console.log('Usuario actual:', currentUser.sub);
  }

  // noteDelete(note: NoteUsuarioInterface) {
  //   this.#dialogService.open(DialogConfirmComponent, {
      // size: {
      //   width: '700px',
      //   minWidth: '320px',
      //   maxWidth: '95%',
      //   height: 'auto',
      //   maxHeight: '90vh'
      // },
  //     data: {
  //       itemName: note.title ,
  //     }
  //   })
  //   .afterClosed()
  //   .pipe(
  //     filter(response => !!response),
  //     switchMap(() => this.#noteService.deleteNote$(note.id))
  //   )
  //   .subscribe({
  //     next: () => {
  //       this.getByUsuarioId();
  //     },
  //     error: (e) => {
  //       console.log('Error al eliminar la nota:', e);
  //     }
  //   })
  // }

  trashNotePaper(trashNote: NoteUsuarioInterface) {
    this.#noteService.trashNote$(trashNote.id)
    .subscribe({
      next: () => {
        this.getByUsuarioId();
        this.confirmedTrashPaper();
      },
      error: (e) => {
        console.log('Error al mover la nota a la papelera:', e);
      }
    });
  }

  private confirmedTrashPaper() {
    this.hasError.set(true);
    setTimeout(() => {
      this.hasError.set(false);
    }, 3000);
  }

}
