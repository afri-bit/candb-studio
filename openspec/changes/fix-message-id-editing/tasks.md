## 1. Decision (agents system-architect, ux-designer)
- [x] 1.1 ADR-0003 message identity and commit semantics (docs/adr/0003-message-identity-and-commit-semantics.md)

## 2. Host (agent vscode-extension)
- [x] 2.1 Pure id rule with boundary tests (`test/unit/core/models/messageIdRule.test.ts`)
- [x] 2.2 `updateMessage` validates before mutating; duplicate error names the other message (`CanDatabaseService.test.ts`, suite "updateMessage id (issue #4)")
- [x] 2.3 Rejected edits are posted to the editor as `mutation.error` (type-checked; covered by the browser repro in 3.2, no automated test)

## 3. Webview (agent frontend-webview)
- [x] 3.1 ID field commits on Enter/blur, Esc reverts, inline `role="alert"` error, selection follows the new id
- [ ] 3.2 Automated webview test for 3.1 (verified so far only by a scripted headless-browser repro against a stubbed host, not by a committed test)

## 4. Verification (agent tester)
- [ ] 4.1 Exercise in a real VS Code host (not available in the cloud sandbox)
