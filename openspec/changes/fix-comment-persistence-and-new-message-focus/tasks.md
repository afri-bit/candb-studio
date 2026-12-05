## 1. Analysis (agents system-architect, ux-designer)
- [x] 1.1 Rule out the serializer: message, linked-signal and unlinked-signal comments survive serialize and re-parse (checked with a script; the existing parser tests cover CM_ round trips)

## 2. Webview (agent frontend-webview)
- [x] 2.1 `CommentDraft` helper: debounce, blur, Ctrl/Cmd+Enter, Esc, keeps unsent text on host update, sends to the originating item
- [x] 2.2 Use it for message and signal comments
- [x] 2.3 "Add message" selects the new message and focuses Name
- [x] 2.3a Selection follows the new message only while the user stays on the message that was selected when it was added (found while merging #4's review fixes: without this a pre-selected message was renamed instead)
- [ ] 2.4 Automated webview tests for 2.1-2.3 (verified so far only by scripted headless-browser repros against a stubbed host; the webview has no test runner yet)

## 3. Verification (agent tester)
- [ ] 3.1 Exercise in a real VS Code host, including Ctrl+S while typing (not available in the cloud sandbox)
