# 0003. Stable message identity and commit semantics across the webview RPC

- **Status**: Proposed
- **Date**: 2026-12-05
- **Issue**: https://github.com/afri-bit/candb-studio/issues/4
- **Related**: [#7](https://github.com/afri-bit/candb-studio/issues/7), [#5](https://github.com/afri-bit/candb-studio/issues/5), [PR #14](https://github.com/afri-bit/candb-studio/pull/14)
- **Spec**: none yet (bug fix; behaviour to be added to `openspec/specs/database-editor/` when archived)

## Context

The custom editor addresses a message to the extension host by its **CAN id**: every RPC (`updateMessage`, `updateSignal`, `linkSignalToMessage`, ...) carries `messageId`, and the webview selects a message with `messages.find(m => m.id === selectedMessageId)`.

The ID field of the Definition tab is itself an edit of that key. The number input posted `updateMessage` on **every keystroke**, so after the first digit the host re-keyed the message, the webview's `selectedMessageId` matched nothing, and the editor pane cleared ([#4](https://github.com/afri-bit/candb-studio/issues/4)). Related defects found while analysing it:

- clearing the field posted id `0` (`Number('') === 0`);
- the host did not check that the id was an integer or in range;
- a duplicate id was rejected by the host but only written to the log, so the user saw nothing (violates "fail explicit" in `.claude/rules/automotive-quality.md`);
- a rejected update could still have applied other fields from the same payload.

In the DBC format the id is one number per `BO_` line, and extended (29-bit) frames are marked by setting bit 31 (`0x80000000`). `Message.id` keeps that raw number, so standard `0x64` and extended `0x64` (`0x80000064`) are already two different messages. PR #14 changes how ids are *displayed* (an `x` suffix) and sent, not how they are stored.

## Options

### Option A - Keep the raw DBC id as the message identity

Pros: it is the DBC-native key; develop and PR #14 already use it; the RPC contract and the tree view / Signal Lab stay unchanged. Cons: the key is editable, so the webview must follow a message to its new id.

### Option B - Opaque host-assigned key per message

Pros: identity never changes when the user edits the id. Cons: touches every `messageId` payload, the tree and Signal Lab; needs a persistence story for the key (it does not exist in a `.dbc` file).

### Option C - Array index

Pros: trivial. Cons: shifts on add/remove; unsafe.

## Decision

**Option A.** The raw DBC id stays the identity. The contract `updateMessage(uri, messageId, changes)` is unchanged, with three hardening rules:

1. **The host is the authority.** `CanDatabaseService.updateMessage` validates the id (integer, `0..0x1FFFFFFF` or `0x80000000..0x9FFFFFFF`, not used by another message) **before mutating anything**, so a rejected update never half-applies. The rule is a pure function in `src/core/models/database/messageIdRule.ts`.
2. **Rejections are visible.** The handler answers a failed `updateMessage` with `mutation.error { documentUri, messageId, key?, message }`; the editor shows the reason next to the field. It is still logged.
3. **The ID field commits on Enter/blur, not per keystroke.** An invalid draft is never posted (the webview checks emptiness, whole-number syntax and duplicates for an immediate message; the host re-checks). Esc reverts. After a successful commit the selection follows the message to its new id until the host echoes the change.

Non-goals: hex entry and the `x` suffix for extended ids (arrive with PR #14); undo/redo; changing how the tree view or Signal Lab address messages.

## Consequences

- Easier: the ID can be edited; every rejected edit explains itself; the validation rule is unit-testable without VS Code.
- Harder: the webview carries a small "pending target id" state until the host echoes the re-key.
- Follow-up: Option B should be revisited if undo/redo or signal rename-by-name (same class of problem: name as key) is built.
- PR #14 touches the same code (`MessageEditor.svelte`, `CanDatabaseService.updateMessage`) and targets `main`; it needs a rebase onto `develop` after this lands. Its range rule for extended ids can replace `validateMessageId` if it models them differently.

## Notes

- Reproduced in a browser against the built webview before and after the change (stubbed VS Code API); not yet exercised in a real VS Code host.
- Analysis comments: [#4](https://github.com/afri-bit/candb-studio/issues/4), [#7](https://github.com/afri-bit/candb-studio/issues/7), [#5](https://github.com/afri-bit/candb-studio/issues/5).
