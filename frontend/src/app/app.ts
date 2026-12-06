import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { ThemeChoice, ThemeService } from '../lib/ui';

@Component({
  selector: 'app-root',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, RouterLinkActive, RouterOutlet],
  template: `
    <a class="skip-link" href="#main">Skip to content</a>
    <div class="shell">
      <header class="shell__header">
        <div class="shell__bar">
          <a class="shell__brand" routerLink="/">Component Library</a>
          <nav class="shell__nav" aria-label="Main">
            <a routerLink="/foundations" routerLinkActive ariaCurrentWhenActive="page">Foundations</a>
            <a routerLink="/components" routerLinkActive ariaCurrentWhenActive="page">Components</a>
            <a routerLink="/screens" routerLinkActive ariaCurrentWhenActive="page">Screens</a>
          </nav>
          <div class="theme-group" role="group" aria-label="Theme">
            @for (option of themes; track option) {
              <button type="button" class="ui-button ui-button--ghost ui-button--sm" [attr.aria-pressed]="theme.choice() === option" (click)="theme.set(option)">{{ option }}</button>
            }
          </div>
        </div>
      </header>
      <main id="main" class="shell__main" tabindex="-1"><router-outlet /></main>
    </div>
  `,
})
export class App {
  protected readonly theme = inject(ThemeService);
  protected readonly themes: readonly ThemeChoice[] = ['system', 'light', 'dark'];
}
