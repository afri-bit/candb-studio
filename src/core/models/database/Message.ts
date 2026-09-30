import type { CanDatabase } from './CanDatabase';
import type { MessageSignalRef } from './MessageSignalRef';
import { Signal } from './Signal';
import { mergeEffectiveValueDescriptions } from './valueDescriptionMerge';
import { formatMessageId } from '../bus/canId';

/**
 * A CAN message definition.
 *
 * Each message has a unique arbitration ID, a data length code (DLC),
 * an optional transmitting node, and zero or more **references** to signals
 * in the database {@link CanDatabase.signalPool} (placement per frame only).
 */
export class Message {
    /**
     * Raw CAN arbitration id. Extended (29-bit) frames carry the 0x80000000 marker
     * bit in this value; standard (11-bit) frames do not. Use {@link arbitrationId}
     * for the marker-free identifier and {@link isExtended} to test the format.
     */
    public id: number;
    public name: string;
    public dlc: number;
    public transmittingNode: string;
    /** References to global pool signals with per-frame layout. */
    public signalRefs: MessageSignalRef[];
    public comment?: string;
    /** True if this message is a CAN FD frame (DLC up to 64 bytes). */
    public isFd: boolean;

    constructor(params: {
        id: number;
        name: string;
        dlc: number;
        transmittingNode?: string;
        signalRefs?: MessageSignalRef[];
        comment?: string;
        isFd?: boolean;
    }) {
        this.id = params.id;
        this.name = params.name;
        this.dlc = params.dlc;
        this.transmittingNode = params.transmittingNode ?? '';
        this.signalRefs = params.signalRefs ?? [];
        this.comment = params.comment;
        this.isFd = params.isFd ?? false;
    }

    findSignalRefByName(name: string): MessageSignalRef | undefined {
        return this.signalRefs.find((r) => r.signalName === name);
    }

    addSignalRef(ref: MessageSignalRef): void {
        if (this.findSignalRefByName(ref.signalName)) {
            throw new Error(
                `Signal "${ref.signalName}" is already linked to message "${this.name}"`,
            );
        }
        this.signalRefs.push(ref);
    }

    removeSignalRef(name: string): boolean {
        const index = this.signalRefs.findIndex((r) => r.signalName === name);
        if (index === -1) {
            return false;
        }
        this.signalRefs.splice(index, 1);
        return true;
    }

    /**
     * Merge pool definitions with this message's placements (for DBC encoding, decoding, UI).
     */
    getResolvedSignals(pool: Signal[], db: CanDatabase): Signal[] {
        return this.signalRefs.map((ref) => {
            const def = pool.find((s) => s.name === ref.signalName);
            if (!def) {
                throw new Error(
                    `Signal "${ref.signalName}" not in signal pool for message "${this.name}"`,
                );
            }
            const merged = mergeEffectiveValueDescriptions(this.id, def, db);
            return new Signal({
                name: def.name,
                startBit: ref.startBit,
                bitLength: ref.bitLength,
                byteOrder: ref.byteOrder,
                valueType: def.valueType,
                factor: def.factor,
                offset: def.offset,
                minimum: def.minimum,
                maximum: def.maximum,
                unit: def.unit,
                receivingNodes: [...def.receivingNodes],
                valueDescriptions: merged,
                valueTableName: def.valueTableName,
                multiplexIndicator: ref.multiplexIndicator,
                multiplexValue: ref.multiplexValue,
                comment: def.comment,
            });
        });
    }

    /** Resolved signal (pool + this message's placement), or undefined if not linked. */
    findSignalByName(name: string, pool: Signal[], db: CanDatabase): Signal | undefined {
        const ref = this.findSignalRefByName(name);
        if (!ref) {
            return undefined;
        }
        const def = pool.find((s) => s.name === name);
        if (!def) {
            return undefined;
        }
        const merged = mergeEffectiveValueDescriptions(this.id, def, db);
        return new Signal({
            name: def.name,
            startBit: ref.startBit,
            bitLength: ref.bitLength,
            byteOrder: ref.byteOrder,
            valueType: def.valueType,
            factor: def.factor,
            offset: def.offset,
            minimum: def.minimum,
            maximum: def.maximum,
            unit: def.unit,
            receivingNodes: [...def.receivingNodes],
            valueDescriptions: merged,
            valueTableName: def.valueTableName,
            multiplexIndicator: ref.multiplexIndicator,
            multiplexValue: ref.multiplexValue,
            comment: def.comment,
        });
    }

    /** Total bits available in this message's data field (DLC × 8). */
    get totalBits(): number {
        return this.dlc * 8;
    }

    /** Whether this message uses signal multiplexing (resolved from pool). */
    isMultiplexed(pool: Signal[], db: CanDatabase): boolean {
        return this.getResolvedSignals(pool, db).some((s) => s.isMultiplexor);
    }

    /** True if this message uses a 29-bit extended CAN identifier (0x80000000 marker set). */
    get isExtended(): boolean {
        return (this.id & 0x80000000) !== 0;
    }

    /** Marker-free CAN arbitration id (the 0x80000000 extended bit removed). */
    get arbitrationId(): number {
        return this.id & 0x7fffffff;
    }

    /**
     * Display form of the id: marker-free hex (zero-padded to 3 digits) with an `x`
     * suffix for extended frames (e.g. standard `0x064`, extended `0x064x`).
     */
    get idHex(): string {
        return formatMessageId(this.id);
    }
}
