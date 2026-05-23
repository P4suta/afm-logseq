# 0001. Bundle afm as WASM rather than spawning the CLI

- Status: accepted
- Date: 2026-04-28
- Deciders: @P4suta
- Tags: architecture, integration

## Context

afm — the Aozora Flavored Markdown reference parser — is implemented in
Rust and ships an `afm` CLI plus an `afm-wasm` crate (compiled to
`wasm32-unknown-unknown`).

Logseq runs as an Electron app on desktop and as a mobile app on iOS
and Android. The plugin host is an iframe-style sandbox; spawning
subprocesses is not available, and even on desktop it would break
mobile parity.

## Decision

Bundle afm as WASM. The plugin ships `dist/main.js`, `package.json`,
`index.html`, and `dist/afm.wasm`. No external binary, no network calls.

## Consequences

Easier:
- **Identical behaviour across platforms** — desktop and mobile run the
  same parser bytes.
- **Offline-first** — Logseq's local-first promise stays intact.
- **No installation friction** — once the plugin is enabled, nothing
  else is needed.

Harder:
- **Bundle size.** afm's WASM bundle is expected at 1–2 MiB compressed.
  We monitor in CI; if it exceeds 5 MiB we revisit (lazy-load on first
  afm content detection).
- **Async parser** — `WebAssembly.instantiate` is async, so the
  renderer must defer rendering until the parser resolves.

## Alternatives considered

- **Spawn CLI** — rejected. Mobile parity is non-negotiable.
- **HTTP backend** — rejected. Breaks offline use and creates a
  privacy gradient inside graphs.

## References

- afm-wasm crate:
  <https://github.com/P4suta/aozora/tree/main/crates/aozora-wasm>
- Logseq plugin API: <https://logseq.github.io/plugins/>
