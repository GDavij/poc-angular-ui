import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { UiAlert, UiBadge, UiButton, UiCard, UiDataTable, UiDialog, UiSwitch, UiTab, UiTabs, UiTextField, TableColumn } from '../../lib/ui';
import { DEMO_MEMBERS } from '../fixtures/members';

type Row = Record<string, unknown>;

/** Simulated application screens composed only from library components and static fixtures. */
@Component({
  selector: 'app-screens',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [FormsModule, UiAlert, UiBadge, UiButton, UiCard, UiDataTable, UiDialog, UiSwitch, UiTab, UiTabs, UiTextField],
  template: `
    <h1>Screens</h1>
    <p>Simulated screens built by composing the library. All data is static and fictional.</p>
    <ui-tabs label="Simulated screens">
      <ui-tab label="Members list">
        <div class="stack">
          <ui-text-field label="Search members" type="search" [ngModel]="query()" (ngModelChange)="query.set($event)" hint="Filters by name or email." />
          <ui-data-table caption="Members" [columns]="columns" [rows]="filtered()" emptyMessage="No member matches your search." />
          <div class="row"><ui-badge tone="info">{{ filtered().length }} shown</ui-badge><button uiButton (click)="inviteOpen.set(true)">Invite member</button></div>
        </div>
      </ui-tab>
      <ui-tab label="Member form">
        <form class="stack" (ngSubmit)="submit()" novalidate>
          @if (saved()) {<ui-alert tone="success" heading="Member saved">The demo form accepted your input (nothing is stored).</ui-alert>}
          @if (submitted() && errors().length) {<ui-alert tone="danger" heading="Fix the highlighted fields">{{ errors().length }} field(s) need attention.</ui-alert>}
          <ui-card>
            <span uiCardHeader>New member</span>
            <div class="stack">
              <ui-text-field label="Full name" name="name" [(ngModel)]="form.name" [error]="submitted() && !form.name ? 'Name is required.' : ''" required />
              <ui-text-field label="Email" type="email" name="email" autocomplete="email" [(ngModel)]="form.email" [error]="submitted() && !validEmail() ? 'Enter a valid email address.' : ''" required />
              <ui-switch name="active" [(ngModel)]="form.active">Account active</ui-switch>
            </div>
            <span uiCardFooter><button uiButton type="submit" [loading]="saving()">Save member</button></span>
          </ui-card>
        </form>
      </ui-tab>
    </ui-tabs>
    <ui-dialog heading="Invite member" [(open)]="inviteOpen">
      <p>An invitation would be sent by email. This is a simulation.</p>
      <span uiDialogActions><button uiButton variant="secondary" (click)="inviteOpen.set(false)">Close</button></span>
    </ui-dialog>
  `,
})
export class Screens {
  protected readonly query = signal('');
  protected readonly inviteOpen = signal(false);
  protected readonly submitted = signal(false);
  protected readonly saving = signal(false);
  protected readonly saved = signal(false);
  protected form = { name: '', email: '', active: true };
  protected readonly columns: readonly TableColumn<Row>[] = [
    { key: 'name', header: 'Name', sortable: true },
    { key: 'email', header: 'Email' },
    { key: 'plan', header: 'Plan', sortable: true },
    { key: 'status', header: 'Status' },
  ];
  protected readonly filtered = computed<readonly Row[]>(() => {
    const q = this.query().trim().toLowerCase();
    return (DEMO_MEMBERS as unknown as Row[]).filter((m) => !q || String(m['name']).toLowerCase().includes(q) || String(m['email']).toLowerCase().includes(q));
  });

  protected validEmail(): boolean {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(this.form.email);
  }

  protected errors(): string[] {
    return [!this.form.name ? 'name' : '', !this.validEmail() ? 'email' : ''].filter(Boolean);
  }

  protected submit(): void {
    this.submitted.set(true);
    this.saved.set(false);
    if (this.errors().length) {
      return;
    }
    this.saving.set(true);
    setTimeout(() => {
      this.saving.set(false);
      this.saved.set(true);
    }, 400);
  }
}
