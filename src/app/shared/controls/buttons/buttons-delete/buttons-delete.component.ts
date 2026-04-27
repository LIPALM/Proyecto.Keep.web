import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { LucideAngularModule, Trash2 } from 'lucide-angular';

@Component({
  selector: 'app-buttons-delete.component',
  imports: [LucideAngularModule],
  templateUrl: './buttons-delete.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ButtonsDeleteComponent {
  readonly Trash2 = Trash2;

  textButton = input.required<string>();
  buttonClick = output<void>();

  onClick(){
    this.buttonClick.emit()
  }

}
