# CANsub Adapter Specification

## Purpose
CSS Electronics CANsub adapter (CAN and CAN FD over USB or Ethernet) behind the `ICanBusAdapter` contract; the first adapter for a real bus. Legacy source: docs/history/speckit/015-cansub-adapter (retrospective, as-built).

## Requirements

### Requirement: Selectable adapter
The connect flow SHALL offer `cansub` as an adapter type and `AdapterFactory` SHALL create a CANsub adapter for it.

#### Scenario: Pick cansub
- **WHEN** the user runs Connect to CAN bus and picks `cansub`
- **THEN** a channel name prompt is shown

### Requirement: Channel name validation
The channel name SHALL be `<address>@<channel>` with channel 1 to 4 and a non-empty address containing none of `@`, whitespace, `/`, `?`, `#`. Invalid names SHALL be rejected with a `ConnectionError` stating the expected format, before any network activity.

#### Scenario: Invalid channel
- **WHEN** the user enters `192.168.1.165@9`
- **THEN** connection is rejected before any network call and the format is explained

### Requirement: Bit rates and transmit confirmation
Connect SHALL open the channel with the arbitration bit rate and, when provided, the CAN FD data bit rate, with transmit confirmation enabled.

#### Scenario: FD connect
- **WHEN** the user supplies a data bit rate
- **THEN** the channel opens in CAN FD with that data rate

### Requirement: Frame reception
Received frames SHALL reach `onFrameReceived` listeners as `CanFrame` with ID, data, DLC, extended, FD, BRS and ESI flags and a host-clock timestamp.

#### Scenario: Receive an FD frame
- **WHEN** an FD frame with BRS arrives
- **THEN** listeners receive it with `fd` and `brs` set

### Requirement: Transmit
`send()` SHALL pass ID, extended, FD, BRS and data to the device with RTR false, SHALL throw a `ConnectionError` when not connected and SHALL wrap device send errors in a `ConnectionError`.

#### Scenario: Send while disconnected
- **WHEN** `send()` is called while disconnected
- **THEN** a `ConnectionError` is thrown

### Requirement: Device clock untouched
Connect SHALL NOT set the device clock (`syncTime: false`).

#### Scenario: PTP stays active
- **WHEN** the adapter connects
- **THEN** the device clock configuration is unchanged

### Requirement: Cancellation and cleanup
If `disconnect()` is called while the channel is opening, the adapter SHALL close it once open, end Disconnected and signal `CONNECT_CANCELLED`. `disconnect()` SHALL always end Disconnected and notify listeners, even if closing throws.

#### Scenario: Cancel while connecting
- **WHEN** the user disconnects during Connecting
- **THEN** the channel is not left open

### Requirement: Error reporting
Channel errors and device-initiated close SHALL be logged and forwarded to `onError`. SDK error codes SHALL be kept in messages as `<message> (<code>)`.

#### Scenario: Busy channel
- **WHEN** the SDK reports `CHANNEL_BUSY`
- **THEN** the message ends with `(CHANNEL_BUSY)`

### Requirement: Hardware classification
CANsub SHALL count as hardware: the virtual/hardware switch warning applies and `virtualBus.start` is refused while it is connected.

#### Scenario: Start virtual bus
- **WHEN** CANsub is connected and the user starts the virtual bus
- **THEN** `HARDWARE_ACTIVE` is returned

### Requirement: Bundled SDK
The vendor SDK SHALL be bundled into `dist/extension.js` at build time, with no runtime dependency on `node_modules`.

#### Scenario: Packaged extension
- **WHEN** the `.vsix` is installed
- **THEN** the adapter works without installing packages
