import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { LucideAngularModule, X } from "lucide-angular";

@Component({
  selector: 'app-buttons-cancel.component',
  imports: [LucideAngularModule],
  templateUrl: './buttons-cancel.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ButtonsCancelComponent {
  readonly X = X;

  textButton = input.required<string>();
  buttonClick = output<void>();

  onClick(){
    this.buttonClick.emit()
  }
}
