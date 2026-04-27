import { ChangeDetectionStrategy, Component, inject, input, signal } from '@angular/core';
import { ArchiveRestore, LoaderCircle, LucideAngularModule, RotateCw, Trash2 } from 'lucide-angular';
import { TrashService } from '../../service/trash.service';
import { filter, finalize, switchMap } from 'rxjs';
import { NoteUsuarioInterface } from 'src/app/features/note/models/note-usuario.interface';
import { DatePipe } from '@angular/common';
import { DialogService } from '@auth/shared/controls/dialog/dialog.service';
import { DialogConfirmComponent } from '@auth/shared/controls/dialog-confirm-index/dialog-confirm-index.component';

@Component({
  selector: 'app-trash-index',
  imports: [
    LucideAngularModule,
    DatePipe
  ],
  templateUrl: './trash-index.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TrashIndexComponent {
  readonly LoaderCircle = LoaderCircle
  readonly Trash2 = Trash2
  readonly RotateCw = RotateCw
  readonly ArchiveRestore = ArchiveRestore

  #trashService = inject(TrashService)
  #dialogService = inject(DialogService)

  trashList = signal<NoteUsuarioInterface[]>([]);

  hasError = signal(false);
  isLoading = signal(false);

  notasRestauradas = input<string>('Nota restaurada correctamente.');


  constructor() {
    this.getTrash();
  }

  getTrash() {
    this.isLoading.set(true);

    this.#trashService.getTrash$()
    .pipe(
      finalize(() => this.isLoading.set(false))
    )
    .subscribe({
      next: (response) => {
        this.trashList.set(response || []);
        console.log('papelera cargada:', response);
      },
      error: (e) => {
        this.trashList.set([]);
        console.log('Error al cargar la papelera:', e);
      }
    })
  }

  trashRestoreNote(trashNote: NoteUsuarioInterface) {
    this.#trashService.restoreNote$(trashNote.id)
    .subscribe({
      next: () => {
        this.getTrash();
        this.ShowRestoreConfirmation();
      },
      error: (e) => {
        console.log('Error al restaurar la nota:', e);
      }
    })
  }

  deleteTrashNote(trashNote: NoteUsuarioInterface) {
    this.#dialogService.open(DialogConfirmComponent, {
      data: {
        // title: 'Confirmar eliminación',
        // message: '¿Estás seguro de que deseas eliminar esta nota de forma permanente? Esta acción no se puede deshacer.',
        // confirmText: 'Eliminar',
        // cancelText: 'Cancelar',
        itemName : trashNote.title || 'esta nota',
      }
    })
    .afterClosed()
    .pipe(
      filter(result => !!result),
      switchMap(() => this.#trashService.permanentDeleteNote$(trashNote.id))
    )
    .subscribe({
      next: () => {
        this.getTrash();
      },
      error: (e) => {
        console.log('Error al eliminar la nota de forma permanente:', e);
      }
    })
  }

  private ShowRestoreConfirmation() {
    this.hasError.set(true);
    setTimeout(() => this.hasError.set(false), 3000);
  }


}
