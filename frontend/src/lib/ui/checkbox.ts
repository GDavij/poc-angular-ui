import { ChangeDetectionStrategy, Component, forwardRef } from '@angular/core';
import { NG_VALUE_ACCESSOR } from '@angular/forms';
import { FormControlBase } from './form-control';

@Component({
  selector: 'ui-checkbox',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [{ provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => UiCheckbox), multi: true }],
  template: `
    <label class="ui-check">
      <input type="checkbox" [checked]="!!value()" [disabled]="isDisabled()" (change)="commit($any($event.target).checked)" (blur)="onTouched()" />
      <span><ng-content /></span>
    </label>
  `,
})
export class UiCheckbox extends FormControlBase<boolean> {}
