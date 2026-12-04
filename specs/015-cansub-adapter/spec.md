# Feature Specification: CSS Electronics CANsub adapter

**Feature Branch**: `add-css-electronics-cansub` (contributor fork `MatinF/candb-studio`, merged to `main`)  
**Created**: 2026-12-04  
**Status**: Implemented (Unreleased, after 0.3.0)  
**Input**: Retrospective from contributor PR [#15](https://github.com/afri-bit/candb-studio/pull/15) (merge commit `d70b017`; feature commit `9023d4e`, review-fix commit `5ca4cf2`) and the [CHANGELOG `[Unreleased]`](../../CHANGELOG.md) entry. No issue was filed. The PR was accepted and merged without a spec; this document records the as-built behavior and the decisions made in review.

**Sequence**: **Specification 015** — extends the bus connection baseline in [Specification 005: CAN bus connection and Signal Lab](../005-can-bus-signal-lab/spec.md) with the first adapter that talks to a **real CAN bus**. It is a sibling of, not part of, [Specification 007: Multi-vendor CAN adapters](../007-multi-can-adapters/spec.md): the PR template linked 007, but CANsub is a network/USB device reached through a vendor JavaScript SDK, not through the Python bridge described in 007's `architecture.md`. 007 is unchanged by this spec.

No ADR: the adapter implements the existing `ICanBusAdapter` contract and adds no new architectural pattern. The one dependency choice (vendor SDK bundled at build time) is recorded under [Assumptions](#assumptions).

## Implementation status *(as-built)*

| ID | Requirement summary | Status | Notes |
|----|----------------------|--------|--------|
| FR-001 | `cansub` is a selectable adapter type in the connect flow | **Implemented** | `AdapterType.CANsub`, `AdapterFactory`, `ConnectBusCommand`. |
| FR-002 | Channel is `<address>@<channel>`; invalid input is rejected before any network call | **Implemented** | Channel 1–4; address is an IP or host name. |
| FR-003 | Connect applies the bit rate (and CAN FD data bit rate when given) | **Implemented** | Bit rate is the connect flow's fixed default (500 kbit/s); data bit rate is prompted. |
| FR-004 | Received frames reach the same frame pipeline as other adapters, with CAN FD flags | **Implemented** | Host receive time as timestamp. |
| FR-005 | Frames can be transmitted, classic CAN and CAN FD (with BRS) | **Implemented** | Device echoes sent frames (TX confirm). |
| FR-006 | Connecting never changes the device clock | **Implemented** | `syncTime: false`; PTP sync stays active. |
| FR-007 | Cancelling while connecting never leaves the channel open | **Implemented** | Review item 1. |
| FR-008 | Disconnect always ends in the Disconnected state | **Implemented** | Even if closing the channel throws. |
| FR-009 | Channel errors and device-side close are logged and reported to the user's session | **Implemented (adapter)** | Reported through `onError`; see Edge Cases for the UI gap. |
| FR-010 | Failure messages are actionable and keep the SDK error code | **Implemented** | e.g. `(CHANNEL_BUSY)`. |
| FR-011 | CANsub counts as hardware for the virtual-vs-hardware guards | **Implemented** | Connect-flow switch warning and `virtualBus.start` guard. |

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Connect to a CANsub and see live traffic (Priority: P1)

A test engineer has a CSS Electronics CANsub on their network or USB. They run **Connect to CAN bus**, pick **cansub**, enter `192.168.1.165@1` (or a host name such as `97622d1f-eth.local@1`), optionally enter a CAN FD data bit rate, and connect. Frames from the physical bus appear in the Monitor and are decoded with the loaded DBC, exactly as they would from the virtual bus.

**Why this priority**: This is the first adapter that reads a real bus; without it the Monitor and Signal Lab only work on simulated traffic.

**Independent Test**: With a CANsub.2 wired CAN1 to CAN2 (the contributor's bench), connect to channel 1, transmit from channel 2 (or from the product), and confirm the frames appear in the Monitor with correct ID, data, extended flag and, for FD, FD/BRS flags. No vendor driver is installed on the host.

**Acceptance Scenarios**:

1. **Given** a reachable CANsub and a valid `<address>@<channel>`, **When** the user connects, **Then** the connection state goes Connecting → Connected and received frames are delivered to the monitor and decode path.
2. **Given** a CAN FD data bit rate was entered, **When** the user connects, **Then** the channel is opened with that data bit rate and received FD frames carry their FD, BRS and ESI flags.
3. **Given** no data bit rate was entered, **When** the user connects, **Then** the channel is opened for classic CAN.
4. **Given** the adapter is connected, **When** the user disconnects and connects again, **Then** the second connection succeeds without restarting VS Code.

---

### User Story 2 - Transmit from the product (Priority: P1)

With the CANsub connected, the user sends a frame from the Transmit panel (classic CAN or CAN FD with BRS) and sees it on the bus and echoed in the Monitor.

**Why this priority**: Transmit is part of the existing bus workflow ([Specification 005](../005-can-bus-signal-lab/spec.md)); an adapter without it would break that workflow for real hardware.

**Independent Test**: Transmit a classic frame and an FD+BRS frame on CAN1 with CAN2 wired to it; the frames arrive on CAN2 and are echoed on CAN1 in the Monitor.

**Acceptance Scenarios**:

1. **Given** the adapter is connected, **When** the user sends a frame, **Then** its ID, extended flag, FD flag, BRS flag and data are passed to the device unchanged.
2. **Given** the adapter is not connected, **When** a send is attempted, **Then** it fails with a "not connected" error and nothing is sent.
3. **Given** the device rejects or fails a send, **When** the failure occurs, **Then** the user sees a `CANsub send failed: …` error that includes the SDK error code when there is one.

---

### User Story 3 - Understand and recover from failures (Priority: P1)

The user mistypes the channel, picks a channel another client already holds, cancels while the device is slow to answer, or the device is unplugged mid-session. Each case ends in a clear state and a clear message; the channel is never left busy for other clients.

**Why this priority**: A CANsub channel that stays open blocks every other client (including CSS Electronics' own tools) until VS Code restarts. The maintainer's review made this a merge condition.

**Independent Test**: Run the unit scenarios listed under Traceability (cancel during connect, device-side close, error forwarding) and, on hardware, pull the cable or power off the device while connected.

**Acceptance Scenarios**:

1. **Given** a channel name that does not match `<address>@<channel>` with channel 1–4 (for example `can0`, `192.168.1.165@9`, or an address containing `/`, `?`, `#` or spaces), **When** the user connects, **Then** the connection is refused with a message that states the expected format and no network call is made.
2. **Given** the channel is in use by another client, **When** the user connects, **Then** the connect fails with a message that includes the SDK code (for example `CHANNEL_BUSY`) and the state returns to Disconnected.
3. **Given** the user disconnects while the channel is still opening, **When** the open completes, **Then** the channel is closed immediately, the adapter ends Disconnected, and the connect request is reported as cancelled (`CONNECT_CANCELLED`), not as a failure.
4. **Given** a step after the channel opened throws, **When** the connect fails, **Then** the opened channel is closed before the error is reported.
5. **Given** the adapter is connected, **When** the device or network closes the connection (not the client), **Then** the adapter becomes Disconnected, logs the close code, and reports `connection closed by the device or network` through `onError`.
6. **Given** the channel reports an error, **When** it is received, **Then** it is logged and forwarded through `onError`; a close that follows an error does not produce a second error report.

---

### User Story 4 - Never change the device clock (Priority: P2)

A lab runs its CANsub devices with PTP time synchronization. Connecting from CANdb Studio must not set the device clock, because a manual clock set stops PTP sync.

**Why this priority**: Silent side effects on shared lab equipment. Raised in review (item 2) and made a deliberate choice rather than an SDK default.

**Independent Test**: Unit test asserts the channel is opened with `syncTime: false`; on hardware, confirm PTP stays active across a connect/disconnect cycle.

**Acceptance Scenarios**:

1. **Given** any connect, **When** the channel is opened, **Then** the device clock is not set from the PC.
2. **Given** frames arrive, **When** they are delivered, **Then** their timestamp is the **host receive time**, the same convention as the virtual adapter (the device clock is not assumed to be wall-clock time).

---

### Edge Cases

- **Device-side close with no UI surface**: the adapter reports it through `onError`, but at the time of this spec `ConnectBusCommand` does not yet subscribe to `onError` to show a toast (the contributor noted this as "for a later toast"). The user sees the status bar return to Disconnected and a log entry. See Out of scope.
- **Bit rate is not user-selectable**: the connect flow passes its fixed default (500 kbit/s) for the arbitration bit rate; only the CAN FD data bit rate is prompted. Other nominal rates need a change to the connect flow, not to the adapter.
- **Data bit rate prompt on every non-virtual adapter**: the CAN FD data bit rate prompt is shown for all non-virtual adapters, as before; for CANsub it is meaningful and applied.
- **Remote frames**: `send()` always sends `is_rtr: false`; RTR transmit is not supported.
- **Connect while another hardware adapter is active**: handled by the existing connect-flow guard, which now treats any non-virtual adapter as hardware (previously only SocketCAN).
- **Virtual simulation while CANsub is connected**: starting the virtual bus simulation is refused with the existing `HARDWARE_ACTIVE` error until the user disconnects.
- **Close fails during cancel or error cleanup**: the close failure is logged; the original connect error is still the one the user sees.
- **Optional native `ws` add-ons** (`bufferutil`, `utf-8-validate`) are not bundled; the WebSocket library falls back to its JavaScript implementation.
- **Platform**: no OS-specific code; works wherever the extension host can reach the device over USB-networking or Ethernet. No vendor driver is required.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: The connect flow MUST offer **cansub** as an adapter type, and `AdapterFactory` MUST create a CANsub adapter for it.
- **FR-002**: The channel name MUST be `<address>@<channel>` where `<channel>` is 1–4 and `<address>` is non-empty and contains none of `@`, whitespace, `/`, `?` or `#`. An invalid name MUST be rejected with a `ConnectionError` stating the expected format, before any network activity and without leaving the Connecting state set.
- **FR-003**: Connect MUST open the channel with the arbitration bit rate and, when provided, the CAN FD data bit rate, with transmit confirmation enabled so sent frames are echoed to the monitor (matching the virtual adapter's loopback behavior).
- **FR-004**: While connected, every received frame MUST be delivered to `onFrameReceived` listeners as a `CanFrame` with ID, data, DLC, extended flag, FD, BRS and ESI flags, and a host-clock timestamp (one timestamp per received batch).
- **FR-005**: `send()` MUST pass ID, extended, FD, BRS and data to the device (RTR false), MUST throw a `ConnectionError` when not connected, and MUST wrap device send errors in a `ConnectionError`.
- **FR-006**: Connect MUST NOT set the device clock (`syncTime: false`).
- **FR-007**: If `disconnect()` is called while the channel is opening, the adapter MUST close the channel once it opens, end Disconnected, and signal cancellation with the error message `CONNECT_CANCELLED` (which `ConnectBusCommand` already treats as a non-failure). A failure after the channel opened MUST also close it.
- **FR-008**: `disconnect()` MUST always end in the Disconnected state and notify state listeners, even if closing the channel throws (the close error is propagated).
- **FR-009**: Channel `error` events MUST be logged and forwarded to `onError` listeners. A close not initiated by the client MUST set the adapter Disconnected, be logged with the close code, and be forwarded to `onError` unless an error was already forwarded for it.
- **FR-010**: Error messages built from SDK errors MUST keep the SDK error code (for example `CHANNEL_BUSY`, `TLS`) when present, in the form `<message> (<code>)`.
- **FR-011**: Presentation guards that distinguish virtual from hardware adapters MUST treat CANsub as hardware: the connect flow's virtual↔hardware switch warning applies to any non-virtual adapter, the Signal Lab's current adapter type reports `cansub`, and `virtualBus.start` is refused while CANsub is Connected.
- **FR-012**: The vendor SDK MUST be bundled into `dist/extension.js` at build time so the packaged extension has no runtime dependency on `node_modules`.

### Key Entities

- **CANsub channel name**: The `<address>@<channel>` string entered by the user; identifies one of the device's four CAN channels.
- **CANsub adapter**: The `ICanBusAdapter` implementation for this device; owns one open channel at a time.
- **Open function**: The injected function that opens a channel (the SDK's `openChannel` in production, a fake in unit tests). It is the seam that makes the adapter testable without hardware.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: On a CANsub.2 with CAN1 wired to CAN2, a user completes connect → receive → transmit → disconnect → reconnect without installing a vendor driver (verified by the contributor for classic CAN and CAN FD with BRS).
- **SC-002**: After any connect attempt that ends in cancel or failure, the CANsub channel is available to another client immediately (no channel left busy until VS Code restarts).
- **SC-003**: Device-side close and channel errors are never silent: each produces a log entry and an `onError` notification.
- **SC-004**: The unit suite `CansubAdapter.test.ts` (10 tests) passes without hardware, and `npm run compile`, `npm run lint` and `npm run test:unit` pass.

## Assumptions

- **Vendor SDK**: `@csselectronics/node-client` (^0.2.0) supplies the device protocol (REST for bit timing, WebSocket for frames). It is an ES module loaded with dynamic `import()` from the CommonJS build and is a **devDependency** because webpack bundles it; the `ws` native add-ons are marked external and unused.
- The CANsub needs **no host driver**; USB devices are reached over the CANsub's own USB-network interface and Ethernet devices by IP or mDNS name.
- The extension's existing fixed default arbitration bit rate (500 kbit/s) is acceptable for the first release of this adapter.
- Frame timestamps use the host clock (as `VirtualCanAdapter`), not the device clock.

## Out of scope

- A user-selectable arbitration bit rate in the connect flow.
- Showing a toast for adapter `onError` (device-side close) in `ConnectBusCommand`; the adapter side is done, the UI subscription is a follow-up.
- Replacing `instanceof VirtualCanAdapter` checks in the presentation layer with an adapter capability; agreed in review as a follow-up.
- Device discovery or enumeration of CANsub units on the network.
- Remote frame (RTR) transmit; hardware filters; listen-only mode; device clock/PTP configuration.
- Other CSS Electronics devices and the SocketCAN / Kvaser / Vector families of [Specification 007](../007-multi-can-adapters/spec.md).

## Traceability

| Source | Role |
|--------|------|
| [PR #15](https://github.com/afri-bit/candb-studio/pull/15) | Implementation and review thread (contributor MatinF; merged 2026-12-02) |
| Commit `9023d4e` | Initial adapter: factory registration, connect flow, unit tests |
| Commit `5ca4cf2` | Review fixes: cancel-while-connecting, `syncTime: false`, error/close reporting, robustness, SDK as devDependency, CHANGELOG |
| Review item 1 → FR-007, SC-002 | Channel left open on cancel |
| Review item 2 → FR-006, User Story 4 | `syncTime` / PTP |
| Review item 3 → FR-009, SC-003 | Error and device-side close reporting |
| Review item 4 → unit tests below | Added test cases |
| Review item 5 → SC-001 | Hardware verification on CANsub.2 |
| `src/infrastructure/adapters/CansubAdapter.ts` | Adapter |
| `src/infrastructure/adapters/AdapterFactory.ts`, `src/core/enums/AdapterType.ts` | Registration (FR-001) |
| `src/presentation/commands/ConnectBusCommand.ts` | Prompt text, hardware guard (FR-001, FR-011) |
| `src/presentation/webview/WebviewMessageHandler.ts` | Adapter type reporting, `virtualBus.start` guard (FR-011) |
| `webpack.config.js`, `package.json` | SDK bundling (FR-012) |
| `test/unit/infrastructure/adapters/CansubAdapter.test.ts` | Registered in factory; open options; FD data bit rate; RX mapping and send; busy/invalid name; send while disconnected; FD flags on RX; disconnect during connect; device-side close; error forwarding |
| CHANGELOG `[Unreleased]` → Added | Release note |
