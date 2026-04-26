import {Component, EventEmitter, Inject, inject, Input, OnInit, Output} from "@angular/core";
// import { SvgIconComponent } from "angular-svg-icon";
import { SuintButtonDeleteComponent } from "../buttons/button-delete/button-delete.component";
import { SuintButtonCancelComponet } from "../buttons/button-cancel/button-cancel.component";
import { SuintDialogService } from "../dialog/dialog.service";
import { LucideAngularModule } from "lucide-angular";


@Component({
  selector: 'suint-dialog-confirm',
  templateUrl: './dialog-confirm-component.html',
  styleUrl: './dialog-confirm-component.scss',
  standalone: true,
  imports: [
    SuintButtonCancelComponet,
    SuintButtonDeleteComponent,
    LucideAngularModule
]
})
export class SuintDialogConfirmComponent implements OnInit {
  #dialogService = inject(SuintDialogService);
  @Input() itemName: string = '';
  @Output() onClicConfirm = new EventEmitter<void>();
  @Output() onClicCancel = new EventEmitter<void>();

  itemNameDialog: string = '';

  constructor() {}

  ngOnInit() {
    if (this.#dialogService.dialogConfig?.data?.itemName) {
      this.itemNameDialog = this.#dialogService.dialogConfig.data.itemName;
      this.itemName = this.itemNameDialog;
    }
  }

  confirm() {
    this.#dialogService.close(true);
  }

  cancel() {
    this.#dialogService.close();
  }
}
