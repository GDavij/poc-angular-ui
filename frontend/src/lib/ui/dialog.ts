import { ChangeDetectionStrategy, Component, ElementRef, effect, input, model, viewChild } from '@angular/core';
import { uniqueId } from './form-control';

/**
 * Modal dialog built on the native `<dialog>` element: focus is trapped, Escape closes it,
 * the page behind becomes inert and focus returns to the opener.
 */
@Component({
  selector: 'ui-dialog',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <dialog #dialog class="ui-dialog" [attr.aria-labelledby]="titleId" (close)="open.set(false)" (cancel)="open.set(false)">
      <div class="ui-dialog__header">
        <h2 class="ui-dialog__title" [id]="titleId">{{ heading() }}</h2>
        <button type="button" class="ui-button ui-button--ghost ui-button--sm" aria-label="Close dialog" (click)="open.set(false)">✕</button>
      </div>
      <div class="ui-dialog__body"><ng-content /></div>
      <div class="ui-dialog__footer"><ng-content select="[uiDialogActions]" /></div>
    </dialog>
  `,
})
export class UiDialog {
  readonly open = model(false);
  readonly heading = input.required<string>();
  protected readonly titleId = uniqueId('ui-dialog-title');
  private readonly dialog = viewChild.required<ElementRef<HTMLDialogElement>>('dialog');

  constructor() {
    effect(() => {
      const element = this.dialog().nativeElement;
      const wantsOpen = this.open();
      if (wantsOpen && !element.open) {
        element.showModal();
      } else if (!wantsOpen && element.open) {
        element.close();
      }
    });
  }
}
