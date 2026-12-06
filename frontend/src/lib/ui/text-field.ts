import { booleanAttribute, ChangeDetectionStrategy, Component, computed, forwardRef, input } from '@angular/core';
import { NG_VALUE_ACCESSOR } from '@angular/forms';
import { FormControlBase, uniqueId } from './form-control';

/** Labelled text input. Label, hint and error are programmatically associated with the input. */
@Component({
  selector: 'ui-text-field',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [{ provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => UiTextField), multi: true }],
  host: { class: 'ui-field' },
  template: `
    <label class="ui-field__label" [attr.for]="id">{{ label() }}@if (required()) { <span aria-hidden="true">*</span>}</label>
    @if (hint()) {<span class="ui-field__hint" [id]="id + '-hint'">{{ hint() }}</span>}
    <input
      class="ui-input"
      [id]="id"
      [type]="type()"
      [attr.autocomplete]="autocomplete() || null"
      [value]="value() ?? ''"
      [disabled]="isDisabled()"
      [required]="required()"
      [attr.aria-invalid]="error() ? 'true' : null"
      [attr.aria-describedby]="describedBy()"
      (input)="commit($any($event.target).value)"
      (blur)="onTouched()"
    />
    @if (error()) {<span class="ui-field__error" [id]="id + '-error'">{{ error() }}</span>}
  `,
})
export class UiTextField extends FormControlBase<string> {
  readonly label = input.required<string>();
  readonly hint = input('');
  readonly error = input('');
  readonly type = input<'text' | 'email' | 'search' | 'tel' | 'url' | 'password'>('text');
  readonly autocomplete = input('');
  readonly required = input(false, { transform: booleanAttribute });
  protected readonly id = uniqueId('ui-text');

  protected readonly describedBy = computed(() => {
    const ids = [this.hint() ? `${this.id}-hint` : '', this.error() ? `${this.id}-error` : ''].filter(Boolean);
    return ids.length ? ids.join(' ') : null;
  });
}
