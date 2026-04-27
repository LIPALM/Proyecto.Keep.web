import { ApplicationRef, ComponentRef, createComponent, EnvironmentInjector, Injectable, Type } from '@angular/core';
import { Observable } from 'rxjs';

import { DialogActionInterface } from './models/dialog-action.interface';
import { DialogConfigInterface } from './models/dialog-config.interface';
import { DialogComponent } from './dialog.component';

@Injectable({
  providedIn: 'root'
})
export class DialogService implements DialogActionInterface {
  newModalComponent!: ComponentRef<DialogComponent>;
  dialogConfig: DialogConfigInterface | undefined;

  constructor(
    private appRef: ApplicationRef,
    private injector: EnvironmentInjector
  ) {}

  afterClosed(): Observable<any> {
    return this.newModalComponent.instance.afterClosed$;
  }

  open<C>(
    component: Type<C>,
    config?: DialogConfigInterface
  ): DialogActionInterface {
    this.dialogConfig = config;
    this.openWithComponent(component);
    return this;
  }

  private openWithComponent(component: Type<unknown>) {
    const inner = createComponent(component, {
      environmentInjector: this.injector
    });
    this.newModalComponent = createComponent(DialogComponent, {
      environmentInjector: this.injector,
      projectableNodes: [[inner.location.nativeElement]]
    });
    document.body.appendChild(this.newModalComponent.location.nativeElement);
    this.appRef.attachView(inner.hostView);
    this.appRef.attachView(this.newModalComponent.hostView);
  }

  close(returnValue: any = null) {
    this.newModalComponent.instance.close(returnValue);
  }

}
