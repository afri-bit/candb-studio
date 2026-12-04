## 1. Domain and ports (agent blf-replay-engineer)
- [ ] 1.1 Add `LogInfo`, `LogFrame` and `ILogSource` (async iterator + seek) in `src/core` / `src/application`
- [ ] 1.2 Unit tests for time-unit conversion and index lookup

## 2. BLF reader (agent blf-replay-engineer)
- [ ] 2.1 Parse file header and object headers; skip unknown objects by size with counters
- [ ] 2.2 Container reader with zlib inflate cap and cross-container reassembly
- [ ] 2.3 Map CAN_MESSAGE, CAN_MESSAGE2, CAN_FD_MESSAGE, CAN_FD_MESSAGE_64 to `CanFrame`
- [ ] 2.4 Golden fixtures (small, synthetic) and fuzz/truncation tests (agent tester)

## 3. Presentation (agents vscode-extension, frontend-webview, ux-designer)
- [ ] 3.1 Open-file command and viewer panel with paged frame list, filter, jump
- [ ] 3.2 Decode with the active database; undecoded frames shown as such
- [ ] 3.3 Summary banner: counts, skipped types, truncation warnings

## 4. Verification (agents tester, security-engineer, technical-writer)
- [ ] 4.1 Security review of reader limits; update threat model notes
- [ ] 4.2 User guide page and engineering reference for the format subset
- [ ] 4.3 `npm run compile`, `npm run lint`, `npm run test:unit` pass
