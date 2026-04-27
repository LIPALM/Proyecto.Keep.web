import { ChangeDetectionStrategy, Component, inject, Input } from '@angular/core';
import { LucideAngularModule, Trash2, TriangleAlert, X } from 'lucide-angular';
import { DialogService } from '../dialog/dialog.service';

@Component({
  selector: 'app-dialog-confirm',
  imports: [
    LucideAngularModule
  ],
  templateUrl: './dialog-confirm-index.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DialogConfirmComponent {
  readonly Trash2 = Trash2;
  readonly X = X;
  readonly TriangleAlert = TriangleAlert;
  #dialogService = inject(DialogService);

  @Input() itemName = '';

  ngOnInit() {
    const name = this.#dialogService.dialogConfig?.data?.itemName;
    if (name) this.itemName = name;
  }

  confirm() {
    this.#dialogService.close(true);
  }

  cancel()  {
    this.#dialogService.close(false);
  }


}
