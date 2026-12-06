import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { expectNoAxeViolations } from '../lib/testing';
import { App } from './app';
import { routes } from './app.routes';
import { DEMO_MEMBERS } from './fixtures/members';

describe('Showcase app', () => {
  beforeEach(async () => {
    HTMLDialogElement.prototype.showModal = function (this: HTMLDialogElement) { this.setAttribute('open', ''); };
    HTMLDialogElement.prototype.close = function (this: HTMLDialogElement) { this.removeAttribute('open'); };
    await TestBed.configureTestingModule({ providers: [provideRouter(routes)] }).compileComponents();
  });

  it('redirects the root to foundations and lazy-loads each page', async () => {
    const harness = await RouterTestingHarness.create();
    for (const [url, heading] of [['/', 'Foundations'], ['/components', 'Components'], ['/screens', 'Screens'], ['/unknown', 'Foundations']]) {
      await harness.navigateByUrl(url);
      expect(harness.routeNativeElement?.querySelector('h1')?.textContent).toBe(heading);
    }
  });

  for (const url of ['/foundations', '/components', '/screens']) {
    it(`${url} has no axe violations`, async () => {
      const harness = await RouterTestingHarness.create();
      await harness.navigateByUrl(url);
      await expectNoAxeViolations(harness.routeNativeElement!);
    });
  }

  it('shell exposes a skip link, labelled navigation and a theme group', async () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const el: HTMLElement = fixture.nativeElement;
    expect(el.querySelector('a.skip-link')?.getAttribute('href')).toBe('#main');
    expect(el.querySelector('nav')?.getAttribute('aria-label')).toBe('Main');
    expect(el.querySelectorAll('[aria-pressed]').length).toBe(3);
    await expectNoAxeViolations(el);
  });

  it('screens: search filters members and shows an empty state', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/screens');
    const el = harness.routeNativeElement!;
    const search = el.querySelector<HTMLInputElement>('input[type="search"]')!;
    expect(el.querySelectorAll('tbody tr').length).toBe(DEMO_MEMBERS.length);
    search.value = 'blair';
    search.dispatchEvent(new Event('input'));
    harness.detectChanges();
    expect(el.querySelectorAll('tbody tr').length).toBe(1);
    search.value = 'zzz';
    search.dispatchEvent(new Event('input'));
    harness.detectChanges();
    expect(el.querySelector('.ui-table__empty')?.textContent).toContain('No member matches');
  });

  it('screens: invalid form shows errors, valid form shows success', async () => {
    vi.useFakeTimers();
    try {
      const harness = await RouterTestingHarness.create();
      await harness.navigateByUrl('/screens');
      const el = harness.routeNativeElement!;
      el.querySelectorAll<HTMLButtonElement>('[role="tab"]')[1].click();
      harness.detectChanges();
      const form = el.querySelector('form')!;
      form.dispatchEvent(new Event('submit'));
      harness.detectChanges();
      expect(el.querySelector('[role="alert"]')?.textContent).toContain('2 field(s)');
      const [name, email] = Array.from(el.querySelectorAll<HTMLInputElement>('form input.ui-input'));
      name.value = 'Test Person'; name.dispatchEvent(new Event('input'));
      email.value = 'test@example.test'; email.dispatchEvent(new Event('input'));
      form.dispatchEvent(new Event('submit'));
      await vi.advanceTimersByTimeAsync(500);
      harness.detectChanges();
      expect(el.querySelector('[role="status"]')?.textContent).toContain('Member saved');
    } finally {
      vi.useRealTimers();
    }
  });
});
