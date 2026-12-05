# Signal Layout and VAL_ Display Specification

## Purpose
Correct, byte-order-aware bit layout grid in the message editor and effective value-description (`VAL_`) display for signals. Matches Vector CANdb++ conventions. Legacy source: docs/history/speckit/014-signal-layout-and-val-display.

## Requirements

### Requirement: Byte-order-aware occupancy
The Layout view SHALL paint each signal on the physical bits it occupies. Motorola occupancy SHALL follow the CANdb++ sawtooth (MSB at `startBit`, decrement within a byte, then jump to the next byte's MSB). Intel occupancy SHALL be a consecutive span from `startBit`.

#### Scenario: Motorola signal
- **WHEN** a Motorola signal has `startBit` 7 and length 12
- **THEN** it occupies bits 7..0 of byte 0 and bits 7..4 of byte 1

#### Scenario: Mixed message
- **WHEN** a message mixes Intel and Motorola signals
- **THEN** each signal is painted by its own byte-order rule

### Requirement: Bit order on the grid
Within each byte the grid SHALL show MSB on the left and LSB on the right, matching its header.

#### Scenario: Read a byte row
- **WHEN** the layout grid is visible
- **THEN** columns run bit 7 to bit 0 left to right

### Requirement: Start-bit semantics
LSB/MSB callouts SHALL use DBC semantics: Motorola `startBit` is the MSB; Intel `startBit` is the LSB.

#### Scenario: Callouts
- **WHEN** an Intel and a Motorola signal of equal length are shown
- **THEN** the callouts mark the LSB for Intel and the MSB for Motorola at `startBit`

### Requirement: Effective value descriptions
The signal Value descriptions view SHALL show effective labels after open and after save: named value table, pool-level descriptions, then per-message `VAL_` overrides, merged.

#### Scenario: Load a DBC with VAL_
- **WHEN** a DBC whose signal has `VAL_` lines is opened
- **THEN** the raw to label pairs are listed, not an empty editor

### Requirement: Consistent layout analysis
Overlap, unused-bit and out-of-payload warnings SHALL use the same occupancy rule as painting.

#### Scenario: Overlap warning
- **WHEN** two signals occupy the same physical bit
- **THEN** an overlap warning is shown for exactly those signals
