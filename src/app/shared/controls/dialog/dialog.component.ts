import { AfterViewInit, ChangeDetectionStrategy, Component, ElementRef, HostListener, ViewChild } from '@angular/core';
import { ReplaySubject, Observable, fromEvent } from 'rxjs';
// import { AppDialogService } from './dialog.service';
import { DialogConfigInterface } from './models/dialog-config.interface';
import { DialogService } from './dialog.service';

@Component({
  selector: 'app-dialog',
  imports: [],
  templateUrl: './dialog.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DialogComponent implements AfterViewInit{
  @ViewChild('modal')  modal!:   ElementRef<HTMLDivElement>;
  @ViewChild('overlay') overlay!: ElementRef<HTMLDivElement>;

  #afterClosed = new ReplaySubject<any>(1);
  afterClosed$ = this.#afterClosed.asObservable();

  dialogConfig: DialogConfigInterface | undefined;
  modalLeaveAnimation  = '';
  overlayLeaveAnimation = '';
  modalAnimationEnd!:   Observable<Event>;
  overlayAnimationEnd!: Observable<Event>;

  constructor(
    private dialogService: DialogService,
    private element: ElementRef
  ) {}

  @HostListener('document:keydown.escape')
  onEscape() { this.dialogService.close(); }

  onClose() { this.dialogService.close(); }

  ngAfterViewInit() {
    this.dialogConfig = this.dialogService.dialogConfig;
    this.applyEnterAnimation();
    this.setupLeaveOptions();
  }

  private applyEnterAnimation() {
    const enter = this.dialogConfig?.animations?.modal?.enter
      ?? 'enter-scaling 0.15s ease-out';
    const overlayEnter = this.dialogConfig?.animations?.overlay?.enter
      ?? 'fade-in 0.2s ease-out';
    this.modal.nativeElement.style.animation   = enter;
    this.overlay.nativeElement.style.animation = overlayEnter;
  }

  private setupLeaveOptions() {
    this.modalLeaveAnimation   = this.dialogConfig?.animations?.modal?.leave   ?? '';
    this.overlayLeaveAnimation = this.dialogConfig?.animations?.overlay?.leave ?? '';
    this.modalAnimationEnd   = fromEvent(this.modal.nativeElement,   'animationend');
    this.overlayAnimationEnd = fromEvent(this.overlay.nativeElement, 'animationend');
  }

  close(returnValue: any = null) {
    // Sin animaciones de salida → cierre inmediato sin flash
    if (!this.modalLeaveAnimation && !this.overlayLeaveAnimation) {
      this.destroy(returnValue);
      return;
    }

    if (this.modalLeaveAnimation)
      this.modal.nativeElement.style.animation = this.modalLeaveAnimation;
    if (this.overlayLeaveAnimation)
      this.overlay.nativeElement.style.animation = this.overlayLeaveAnimation;

    const modalTime   = this.parseTime(this.modalLeaveAnimation);
    const overlayTime = this.parseTime(this.overlayLeaveAnimation);
    const longest = modalTime >= overlayTime
      ? this.modalAnimationEnd
      : this.overlayAnimationEnd;

    longest.subscribe(() => this.destroy(returnValue));
  }

  private destroy(returnValue: any) {
    this.dialogService.dialogConfig = undefined;
    this.element.nativeElement.remove();
    this.#afterClosed.next(returnValue);
  }

  private parseTime(animation: string): number {
    for (const part of animation.split(' ')) {
      const n = parseFloat(part);
      if (!isNaN(n)) return n;
    }
    return 0;
  }
}
