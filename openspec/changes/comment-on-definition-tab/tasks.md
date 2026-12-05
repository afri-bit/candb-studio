## 1. Decision (agents ux-designer, product-manager)
- [x] 1.1 Comment as a multi-row field under Name on Definition; remove the Comment tab (UX review, issue #5)
- [x] 1.2 Confirm multi-line comments round-trip unchanged through serialize / parse (script: LF, CRLF, quotes, backslash, trailing newline, blank line, semicolon, padding - all identical for message and signal)

## 2. Webview (agent frontend-webview)
- [x] 2.1 `PropertyGrid` supports a `textarea` property (rows, hint, error, input / blur / keydown handlers)
- [x] 2.2 Message Definition: Comment under Name; Comment tab and its styles removed (verified by scripted browser repro: field order, no tab, multi-line edit sent exactly, add-then-describe flow)
- [x] 2.3 Signal Definition: Comment under Name with the "shared" note; Comment tab and its styles removed (same repro)
- [ ] 2.4 Automated webview tests (the webview has no test runner yet; scripted headless-browser repro only)

## 3. Verification (agent tester)
- [ ] 3.1 Exercise in a real VS Code host (not available in the cloud sandbox)
