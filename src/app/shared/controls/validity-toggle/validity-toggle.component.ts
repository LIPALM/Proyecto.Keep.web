import { Component, Input, OnInit, signal } from "@angular/core";
import { FormGroup } from "@angular/forms";

@Component({
  selector: 'validity-toggle',
  standalone: true,
  templateUrl: './validity-toggle.component.html',
  styleUrl: './validity-toggle.component.scss',
})
export class ValidityToggleComponent implements OnInit {
  @Input({ required: true }) form!: FormGroup;
  @Input({ required: true }) controlName!: string;
  @Input() stateTrue: string = 'Verdadero';
  @Input() stateFalse: string = 'Falso'

  isChecked = signal<boolean>(false);

  ngOnInit(): void {
    const control = this.form.get(this.controlName);
    if (!control) {
      console.warn(`Control '${this.controlName}' no existe en el FormGroup`);
      return;
    }
    this.isChecked.set(!!control.value);
    control.valueChanges.subscribe(value => this.isChecked.set(!!value));
  }

  toggle(): void {
    const control = this.form.get(this.controlName);
    if (!control) return;

    const newValue = !this.isChecked();
    control.setValue(newValue);
    control.markAsDirty();
    control.updateValueAndValidity();
    this.isChecked.set(newValue);
  }
}
