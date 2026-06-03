// Bakes the "shelbyspeegle Black" theme by merging the One Hunter Vercel base
// theme with the colorCustomizations / tokenColorCustomizations that live,
// scoped to "[One Hunter Theme Vercel]", in the VS Code user settings.json.
//
// Re-run this any time you tweak those overrides in settings.json:
//   node scripts/build-theme.mjs
import { readFileSync, writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { join } from 'node:path';

const BASE_THEME = join(
  homedir(),
  '.vscode/extensions/raillyhugo.one-hunter-1.4.0/themes/OneHunter-Vercel-color-theme.json',
);
const SETTINGS = join(
  homedir(),
  'Library/Application Support/Code/User/settings.json',
);
const OUT = join(import.meta.dirname, '..', 'themes', 'shelbyspeegle-Black-color-theme.json');

const SCOPE = '[One Hunter Theme Vercel]';
const THEME_NAME = 'shelbyspeegle Black';

// Minimal JSONC -> JSON: strip // line comments and /* */ block comments while
// respecting string literals, then strip trailing commas. Hex colors contain no
// "//", so the only "//" outside strings are comments.
function stripJsonc(text) {
  let out = '';
  let i = 0;
  let inStr = false;
  while (i < text.length) {
    const c = text[i];
    const next = text[i + 1];
    if (inStr) {
      out += c;
      if (c === '\\') {
        out += text[i + 1] ?? '';
        i += 2;
        continue;
      }
      if (c === '"') inStr = false;
      i += 1;
      continue;
    }
    if (c === '"') {
      inStr = true;
      out += c;
      i += 1;
      continue;
    }
    if (c === '/' && next === '/') {
      while (i < text.length && text[i] !== '\n') i += 1;
      continue;
    }
    if (c === '/' && next === '*') {
      i += 2;
      while (i < text.length && !(text[i] === '*' && text[i + 1] === '/')) i += 1;
      i += 2;
      continue;
    }
    out += c;
    i += 1;
  }
  // Drop trailing commas before } or ]
  return out.replace(/,(\s*[}\]])/g, '$1');
}

const base = JSON.parse(readFileSync(BASE_THEME, 'utf8'));
const settings = JSON.parse(stripJsonc(readFileSync(SETTINGS, 'utf8')));

const colorOverrides = settings['workbench.colorCustomizations']?.[SCOPE] ?? {};
const tokenOverrides =
  settings['editor.tokenColorCustomizations']?.[SCOPE]?.textMateRules ?? [];

const merged = {
  name: THEME_NAME,
  type: base.type ?? 'dark',
  // Later keys win, matching VS Code's "customizations override theme" behavior.
  colors: { ...base.colors, ...colorOverrides },
  // Appended after base rules so matching scopes take precedence, same as
  // tokenColorCustomizations layering on top of the base theme.
  tokenColors: [...(base.tokenColors ?? []), ...tokenOverrides],
};

writeFileSync(OUT, `${JSON.stringify(merged, null, 2)}\n`);

console.info(
  `Wrote ${OUT}\n  colors: ${Object.keys(merged.colors).length} (${
    Object.keys(colorOverrides).length
  } overridden)\n  tokenColors: ${merged.tokenColors.length} (+${tokenOverrides.length} appended)`,
);
