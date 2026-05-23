# Contributing to afm-logseq

Thank you for considering a contribution. This document covers the local
flow, the licence agreement, and the conventions the repo enforces.

## Licence agreement

By submitting a contribution to this repository you agree that your
contribution is offered under the project's dual licence — Apache-2.0 OR
MIT, at the user's option.

## Issues vs discussions

- Use **Issues** for confirmed bugs, regressions, or concrete feature
  proposals.
- Use **Discussions** for open-ended questions and design ideas.

Security issues do not go in either — see [`SECURITY.md`](./SECURITY.md).

## Local development

Prerequisites:
- **Node.js** ≥ 22 (LTS).
- A Logseq desktop install with developer mode enabled.

```sh
npm install
npm run dev          # esbuild watch → dist/main.js
npm run typecheck    # tsc --noEmit
npm run lint         # eslint
```

Load the unpacked plugin in Logseq via **Settings → Plugins → Load
unpacked plugin** and pick this directory.

## Coding conventions

- **TypeScript strict mode.** No `any` outside vendor declaration files.
- **No fetch / spawn at runtime.** afm parser ships as WASM (ADR-0001).
- **CSS** uses the same token catalogue as `afm/crates/afm-book/theme/`.

## Conventional Commits

Allowed scopes: `slot`, `slash`, `settings`, `wasm`, `styles`,
`manifest`, `docs`, `ci`.

## Pull request gates

- `npm run typecheck && npm run lint && npm test` all green.
- Plugin loads in Logseq without console errors on the example graph
  under `tests/fixtures/`.
