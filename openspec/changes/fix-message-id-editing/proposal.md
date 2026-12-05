## Why
Editing the ID of a message in the Definition tab clears the editor pane after the first digit (issue #4). The id is also the key the webview uses to address the message, an invalid or duplicate id was rejected without telling the user, and a rejected update could half-apply other fields.

## What Changes
- The ID field commits on Enter or blur instead of on every keystroke; Esc reverts.
- The host validates a new id (whole number, valid range, not used by another message) before changing anything and tells the editor why an edit was rejected.
- After a successful change the same message stays selected.

## Capabilities
### New Capabilities
None.

### Modified Capabilities
- `database-editor`: message identifier editing.

## Out of scope
Hex entry and the `x` suffix for extended ids (PR #14), undo/redo, an opaque message key (see ADR-0003), comment persistence (#7), the Comment field on the Definition tab (#5).

## Risk if wrong
A wrong range rule would reject a legitimate id or accept an id that serialises to a different frame; the rule is a pure function with boundary tests.

Issue: #4. Decision record: docs/adr/0003-message-identity-and-commit-semantics.md.
