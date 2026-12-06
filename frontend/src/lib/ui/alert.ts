import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

/** Danger alerts use role="alert" (assertive); the others use role="status" (polite). */
@Component({
  selector: 'ui-alert',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[class]': 'classes()', '[attr.role]': 'tone() === "danger" ? "alert" : "status"' },
  template: `@if (heading()) {<strong class="ui-alert__title">{{ heading() }}</strong>}<div><ng-content /></div>`,
})
export class UiAlert {
  readonly tone = input<'info' | 'success' | 'danger'>('info');
  readonly heading = input('');
  protected readonly classes = computed(() => `ui-alert ui-alert--${this.tone()}`);
}
