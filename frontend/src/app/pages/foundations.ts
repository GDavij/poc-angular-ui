import { ChangeDetectionStrategy, Component } from '@angular/core';

interface Token { name: string; role: string; }

@Component({
  selector: 'app-foundations',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <h1>Foundations</h1>
    <p>Design tokens come from the reference blog palette. They are CSS custom properties, so every component follows the active theme (system preference, or the toggle in the header).</p>
    <section class="section" aria-labelledby="colors"><h2 id="colors">Color tokens</h2>
      <div class="grid">
        @for (token of tokens; track token.name) {
          <div class="swatch">
            <span class="swatch__chip" [style.background]="'var(' + token.name + ')'" aria-hidden="true"></span>
            <span><code>{{ token.name }}</code><br />{{ token.role }}</span>
          </div>
        }
      </div>
    </section>
    <section class="section" aria-labelledby="type"><h2 id="type">Typography</h2>
      <h3>Heading level three</h3><p>Body copy uses the Inter stack with a line height of 1.6 and falls back to the system UI font. Webfonts are not bundled in this PoC.</p>
      <p><code>--font-mono</code> is used for code.</p>
    </section>
    <section class="section" aria-labelledby="gaps"><h2 id="gaps">Known gaps</h2>
      <ul><li>Inter and Merriweather files from the reference are not bundled; system fallbacks are used.</li>
      <li>Two reference values were darkened/lightened to meet 4.5:1 text contrast (<code>--text-dim</code> in dark, <code>--terciary</code> in light).</li></ul>
    </section>
  `,
})
export class Foundations {
  protected readonly tokens: readonly Token[] = [
    { name: '--primary', role: 'Primary accent' }, { name: '--secondary', role: 'Secondary accent' }, { name: '--terciary', role: 'Success / tertiary' },
    { name: '--danger', role: 'Errors' }, { name: '--bg', role: 'Page background' }, { name: '--surface', role: 'Cards, inputs' },
    { name: '--surface-muted', role: 'Headers, footers' }, { name: '--border-strong', role: 'Control borders' },
    { name: '--text', role: 'Body text' }, { name: '--text-heading', role: 'Headings' }, { name: '--text-muted', role: 'Hints' },
  ];
}
