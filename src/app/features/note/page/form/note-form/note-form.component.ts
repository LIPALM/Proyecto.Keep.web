import { ChangeDetectionStrategy, Component, inject, output, signal } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { FormUtils } from '@auth/shared/utils/form-utils';
import { Image, FilePlus, LucideAngularModule } from 'lucide-angular';
import { FormErrorLabelComponent } from "src/app/shared/components/form-error-label/form-error-label.component";
import { ValidityToggleComponent } from "src/app/shared/controls/validity-toggle/validity-toggle.component";
import { finalize } from 'rxjs';
import { NoteService } from '../../../service/note.service';
import { NoteModel } from '../../../models/note.model';
@Component({
  selector: 'note-form',
  imports: [
    LucideAngularModule,
    ReactiveFormsModule,
    FormErrorLabelComponent,
    ValidityToggleComponent,
  ],
  templateUrl: './note-form.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NoteFormComponent {
  readonly FilePlus = FilePlus
  readonly Image = Image

  noteSaved = output<void>();

  #noteService = inject(NoteService);

  isSaving = signal(false);
  isExpanded = signal(false);

  fb = inject(FormBuilder);
  FormUtils = FormUtils;

  noteForm: FormGroup = this.fb.group({
    id:      [null],
    title:   [null, [Validators.required]],
    content: [null, [Validators.required]],
    activo:  [false],
  });

  saveNote() {
    if (this.noteForm.invalid) {
       this.noteForm.markAllAsTouched();
      return;
    }

    this.isSaving.set(true);
    const payload = this.noteForm.getRawValue() as NoteModel;

    this.#noteService.saveNote$(payload)
    .pipe(
      finalize(() => this.isSaving.set(false))
    )
    .subscribe({
      next: () => {
        this.noteSaved.emit();
        this.close();
        this.noteForm.reset();
      },
      error: (error) => {
        console.error('Error al guardar la nota:', error);
      }
    });
  }


  expand() {
    this.isExpanded.set(true);
  }

  close() {
    this.isExpanded.set(false);
  }


}
