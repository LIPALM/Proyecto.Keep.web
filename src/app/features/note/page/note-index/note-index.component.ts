import { ChangeDetectionStrategy, Component } from '@angular/core';
import { Image, FilePlus, LucideAngularModule } from 'lucide-angular';

@Component({
  selector: 'app-note-index',
  imports: [
    LucideAngularModule
  ],
  templateUrl: './note-index.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NoteIndexComponent {
  readonly FilePlus = FilePlus
  readonly Image = Image


}
