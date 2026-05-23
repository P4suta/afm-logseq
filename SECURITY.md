# Security policy

## Reporting a vulnerability

If you discover a security vulnerability in afm-logseq — an XSS in the
rendered block, a sandbox escape via the plugin host, an unsafe `eval`
path, or anything with exploitative potential — **do not open a public
issue**. Instead:

1. Preferred: open a private report via
   [GitHub Security Advisories](https://github.com/P4suta/afm-logseq/security/advisories/new).
2. Alternative: email the maintainer at
   `42543015+P4suta@users.noreply.github.com` with the subject
   `[afm-logseq security] <short summary>`.

## Response expectations

- We acknowledge reports within **7 days**.
- Triage, patch, and coordinated disclosure typically complete within
  **30–60 days** for high-severity issues, faster for critical ones.

## Scope

In scope:
- HTML-escape bypass in rendered block content.
- Plugin-host privilege escalation reachable from graph content.

Out of scope:
- Vulnerabilities in afm itself — please report those at
  <https://github.com/P4suta/afm/security/advisories/new>.
- Vulnerabilities in Logseq itself — report upstream at
  <https://github.com/logseq/logseq/security>.

## Supported versions

afm-logseq is pre-1.0. Only the `main` branch is supported.

| Version | Supported |
|---|---|
| main  | ✅ |
| <1.0  | ❌ (use main) |
