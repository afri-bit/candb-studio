## 1. Format and domain (agents system-architect, automotive-can)
- [ ] 1.1 Define the recording format (versioned, nanosecond timestamps) and record it as an ADR
- [ ] 1.2 `Recorder` and `Player` application services with a replaceable clock for tests

## 2. Infrastructure (agent blf-replay-engineer)
- [ ] 2.1 Streaming writer/reader for the format with truncation handling
- [ ] 2.2 Unit tests: round trip, seek, determinism with a fake clock (agent tester)

## 3. Presentation (agents vscode-extension, frontend-webview)
- [ ] 3.1 Record/Play/Pause/Seek commands and Signal Lab controls
- [ ] 3.2 Guard: playback never transmits to hardware

## 4. Verification (agents tester, technical-writer)
- [ ] 4.1 Integration test through the monitor pipeline
- [ ] 4.2 Docs; `npm run compile`, `npm run lint`, `npm run test:unit` pass
