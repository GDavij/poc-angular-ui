import { ChangeDetectionStrategy, Component } from '@angular/core';

/** Slots: default content, `[uiCardHeader]` and `[uiCardFooter]`. */
@Component({
  selector: 'ui-card',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'ui-card' },
  template: `
    <div class="ui-card__header"><ng-content select="[uiCardHeader]" /></div>
    <div class="ui-card__body"><ng-content /></div>
    <div class="ui-card__footer"><ng-content select="[uiCardFooter]" /></div>
  `,
})
export class UiCard {}
