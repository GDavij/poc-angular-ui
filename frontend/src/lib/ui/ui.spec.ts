import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { expectNoAxeViolations } from '../testing';
import { TableColumn, UiAlert, UiBadge, UiButton, UiCard, UiCheckbox, UiDataTable, UiDialog, UiSwitch, UiTab, UiTabs, UiTextField } from './index';

@Component({
  imports: [ReactiveFormsModule, UiAlert, UiBadge, UiButton, UiCard, UiCheckbox, UiDataTable, UiDialog, UiSwitch, UiTab, UiTabs, UiTextField],
  template: `
    <button uiButton id="plain" (click)="clicks.set(clicks() + 1)">Go</button>
    <button uiButton id="busy" [loading]="true" (click)="clicks.set(clicks() + 1)">Busy</button>
    <button uiButton id="off" [disabled]="true" (click)="clicks.set(clicks() + 1)">Off</button>
    <ui-alert id="info" heading="Note">Info</ui-alert>
    <ui-alert id="err" tone="danger">Bad</ui-alert>
    <ui-badge tone="success">OK</ui-badge>
    <ui-card><span uiCardHeader>Head</span>Body<span uiCardFooter>Foot</span></ui-card>
    <ui-text-field id="name" label="Name" hint="Hint text" [error]="error()" [formControl]="name" />
    <ui-checkbox [formControl]="agree">Agree</ui-checkbox>
    <ui-switch [formControl]="notify">Notify</ui-switch>
    <ui-tabs label="Sections"><ui-tab label="One">First</ui-tab><ui-tab label="Two">Second</ui-tab><ui-tab label="Three">Third</ui-tab></ui-tabs>
    <ui-dialog heading="Confirm" [(open)]="dialogOpen"><p>Body</p><span uiDialogActions><button uiButton>OK</button></span></ui-dialog>
    <ui-data-table caption="People" [columns]="columns" [rows]="rows" />
    <ui-data-table caption="Nobody" [columns]="columns" [rows]="[]" emptyMessage="Nothing here" />
  `,
})
class HostComponent {
  clicks = signal(0);
  error = signal('');
  dialogOpen = signal(false);
  name = new FormControl('', { nonNullable: true });
  agree = new FormControl(false, { nonNullable: true });
  notify = new FormControl(true, { nonNullable: true });
  columns: TableColumn<{ name: string; age: number }>[] = [
    { key: 'name', header: 'Name', sortable: true },
    { key: 'age', header: 'Age', sortable: true },
  ];
  rows = [{ name: 'Bea', age: 30 }, { name: 'Al', age: 9 }, { name: 'Cy', age: 100 }];
}

