---
paths:
  - "src/presentation/webview/**"
  - "src/presentation/editors/**"
  - "src/infrastructure/**"
  - "package.json"
---

# Security rules

- Treat all webview messages as untrusted: validate `type`, shape, sizes and `documentUri` on the host before acting.
- Webview HTML: strict CSP with nonce, no remote content, minimal `localResourceRoots`.
- File and binary input (DBC, BLF, recordings): bounded reads, validate size fields, cap decompression, no catastrophic regexes.
- Spawn processes with argument arrays, never through a shell string; kill children on dispose.
- Paths via `vscode.Uri` / workspace roots, never concatenated strings.
- New dependency: justify in the PR (purpose, alternatives, licence, install scripts, size); run `npm audit`.
- No secrets in repo, logs or webview; logs must not contain frame payloads by default.
- Anything that can transmit on a bus needs explicit user action and visible state; never during replay.
- Escalate to the `security-engineer` agent for changes to these areas.
