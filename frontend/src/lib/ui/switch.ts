import { ChangeDetectionStrategy, Component, forwardRef } from '@angular/core';
import { NG_VALUE_ACCESSOR } from '@angular/forms';
import { FormControlBase } from './form-control';

/** On/off toggle exposed as `role="switch"`; operable with Space and Enter. */
@Component({
  selector: 'ui-switch',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [{ provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => UiSwitch), multi: true }],
  template: `
    <button type="button" role="switch" class="ui-switch" [attr.aria-checked]="!!value()" [disabled]="isDisabled()" (click)="commit(!value())" (blur)="onTouched()">
      <span class="ui-switch__track" aria-hidden="true"><span class="ui-switch__thumb"></span></span>
      <span><ng-content /></span>
    </button>
  `,
})
export class UiSwitch extends FormControlBase<boolean> {}
