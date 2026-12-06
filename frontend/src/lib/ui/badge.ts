import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

@Component({
  selector: 'ui-badge',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[class]': 'classes()' },
  template: `<ng-content />`,
})
export class UiBadge {
  readonly tone = input<'neutral' | 'success' | 'danger' | 'info'>('neutral');
  protected readonly classes = computed(() => `ui-badge${this.tone() === 'neutral' ? '' : ' ui-badge--' + this.tone()}`);
}
