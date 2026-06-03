# shelbyspeegle Black

A pitch-black dark theme built on the [Vercel / Geist](https://vercel.com/geist/colors) color
palette. Personal theme by shelbyspeegle — baked from the
[One Hunter Vercel](https://marketplace.visualstudio.com/items?itemName=RaillyHugo.one-hunter)
base with hand-tuned color and syntax overrides.

- True `#000000` editor background with `#0a0a0a` panels and `#333333` borders.
- Vercel-pink (`#DE2670`) accents on buttons, selection, and focus.
- Italic comments, blue functions/types, teal strings.

## Install & use

Pick **shelbyspeegle Black** from the theme picker: `Cmd+K Cmd+T`.

If you just made changes locally, reload first: `Cmd+Shift+P` → **Developer: Reload Window**.

---

## How the theme is built

This theme is **generated**, not hand-edited. It's a merge of two things:

1. **Base theme** — `One Hunter Vercel`
   (`~/.vscode/extensions/raillyhugo.one-hunter-*/themes/OneHunter-Vercel-color-theme.json`).
2. **Your overrides** — the blocks scoped to `[One Hunter Theme Vercel]` in your VS Code
   `settings.json`:
   - `workbench.colorCustomizations["[One Hunter Theme Vercel]"]` → workbench/UI colors
   - `editor.tokenColorCustomizations["[One Hunter Theme Vercel]"].textMateRules` → syntax colors

`scripts/build-theme.mjs` reads both, merges them (your values win on conflicts; your token rules
are appended after the base rules so they take precedence), and writes the self-contained
`themes/shelbyspeegle-Black-color-theme.json`. The published theme depends on **neither** the base
extension nor your `settings.json`.

---

## Tweak the colors

You have two workflows. Pick one:

### A. Keep editing in settings.json (easiest)

You're already doing this. Your `[One Hunter Theme Vercel]`-scoped overrides in `settings.json`
remain the source of truth. After editing them, re-bake:

```bash
node scripts/build-theme.mjs
```

Then reload the window and confirm in the editor.

> Note: those overrides are *scoped to the One Hunter theme name*, so they only render while One
> Hunter is the active theme. To preview tweaks live, switch to One Hunter Vercel, adjust, then
> re-bake into shelbyspeegle Black.

### B. Edit the baked theme file directly

Open `themes/shelbyspeegle-Black-color-theme.json` and edit `colors` (UI) or `tokenColors`
(syntax) directly. Reload the window to see changes. If you go this route, **stop running
`build-theme.mjs`** — it would overwrite your edits from settings.json. Treat the JSON as the
source of truth.

### Color reference

- Workbench color keys: <https://code.visualstudio.com/api/references/theme-color>
- TextMate token scopes: <https://code.visualstudio.com/api/language-extensions/syntax-highlight-guide>
- The Vercel palette this theme draws from: <https://vercel.com/geist/colors>

---

## Regenerate the icon

The Marketplace icon (`icon.png`, 128×128) is rasterized from `scripts/icon.svg`. Edit the SVG,
then:

```bash
bash scripts/build-icon.sh
```

Requires `rsvg-convert` (`brew install librsvg`).

---

## Test before publishing

Build a `.vsix` and install it locally to confirm it works end to end:

```bash
npm install -g @vscode/vsce      # one-time
vsce package                     # produces shelbyspeegle-black-<version>.vsix
code --install-extension shelbyspeegle-black-*.vsix
```

> While developing, this repo is symlinked into `~/.vscode/extensions/` so changes show up on
> reload without packaging. Before installing a real `.vsix`, remove the symlink to avoid two
> copies: `rm ~/.vscode/extensions/shelbyspeegle.shelbyspeegle-black-1.0.0`.

---

## Publish (and sync across machines)

VS Code **Settings Sync** only re-installs extensions that come from the Marketplace —
sideloaded folders don't sync. So publishing *is* the cross-machine sync mechanism.

One-time setup:

1. Create a publisher named `shelbyspeegle` at
   <https://marketplace.visualstudio.com/manage>.
2. Create an Azure DevOps **Personal Access Token** with **Marketplace → Manage** scope
   (<https://dev.azure.com> → User settings → Personal access tokens).
3. `vsce login shelbyspeegle` and paste the PAT.

Every release:

```bash
node scripts/build-theme.mjs          # re-bake if colors changed
# bump "version" in package.json and add a CHANGELOG entry
vsce publish                          # or: vsce publish patch|minor|major
```

After it's live, each machine you sign into with Settings Sync installs **shelbyspeegle Black**
automatically.

> Optional: also publish to [Open VSX](https://open-vsx.org) (`npx ovsx publish`) if you use
> VS Codium / Cursor / other non-Marketplace builds.

---

## Repo layout

```
shelbyspeegle-black/
├── package.json                                  # extension manifest (publisher, theme contribution, icon)
├── icon.png                                       # Marketplace icon (generated)
├── themes/
│   └── shelbyspeegle-Black-color-theme.json       # the baked theme (generated)
├── scripts/
│   ├── build-theme.mjs                            # merges base theme + settings.json overrides
│   ├── icon.svg                                   # icon source
│   └── build-icon.sh                              # rasterizes icon.svg -> icon.png
├── README.md  CHANGELOG.md  LICENSE
└── .vscodeignore  .gitignore
```
