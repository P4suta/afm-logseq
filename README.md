# afm-logseq

A [Logseq](https://logseq.com/) plugin that renders [Aozora Flavored
Markdown (afm)](https://github.com/P4suta/afm) — CommonMark + GFM +
Aozora Bunko typography (ruby, bouten, 縦中横, `［＃…］` annotations,
gaiji, accent decomposition) — inside Logseq blocks and pages.

## Status

Pre-alpha scaffolding. Plugin manifest, settings stub, slot renderer
placeholder only.

## What this gives you (target)

- A slash command `/afm` that wraps a block in an afm-rendered macro.
- A macro renderer registered via `logseq.App.onMacroRendererSlotted`,
  which receives the block's afm source and emits the rendered HTML
  (via the bundled WASM parser).
- Optional whole-page conversion: when a page's `afm:` property is
  truthy, every block on the page is processed through afm.
- A settings panel for: writing mode (horizontal / vertical), bouten
  style preset, gaiji fallback policy.

## Install

Until the plugin is listed in Logseq's marketplace, install manually:

1. Build with `npm run build`.
2. **Settings → Plugins → Load unpacked plugin** and select this
   directory.

## Build

```sh
npm install
npm run build       # bundles src/index.ts → dist/main.js via esbuild
npm run dev         # rebuild on change
```

## Compatibility

- Logseq desktop ≥ 0.10.
- Logseq mobile is best-effort; the WASM parser bundle keeps the same
  artefact across platforms.
- afm parser bundled as WASM (target: afm v0.2 onwards).

## Sibling projects

| Repo | Role |
|---|---|
| [`P4suta/aozora`](https://github.com/P4suta/aozora) | Aozora Bunko notation parser |
| [`P4suta/afm`](https://github.com/P4suta/afm) | Aozora Flavored Markdown |
| [`P4suta/aozora-tools`](https://github.com/P4suta/aozora-tools) | Editor tooling |
| `P4suta/afm-hugo` | Hugo module |
| `P4suta/afm-zola` | Zola theme |
| `P4suta/afm-obsidian` | Obsidian plugin |
| **`P4suta/afm-logseq`** (this repo) | **Logseq plugin** |
| `P4suta/afm-pandoc` | Pandoc Lua filter |
| `P4suta/afm-typst` | Typst package |
| `P4suta/afm-epub` | EPUB3 generator |

## Licence

Dual-licensed under [Apache-2.0](./LICENSE-APACHE) OR [MIT](./LICENSE-MIT)
at the user's option. See [`NOTICE`](./NOTICE) for third-party material.
