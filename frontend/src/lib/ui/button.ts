import { booleanAttribute, ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger';

/** Native button or anchor enhanced with variants and states. Usage: `<button uiButton variant="primary">`. */
@Component({
  selector: 'button[uiButton], a[uiButton]',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[class]': 'classes()',
    '[attr.aria-disabled]': 'disabled() || loading() ? "true" : null',
    '[attr.aria-busy]': 'loading() ? "true" : null',
    '[attr.disabled]': 'disabled() || loading() ? "" : null',
    '(click)': 'blockWhenBusy($event)',
  },
  template: `@if (loading()) {<span class="ui-button__spinner" aria-hidden="true"></span>}<ng-content />`,
})
export class UiButton {
  readonly variant = input<ButtonVariant>('primary');
  readonly size = input<'md' | 'sm'>('md');
  readonly loading = input(false, { transform: booleanAttribute });
  readonly disabled = input(false, { transform: booleanAttribute });

  protected readonly classes = computed(
    () => `ui-button ui-button--${this.variant()}${this.size() === 'sm' ? ' ui-button--sm' : ''}`,
  );

  protected blockWhenBusy(event: Event): void {
    if (this.loading() || this.disabled()) {
      event.preventDefault();
      event.stopImmediatePropagation();
    }
  }
}
