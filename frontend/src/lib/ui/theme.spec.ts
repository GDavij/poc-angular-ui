import { TestBed } from '@angular/core/testing';
import { ThemeService } from './theme.service';

describe('ThemeService', () => {
  beforeEach(() => {
    localStorage.clear();
    document.documentElement.removeAttribute('data-theme');
    TestBed.resetTestingModule();
  });

  it('defaults to system and leaves data-theme unset', () => {
    const service = TestBed.inject(ThemeService);
    expect(service.choice()).toBe('system');
    expect(document.documentElement.hasAttribute('data-theme')).toBe(false);
  });

  it('applies and persists an explicit choice, then clears it for system', () => {
    const service = TestBed.inject(ThemeService);
    service.set('light');
    expect(document.documentElement.getAttribute('data-theme')).toBe('light');
    expect(localStorage.getItem('ui-theme')).toBe('light');
    service.set('system');
    expect(document.documentElement.hasAttribute('data-theme')).toBe(false);
  });

  it('restores a stored choice on creation', () => {
    localStorage.setItem('ui-theme', 'dark');
    const service = TestBed.inject(ThemeService);
    expect(service.choice()).toBe('dark');
    expect(document.documentElement.getAttribute('data-theme')).toBe('dark');
  });
});
