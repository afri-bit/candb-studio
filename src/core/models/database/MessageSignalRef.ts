import { ByteOrder } from '../../enums/ByteOrder';
import { MultiplexIndicator } from '../../enums/MultiplexIndicator';

/**
 * Per-message placement of a signal that is defined in the global {@link CanDatabase.signalPool}.
 * Definition (factor, unit, …) lives in the pool; this is only frame layout.
 *
 * Multiplexing is per frame (DBC `SG_` M / mN tokens), so the role lives here on the
 * reference rather than on the shared pool signal. Absent `multiplexIndicator` means
 * {@link MultiplexIndicator.None}.
 */
export interface MessageSignalRef {
    signalName: string;
    startBit: number;
    bitLength: number;
    byteOrder: ByteOrder;
    multiplexIndicator?: MultiplexIndicator;
    multiplexValue?: number;
}
