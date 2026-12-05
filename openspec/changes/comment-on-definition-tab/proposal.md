## Why
When someone adds a message or signal they want to describe it right away, but the comment lives on a separate "Comment" tab that is easy to overlook (issue #5). Keeping the comment next to the name makes documenting a frame part of defining it.

## What Changes
- The Definition tab of a message and of a signal shows a multi-row Comment field directly under Name.
- The separate Comment tab is removed (one editor for one value, so the two cannot drift apart).
- Multi-line comments are shown and saved exactly as stored. Save behaviour (idle, blur, Ctrl/Cmd+Enter, Esc) is the one from change `fix-comment-persistence-and-new-message-focus`.
- A signal's comment belongs to the signal, not to one message, so the field says it is shared by every message that uses the signal.

## Capabilities
### New Capabilities
None.

### Modified Capabilities
- `database-editor`: where comments are edited.

## Out of scope
Node and value-table comments, rich text, a larger or resizable-by-default editor, ordering signals by start bit (#7, 0.5.0), the extended-id display work (PR #14).

## Risk if wrong
Comments are documentation people rely on. Removing the tab must not hide existing comments, and saving must not change the text (no trimming, no newline changes); checked by serialize / re-parse for multi-line, CRLF, quotes, backslashes and padding.

Issue: #5. Depends on `fix-comment-persistence-and-new-message-focus` (#7 part 1, PR #18).