describe('UI library', () => {
  let fixture: ComponentFixture<HostComponent>;
  let host: HostComponent;
  let root: HTMLElement;
  const q = <T extends Element>(selector: string) => root.querySelector(selector) as T;

  beforeEach(async () => {
    // jsdom does not implement the modal dialog API; emulate the observable behavior.
    HTMLDialogElement.prototype.showModal = function (this: HTMLDialogElement) { this.setAttribute('open', ''); };
    HTMLDialogElement.prototype.close = function (this: HTMLDialogElement) { this.removeAttribute('open'); this.dispatchEvent(new Event('close')); };
    await TestBed.configureTestingModule({ imports: [HostComponent] }).compileComponents();
    fixture = TestBed.createComponent(HostComponent);
    host = fixture.componentInstance;
    root = fixture.nativeElement;
    fixture.detectChanges();
  });

  it('whole kit has no axe violations in default state', async () => {
    await expectNoAxeViolations(root);
  });

  it('whole kit has no axe violations in error state', async () => {
    host.error.set('Name is required.');
    fixture.detectChanges();
    await expectNoAxeViolations(root);
  });

  describe('Button', () => {
    it('applies variant classes and fires click when idle', () => {
      q<HTMLButtonElement>('#plain').click();
      expect(host.clicks()).toBe(1);
      expect(q('#plain').className).toContain('ui-button--primary');
    });

    it('blocks clicks and exposes aria-busy while loading', () => {
      q<HTMLButtonElement>('#busy').click();
      expect(host.clicks()).toBe(0);
      expect(q('#busy').getAttribute('aria-busy')).toBe('true');
    });

    it('blocks clicks and sets disabled when disabled', () => {
      q<HTMLButtonElement>('#off').click();
      expect(host.clicks()).toBe(0);
      expect(q('#off').hasAttribute('disabled')).toBe(true);
    });
  });

  describe('Alert', () => {
    it('uses polite status role for info and assertive alert role for danger', () => {
      expect(q('#info').getAttribute('role')).toBe('status');
      expect(q('#err').getAttribute('role')).toBe('alert');
    });
  });

  describe('Card', () => {
    it('projects header, body and footer into their slots', () => {
      expect(q('.ui-card__header').textContent).toContain('Head');
      expect(q('.ui-card__body').textContent).toContain('Body');
      expect(q('.ui-card__footer').textContent).toContain('Foot');
    });
  });

  describe('TextField', () => {
    it('associates label and hint with the input', () => {
      const input = q<HTMLInputElement>('#name input');
      const label = q<HTMLLabelElement>('#name label');
      expect(label.htmlFor).toBe(input.id);
      expect(input.getAttribute('aria-describedby')).toContain('-hint');
    });

    it('writes typed text to the form control and reads control values', () => {
      const input = q<HTMLInputElement>('#name input');
      input.value = 'Ada';
      input.dispatchEvent(new Event('input'));
      expect(host.name.value).toBe('Ada');
      host.name.setValue('Grace');
      fixture.detectChanges();
      expect(input.value).toBe('Grace');
    });

    it('exposes the error text with aria-invalid and aria-describedby', () => {
      host.error.set('Required');
      fixture.detectChanges();
      const input = q<HTMLInputElement>('#name input');
      expect(input.getAttribute('aria-invalid')).toBe('true');
      expect(input.getAttribute('aria-describedby')).toContain('-error');
      expect(q('#name .ui-field__error').textContent).toBe('Required');
    });

    it('disables the native input when the control is disabled', () => {
      host.name.disable();
      fixture.detectChanges();
      expect(q<HTMLInputElement>('#name input').disabled).toBe(true);
    });
  });

  describe('Checkbox and Switch', () => {
    it('checkbox propagates changes to the form control', () => {
      const box = q<HTMLInputElement>('ui-checkbox input');
      box.checked = true;
      box.dispatchEvent(new Event('change'));
      expect(host.agree.value).toBe(true);
    });

    it('switch reflects value in aria-checked and toggles on click', () => {
      const toggle = q<HTMLButtonElement>('ui-switch button');
      expect(toggle.getAttribute('role')).toBe('switch');
      expect(toggle.getAttribute('aria-checked')).toBe('true');
      toggle.click();
      fixture.detectChanges();
      expect(host.notify.value).toBe(false);
      expect(toggle.getAttribute('aria-checked')).toBe('false');
    });
  });

  describe('Tabs', () => {
    const tabs = () => Array.from(root.querySelectorAll<HTMLButtonElement>('[role="tab"]'));
    const key = (name: string) => q('[role="tablist"]').dispatchEvent(new KeyboardEvent('keydown', { key: name, bubbles: true }));

    it('selects the first tab and shows only its panel content', () => {
      expect(tabs()[0].getAttribute('aria-selected')).toBe('true');
      expect(tabs()[0].tabIndex).toBe(0);
      expect(tabs()[1].tabIndex).toBe(-1);
      expect(root.querySelector('[role="tabpanel"]:not([hidden])')?.textContent).toContain('First');
    });

    it('moves selection with arrow keys, wrapping, Home and End', () => {
      key('ArrowRight'); fixture.detectChanges();
      expect(tabs()[1].getAttribute('aria-selected')).toBe('true');
      key('End'); fixture.detectChanges();
      expect(tabs()[2].getAttribute('aria-selected')).toBe('true');
      key('ArrowRight'); fixture.detectChanges();
      expect(tabs()[0].getAttribute('aria-selected')).toBe('true');
      key('ArrowLeft'); fixture.detectChanges();
      expect(tabs()[2].getAttribute('aria-selected')).toBe('true');
      key('Home'); fixture.detectChanges();
      expect(tabs()[0].getAttribute('aria-selected')).toBe('true');
    });

    it('selects on click and links tab and panel through aria attributes', () => {
      tabs()[1].click(); fixture.detectChanges();
      const panelId = tabs()[1].getAttribute('aria-controls')!;
      const panel = root.querySelector<HTMLElement>('#' + panelId)!;
      expect(panel.getAttribute('aria-labelledby')).toBe(tabs()[1].id);
      expect(panel.hidden).toBe(false);
      expect(panel.textContent).toContain('Second');
    });
  });

  describe('Dialog', () => {
    it('opens as a modal when open is true and syncs state back when closed', () => {
      const dialog = q<HTMLDialogElement>('dialog');
      expect(dialog.hasAttribute('open')).toBe(false);
      host.dialogOpen.set(true);
      fixture.detectChanges();
      expect(dialog.hasAttribute('open')).toBe(true);
      expect(dialog.getAttribute('aria-labelledby')).toBeTruthy();
      q<HTMLButtonElement>('[aria-label="Close dialog"]').click();
      fixture.detectChanges();
      expect(host.dialogOpen()).toBe(false);
      expect(dialog.hasAttribute('open')).toBe(false);
    });

    it('closes when the native cancel event (Escape) fires', () => {
      host.dialogOpen.set(true);
      fixture.detectChanges();
      q('dialog').dispatchEvent(new Event('cancel'));
      fixture.detectChanges();
      expect(host.dialogOpen()).toBe(false);
    });
  });

  describe('DataTable', () => {
    const names = () => Array.from(root.querySelectorAll('ui-data-table:first-of-type tbody tr td:first-child')).map((td) => td.textContent);

    it('renders caption, column headers and rows', () => {
      expect(root.querySelector('caption')?.textContent).toBe('People');
      expect(names()).toEqual(['Bea', 'Al', 'Cy']);
    });

    it('sorts ascending then descending and reports aria-sort', () => {
      const sortName = root.querySelector<HTMLButtonElement>('th button')!;
      sortName.click(); fixture.detectChanges();
      expect(names()).toEqual(['Al', 'Bea', 'Cy']);
      expect(root.querySelector('th')!.getAttribute('aria-sort')).toBe('ascending');
      sortName.click(); fixture.detectChanges();
      expect(names()).toEqual(['Cy', 'Bea', 'Al']);
      expect(root.querySelector('th')!.getAttribute('aria-sort')).toBe('descending');
    });

    it('sorts numeric columns numerically', () => {
      const buttons = root.querySelectorAll<HTMLButtonElement>('th button');
      buttons[1].click(); fixture.detectChanges();
      expect(names()).toEqual(['Al', 'Bea', 'Cy']);
    });

    it('shows the empty message spanning all columns', () => {
      const cell = root.querySelector('.ui-table__empty')!;
      expect(cell.textContent).toBe('Nothing here');
      expect(cell.getAttribute('colspan')).toBe('2');
    });
  });
});
