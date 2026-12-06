import { ChangeDetectionStrategy, Component, computed, contentChildren, input, signal, TemplateRef, viewChildren, ElementRef, effect } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { uniqueId } from './form-control';

/** A tab definition; content is a template rendered by `ui-tabs` only while selected. */
@Component({
  selector: 'ui-tab',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [],
  template: `<ng-template #content><ng-content /></ng-template>`,
})
export class UiTab {
  readonly label = input.required<string>();
  readonly content = viewChildren<unknown, TemplateRef<unknown>>('content', { read: TemplateRef });
  readonly template = computed(() => this.content()[0]);
}

/** WAI-ARIA tabs pattern: roving tabindex, arrow keys, Home and End. Activation follows focus. */
@Component({
  selector: 'ui-tabs',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [NgTemplateOutlet],
  template: `
    <div class="ui-tabs__list" role="tablist" [attr.aria-label]="label()" (keydown)="onKey($event)">
      @for (tab of tabs(); track $index) {
        <button
          #tabButton
          type="button"
          role="tab"
          class="ui-tabs__tab"
          [id]="uid + '-tab-' + $index"
          [attr.aria-selected]="selected() === $index"
          [attr.aria-controls]="uid + '-panel-' + $index"
          [attr.tabindex]="selected() === $index ? 0 : -1"
          (click)="select($index)"
        >{{ tab.label() }}</button>
      }
    </div>
    @for (tab of tabs(); track $index) {
      <div
        role="tabpanel"
        class="ui-tabs__panel"
        [id]="uid + '-panel-' + $index"
        [attr.aria-labelledby]="uid + '-tab-' + $index"
        [hidden]="selected() !== $index"
        tabindex="0"
      >
        @if (selected() === $index && tab.template(); as tpl) {<ng-container [ngTemplateOutlet]="tpl" />}
      </div>
    }
  `,
})
export class UiTabs {
  readonly label = input('Tabs');
  protected readonly tabs = contentChildren(UiTab);
  protected readonly selected = signal(0);
  protected readonly uid = uniqueId('ui-tabs');
  private readonly buttons = viewChildren<ElementRef<HTMLButtonElement>>('tabButton');

  constructor() {
    effect(() => {
      const count = this.tabs().length;
      if (count > 0 && this.selected() >= count) {
        this.selected.set(count - 1);
      }
    });
  }

  protected select(index: number): void {
    this.selected.set(index);
  }

  protected onKey(event: KeyboardEvent): void {
    const count = this.tabs().length;
    const current = this.selected();
    const next: Record<string, number> = {
      ArrowRight: (current + 1) % count,
      ArrowLeft: (current - 1 + count) % count,
      Home: 0,
      End: count - 1,
    };
    if (event.key in next) {
      event.preventDefault();
      this.selected.set(next[event.key]);
      this.buttons()[next[event.key]]?.nativeElement.focus();
    }
  }
}
