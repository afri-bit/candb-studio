# Change Log

All notable changes to the **candb-studio** extension are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [0.5.0] - tbd

### Changed

- [#5](https://github.com/afri-bit/candb-studio/issues/5) **Comment on the Definition tab** — messages and signals now show their comment as a multi-row field directly under the name, so you can describe a new message or signal while you define it. The separate Comment tab is gone. Line breaks in comments are kept exactly. A signal's comment is shared by every message that uses the signal, and the field says so.

### Fixed

- [#7](https://github.com/afri-bit/candb-studio/issues/7) **Comments are no longer lost while typing** — message and signal comments are saved a moment after you stop typing, when you leave the field, or with Ctrl+Enter (Esc discards the unsaved text). An update from the editor no longer overwrites text you are still typing, and a comment is saved to the message or signal it was typed for even if you select another one first. "Add message" now selects the new message and places the cursor in its Name field.
- [#4](https://github.com/afri-bit/candb-studio/issues/4) **Message ID editing** — changing a message ID in the Definition tab no longer clears the editor after the first digit. The field applies the new ID when you press Enter or leave it (Esc cancels), and the same message stays selected. An empty, non-numeric, out-of-range or duplicate ID is not applied, nothing else on the message changes, and the reason is shown next to the field.

## [0.4.0] - 2026-12-04

### Added

- [#15](https://github.com/afri-bit/candb-studio/pull/15) **CANsub adapter** (CSS Electronics, CAN and CAN FD via USB / Ethernet) — the first adapter that connects to a real CAN bus. Contributed by [@MatinF](https://github.com/MatinF). Spec: [015](openspec/specs/cansub-adapter/spec.md).
  - Pick `cansub` in **Connect to CAN Bus** and enter the channel as `<address>@<channel>` (channel 1–4), e.g. `192.168.1.165@1` or `97622d1f-eth.local@1`. No vendor driver is needed.
  - Monitor, transmit and charts work as with the virtual bus; CAN FD (with BRS) is supported when a data bit rate is entered. Sent frames are echoed by the device.
  - Connecting never sets the device clock, so PTP time synchronization stays active; received frames are timestamped with the host clock.
  - Cancelling while connecting, or a failure after the channel opened, closes the channel so it is not left busy for other clients.
  - Channel errors and a device- or network-side close are logged and reported; error messages keep the SDK error code (e.g. `CHANNEL_BUSY`).

### Changed

- The connect flow and Signal Lab now treat every non-virtual adapter as hardware: the hardware ↔ virtual switch warning and the "disconnect hardware before virtual simulation" guard apply to CANsub as well as SocketCAN.

## [0.3.0] - 2026-09-08

### Fixed

- [#6](https://github.com/afri-bit/candb-studio/issues/6), [#8](https://github.com/afri-bit/candb-studio/issues/8) Motorola mode bit layout error in signal layout grid view.
- [#11](https://github.com/afri-bit/candb-studio/issues/11) Updated the bit order in the signal layout grid view to use the same MSB Left to LSB Right order as was specified in the grid header.

### Added

- [#9](https://github.com/afri-bit/candb-studio/issues/9) Database editor displays the value table entries for signals with a VAL_ definition.

## [0.2.0] - 2026-04-11

### Added

- [#3](https://github.com/afri-bit/candb-studio/issues/3) **Collapsible Overall View sidebar** — the "Overall View" tree panel in the DBC editor can now be collapsed to a short vertical tab on the left edge. Clicking the tab expands it back to its previous width; the `‹` button in the tab bar collapses it again. Collapsed state is persisted per-session in `localStorage`.
  - **`candb-studio.explorer.showOverallView` setting** — VS Code workspace/user setting (default: `false`) that controls the initial sidebar visibility for users who have not yet toggled it manually. Set to `true` to open the sidebar by default.

- **CM_ comment parsing** — `CM_` entries for the network, nodes (`BU_`), messages (`BO_`), and signals (`SG_`) are now parsed from DBC files and stored on their respective domain objects. Multi-line comments (comment text spanning multiple lines before the closing `";`) are fully supported.
- **CM_ comment serialization** — comments are written back to DBC text by the serializer, enabling lossless save/re-open round-trips for all comment types.
- **BA_ attribute value parsing** — `BA_` lines are parsed for all four scopes: network, node (`BU_`), message (`BO_`), and signal (`SG_`). Both numeric (integer / float) and quoted string values are handled.
- **BA_ attribute value serialization** — parsed attribute values are written back to DBC text, completing the round-trip for `BA_DEF_` / `BA_DEF_DEF_` / `BA_` blocks.
- **Motorola (big-endian) signal codec** — full implementation of Motorola bit extraction and packing in `SignalDecoder` and `SignalEncoder`, replacing the previous no-op stubs. Both encoder and decoder now use the Vector CANdb++ convention (MSB at `startBit`, navigate right within a byte and jump to the next byte's MSB at each byte boundary).
- **Webview transmit codec alignment** — `transmitCodec.ts` Motorola encode/decode updated to match the same Vector CANdb++ convention used by the extension host, eliminating the mismatch that caused the Signal Lab transmit panel to write signal bits to different byte positions than the monitor decoder read them from.
- **CAN FD support** — first-class CAN FD across the full stack:
  - `Message.isFd` and `CanFrame.isFd / isBrs / isEsi` added as domain fields (backwards-compatible, all default to `false`).
  - Parser derives `isFd` from `VFrameFormat` BA_ attributes (Vector CANdb++ standard); serializer synthesizes `BA_DEF_` and `BA_` lines from `Message.isFd` and filters them from the normal attribute loop to prevent double-emit. Full round-trip supported.
  - DLC validation updated: classic CAN enforces 0–8, CAN FD accepts ISO 11898-1 canonical sizes (0–8, 12, 16, 20, 24, 32, 48, 64) with a warning for non-canonical values and an error above 64.
  - `CanDatabaseService.updateMessage` lifts the hard-coded `Math.min(8, …)` DLC cap for FD messages.
  - Signal codec (encoder and decoder) switches to a BigInt accumulation path for signals wider than 32 bits, enabling correct decoding of wide signals in 64-byte FD payloads.
  - `VirtualCanAdapter` propagates `isFd`, `isBrs`, `isEsi` on loopback frames; `VirtualBusSimulationService` marks injected frames as FD when the message definition is FD.
  - `validateCanFdRawFrame` added to validate raw FD frame submissions (ID range, canonical payload size, DLC/payload length agreement).
  - `CanChannel.dataBitrate` field added; connect flow prompts for CAN FD data bitrate when using SocketCAN.
  - `fdDlcNibbleToBytes` / `fdBytesToDlcNibble` utility functions added to `constants.ts` for future hardware adapter use.
  - `linkSignalToMessage` now rejects signal placements that exceed the message payload (`startBit + bitLength > dlc × 8`).
  - WebviewMessageHandler propagates `isFd` when building `CanFrame` for both single-shot and periodic transmit.
  - Database editor shows a **Frame** column (`CAN` / `FD`) in the message list; message property grid exposes an `isFd` toggle and switches the DLC field to a canonical-size `<select>` when FD is enabled.
  - Signal Lab monitor shows **FD** badge in the DLC column of the raw frame table and in the decoded message view; transmit panel message list shows **FD** badge; raw transmit panel exposes a CAN FD checkbox with BRS toggle and canonical DLC selector.
  - `SocketCanAdapter` comment block documents `CAN_RAW_FD_FRAMES` socket option, `canfd_frame` struct layout, and BRS/ESI flag mapping for when the backend is implemented.

### Fixed

- [#2](https://github.com/afri-bit/candb-studio/issues/2) **DBC round-trip data loss for externally-created files** — opening a DBC file produced by a third-party tool (e.g. Kvaser DB Editor, Vector CANdb++) and saving after any edit no longer silently drops content the extension does not fully support. Four distinct gaps were closed:
  - **Unknown top-level sections** (`EV_`, `SIG_GROUP_`, `SG_MUL_VAL_`, `BO_TX_BU_`, `BU_SG_REL_`, `ENVVAR_DATA_`, `SIG_VALTYPE_`, and any future vendor-specific keyword) are now collected verbatim during parsing and re-emitted unchanged at the end of the file, preserving all content the extension does not model.
  - **`NS_` namespace block** — the full list of capability symbols (e.g. `NS_DESC_`, `CAT_DEF_`, `SG_MUL_VAL_`, …) is now captured and re-emitted as-is instead of being replaced by a hardcoded empty `NS_ :` stub.
  - **Network-level `BA_DEF_` without scope prefix** (e.g. `BA_DEF_ "BusType" STRING ;`) — the parser previously required a `BU_|BO_|SG_|EV_` scope keyword, causing network-scope attribute definitions to be silently dropped. The scope prefix is now optional and maps to `ObjectType.Network`; the serializer emits these without a scope prefix, matching the original format.
  - **`VFrameFormat` enum index preservation** — when a file uses a vendor-specific `VFrameFormat` enum with more than four values (e.g. Kvaser's 16-value variant where `StandardCAN_FD` is at index 14), the serializer previously overwrote the stored index with a hardcoded `2`, corrupting the FD frame-type designation. The original stored index is now preserved; the computed fallback (`2`/`3`) is used only for messages newly added through the extension.

- **Parser guard against unterminated CM_ entries** — added a structural keyword boundary check in `parseCmLines` so that a `CM_` comment missing its closing `";` terminator no longer consumes subsequent `BO_`, `BA_`, `VAL_`, and other section lines. Previously, a single malformed comment could silently swallow all messages and signals that followed it in the file, resulting in an empty database editor.
- **Signal physical value stuck at offset** — transmitting a Motorola signal from the Signal Lab panel and then reading it back on the monitor always showed the signal's offset value (e.g. −40 °C for `IndoorTemperature`) because the webview encoded bits into different byte positions than the extension host decoded from. Fixed by aligning both sides to the same Motorola bit-layout convention.

## [0.1.1] - 2026-04-10

### Fixed

- **Database editor detail tabs** — switching the selected message, signal, node, or attribute in the list no longer resets the right-hand pane to the Definition tab; the active tab stays selected while you browse items in the same editor.

## [0.1.0] - 2026-04-05

### Added

- **DBC language support** — `.dbc` file association, TextMate grammar, and basic editor integration.
- **CAN Database Editor** — custom editor (structured UI) for opening and editing databases alongside plain-text `.dbc` editing.
- **CAN Database explorer** — activity bar view to browse nodes, messages, signals, and related structure for the active database.
- **DBC model** — parse and serialize DBC text through an internal model (nodes, frames, global signal pool, value tables, attributes).
- **CAN Signal Lab** — webview panel for live monitoring and transmit workflows when a bus connection is available.
- **Bus commands** — connect / disconnect, start / stop monitor, and transmit message (behavior depends on adapter and environment).
- **Adapter selection** — connect flow with **virtual** in-process loopback for development without hardware, and **SocketCAN** as the hardware-oriented path (still evolving).
