## Why
Comments typed for a message or signal were lost (issue #7): the text was sent only when the field lost focus, and every update from the host replaced the text still being typed. After "Add message" nothing was selected, so the user had to find and open the new row before naming it.

## What Changes
- Message and signal comments are sent shortly after typing stops, on blur and on Ctrl/Cmd+Enter; Esc reverts. A host update never replaces text that has not been sent yet.
- "Add message" selects the new message and puts the cursor in its Name field.

## Capabilities
### New Capabilities
None.

### Modified Capabilities
- `database-editor`: comment editing and new-message selection.

## Out of scope
Showing signals ordered by start bit and creating a signal inside the message view (planned for 0.5.0, needs a decision on the sort key for Motorola signals), the Comment field on the Definition tab (#5), node / value-table comments, ID editing (#4).

## Risk if wrong
A comment sent to the wrong message would document the wrong frame. The draft remembers the item it belongs to and is sent to that item even when the selection changes first.

Issue: #7. Builds on #4 (PR #17).
