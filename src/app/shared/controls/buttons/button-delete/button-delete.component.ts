import { Component, input, output } from "@angular/core";
import { LucideAngularModule } from "lucide-angular";
// import { SvgIconComponent } from "angular-svg-icon";

@Component({
  selector: 'suint-button-delete',
  templateUrl: './button-delete.component.html',
  styleUrl: './button-delete.component.scss',
  standalone: true,
  imports: [
    LucideAngularModule
]
})
export class SuintButtonDeleteComponent {
  textButton = input.required<string>();
  buttonClick = output<void>();

  onClick(){
    this.buttonClick.emit()
  }
}
