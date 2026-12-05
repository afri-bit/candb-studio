## Why
Real projects use many interfaces. Only the virtual adapter and CANsub work today; SocketCAN appears in the UI without a backend. Engineers on Linux benches (SocketCAN), Kvaser or Vector hardware cannot use Signal Lab.

## What Changes
- Implement the SocketCAN backend (Linux).
- Add Kvaser and Vector read paths behind `ICanBusAdapter`.
- Per-family prerequisites, clear errors, clean disconnect and re-connect.
- Document a bit-rate selection in the connect flow (currently fixed at 500 kbit/s).

## Capabilities
### New Capabilities
- `hardware-adapters`: adapter families beyond virtual and CANsub.

### Modified Capabilities
None.

## Out of scope
Transmit for new families (follow-up), LIN/FlexRay, remote/cloud bus access.

## Risk if wrong
Wrong bit timing or mislabelled direction produces misleading traces; transmit on a live vehicle bus is safety-relevant and stays out of scope until reviewed.

Legacy draft: docs/history/speckit/007-multi-can-adapters (includes `architecture.md`).
