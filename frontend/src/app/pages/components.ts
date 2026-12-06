import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { UiAlert, UiBadge, UiButton, UiCard, UiCheckbox, UiDataTable, UiDialog, UiSwitch, UiTab, UiTabs, UiTextField, TableColumn } from '../../lib/ui';
import { DEMO_MEMBERS } from '../fixtures/members';

@Component({
  selector: 'app-components',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [FormsModule, UiAlert, UiBadge, UiButton, UiCard, UiCheckbox, UiDataTable, UiDialog, UiSwitch, UiTab, UiTabs, UiTextField],
  template: `
    <h1>Components</h1>
    <section class="section stack" aria-labelledby="buttons"><h2 id="buttons">Button</h2>
      <div class="row">
        <button uiButton>Primary</button>
        <button uiButton variant="secondary">Secondary</button>
        <button uiButton variant="ghost">Ghost</button>
        <button uiButton variant="danger">Danger</button>
        <button uiButton size="sm">Small</button>
        <button uiButton [loading]="true">Saving</button>
        <button uiButton [disabled]="true">Disabled</button>
        <a uiButton variant="secondary" href="https://angular.dev" rel="noopener">Link button</a>
      </div>
    </section>
    <section class="section stack" aria-labelledby="badges"><h2 id="badges">Badge and Alert</h2>
      <div class="row"><ui-badge>Neutral</ui-badge><ui-badge tone="success">Active</ui-badge><ui-badge tone="danger">Suspended</ui-badge><ui-badge tone="info">New</ui-badge></div>
      <ui-alert heading="Heads up">Informational message (polite live region).</ui-alert>
      <ui-alert tone="success" heading="Saved">Changes were stored.</ui-alert>
      <ui-alert tone="danger" heading="Something failed">Error message (assertive live region).</ui-alert>
    </section>
    <section class="section stack" aria-labelledby="forms"><h2 id="forms">Form controls</h2>
      <div class="grid">
        <ui-text-field label="Full name" hint="As it appears on the account." [(ngModel)]="name" required />
        <ui-text-field label="Email" type="email" autocomplete="email" error="Enter a valid email address." [(ngModel)]="email" />
        <ui-text-field label="Disabled field" [ngModel]="'Read only value'" [disabled]="true" />
      </div>
      <ui-checkbox [(ngModel)]="terms">I accept the terms</ui-checkbox>
      <ui-switch [(ngModel)]="notifications">Email notifications</ui-switch>
    </section>
    <section class="section stack" aria-labelledby="cards"><h2 id="cards">Card, Tabs and Dialog</h2>
      <ui-card>
        <span uiCardHeader>Composed card</span>
        Body content is projected; header and footer are optional slots.
        <span uiCardFooter><button uiButton variant="ghost" size="sm">Cancel</button><button uiButton size="sm" (click)="dialogOpen.set(true)">Open dialog</button></span>
      </ui-card>
      <ui-tabs label="Example tabs">
        <ui-tab label="Overview">Overview panel. Use arrow keys, Home and End to move between tabs.</ui-tab>
        <ui-tab label="Details">Details panel.</ui-tab>
        <ui-tab label="History">History panel.</ui-tab>
      </ui-tabs>
      <ui-dialog heading="Confirm action" [(open)]="dialogOpen">
        <p>Dialogs trap focus, close with Escape and return focus to the control that opened them.</p>
        <span uiDialogActions><button uiButton variant="secondary" (click)="dialogOpen.set(false)">Cancel</button><button uiButton (click)="dialogOpen.set(false)">Confirm</button></span>
      </ui-dialog>
    </section>
    <section class="section stack" aria-labelledby="tables"><h2 id="tables">Data table</h2>
      <ui-data-table caption="Demo members (fictional)" [columns]="columns" [rows]="members" />
      <ui-data-table caption="Empty state" [columns]="columns" [rows]="[]" />
    </section>
  `,
})
export class Components {
  protected name = '';
  protected email = 'not-an-email';
  protected terms = false;
  protected notifications = true;
  protected readonly dialogOpen = signal(false);
  protected readonly members = DEMO_MEMBERS as unknown as readonly Record<string, unknown>[];
  protected readonly columns: readonly TableColumn<Record<string, unknown>>[] = [
    { key: 'name', header: 'Name', sortable: true },
    { key: 'plan', header: 'Plan', sortable: true },
    { key: 'status', header: 'Status' },
    { key: 'joined', header: 'Joined', sortable: true },
  ];
}
