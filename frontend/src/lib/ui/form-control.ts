import { signal } from '@angular/core';
import { ControlValueAccessor } from '@angular/forms';

let nextId = 0;

export function uniqueId(prefix: string): string {
  return `${prefix}-${++nextId}`;
}

/** Shared ControlValueAccessor plumbing for the form components. */
export abstract class FormControlBase<T> implements ControlValueAccessor {
  protected readonly value = signal<T | null>(null);
  protected readonly isDisabled = signal(false);
  protected onChange: (value: T) => void = () => undefined;
  protected onTouched: () => void = () => undefined;

  writeValue(value: T | null): void {
    this.value.set(value);
  }

  registerOnChange(fn: (value: T) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(disabled: boolean): void {
    this.isDisabled.set(disabled);
  }

  protected commit(value: T): void {
    this.value.set(value);
    this.onChange(value);
  }
}
