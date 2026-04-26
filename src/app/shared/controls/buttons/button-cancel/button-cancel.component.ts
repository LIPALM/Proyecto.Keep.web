import { Component, input, output } from '@angular/core';
import { LucideAngularModule } from "lucide-angular";
// import { SvgIconComponent } from 'angular-svg-icon';

@Component({
  selector: 'suint-button-cancel',
  templateUrl: './button-cancel.component.html',
  styleUrl: './button-cancel.component.scss',
  standalone: true,
  imports: [
    LucideAngularModule
]
})
export class SuintButtonCancelComponet {
  textButton = input.required<string>();
  buttonClick = output<void>();

  onClick(){
    this.buttonClick.emit()
  }
}
