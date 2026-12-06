import { readFileSync } from 'node:fs';
import { join } from 'node:path';

/** Parses the three theme blocks of tokens.css and checks WCAG 2.2 AA contrast for text and UI-boundary pairs. */
const css = readFileSync(join(process.cwd(), 'src/lib/styles/tokens.css'), 'utf-8');

function block(startMarker: string): Record<string, string> {
  const start = css.indexOf(startMarker);
  const end = css.indexOf('\n}', start);
  const tokens: Record<string, string> = {};
  for (const match of css.slice(start, end).matchAll(/--([a-z-]+):\s*(#[0-9a-fA-F]{6}|rgba?\([^)]*\))/g)) {
    tokens[match[1]] = match[2];
  }
  return tokens;
}

function channel(value: number): number {
  const v = value / 255;
  return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
}

function luminance(hex: string): number {
  const n = parseInt(hex.slice(1), 16);
  return 0.2126 * channel((n >> 16) & 255) + 0.7152 * channel((n >> 8) & 255) + 0.0722 * channel(n & 255);
}

function contrast(a: string, b: string): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

const themes: Record<string, Record<string, string>> = {
  dark: block(':root[data-theme="dark"]'),
  light: block(':root[data-theme="light"]'),
};
const textPairs: [string, string][] = [
  ['text', 'bg'], ['text', 'surface'], ['text-heading', 'surface'], ['text-heading', 'surface-muted'], ['text-muted', 'surface'],
  ['text-dim', 'bg'], ['primary', 'surface'], ['secondary', 'surface'], ['terciary', 'surface'], ['terciary', 'bg'], ['danger', 'surface'],
  ['primary-text', 'primary'], ['primary-text', 'primary-strong'], ['text-strong', 'surface'],
];

describe('design tokens', () => {
  for (const [theme, tokens] of Object.entries(themes)) {
    describe(theme, () => {
      it('defines the expected tokens', () => {
        expect(Object.keys(tokens)).toEqual(expect.arrayContaining(['bg', 'surface', 'text', 'primary']));
      });

      for (const [fg, bg] of textPairs) {
        it(`${fg} on ${bg} reaches 4.5:1`, () => {
          const foreground = tokens[fg] ?? readExtra(theme, fg);
          const background = tokens[bg];
          expect(foreground, `missing ${fg}`).toBeDefined();
          expect(contrast(foreground, background)).toBeGreaterThanOrEqual(4.5);
        });
      }
    });
  }
});

/** `danger` is declared once in :root (dark) and once per light block. */
function readExtra(theme: string, name: string): string {
  const root = css.match(new RegExp(`--${name}:\\s*(#[0-9a-fA-F]{6})`, 'g')) ?? [];
  const values = root.map((r) => r.slice(-7));
  return theme === 'dark' ? values[0] : values[values.length - 1];
}
