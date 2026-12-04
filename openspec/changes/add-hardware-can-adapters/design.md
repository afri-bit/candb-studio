## Context
Decision needed on how vendor stacks are reached: native Node addon, vendor JS SDK (as CANsub does), or an out-of-process bridge (draft 007 proposed a Python bridge).

## Decision (to be confirmed by ADR)
Prefer an out-of-process, versioned bridge with a minimal framed protocol so a crashing driver cannot take down the extension host and no native build is shipped inside the `.vsix`. SocketCAN may use a small native helper or the bridge. The ADR must compare options on security, install burden and real-time behaviour.

## Rejected for now
Bundled native addons for every vendor: platform matrix and signing burden.

## Risks
Driver licensing, timestamp accuracy (hardware vs host clock) and direction flags differ per vendor; each adapter needs a documented timestamp source.
