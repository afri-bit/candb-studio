/**
 * Validity rule for the numeric id of a DBC message (`BO_ <id>`).
 *
 * The DBC format stores one number per message. Extended (29-bit) frames are marked by
 * setting bit 31 (`0x80000000`) in that number, so the raw id is also the message's
 * identity: standard `0x64` and extended `0x64` (`0x80000064`) are different messages.
 */

/** Bit 31 in a DBC `BO_` id marks an extended (29-bit) frame. */
export const DBC_EXTENDED_ID_FLAG = 0x80000000;

/** Highest 11-bit (standard) CAN identifier. */
export const MAX_STANDARD_CAN_ID = 0x7ff;

/** Highest 29-bit (extended) CAN identifier, without the DBC marker. */
export const MAX_EXTENDED_CAN_ID_VALUE = 0x1fffffff;

/** Highest value a DBC `BO_` id may take: a 29-bit identifier with the extended marker. */
export const MAX_DBC_MESSAGE_ID = DBC_EXTENDED_ID_FLAG + MAX_EXTENDED_CAN_ID_VALUE;

function hex(n: number): string {
    return `0x${n.toString(16).toUpperCase()}`;
}

/**
 * Check a candidate message id.
 *
 * Accepted: integers in `0..0x1FFFFFFF` (ids above `0x7FF` are treated as extended, as the
 * rest of the codebase does) and in `0x80000000..0x9FFFFFFF` (marked extended).
 *
 * @param id - Candidate value; any type, because it comes from an untrusted webview payload.
 * @returns `null` when valid, otherwise a user-facing reason that starts with "ID not applied".
 * @remarks Pure: no side effects. Does not check for duplicates; that needs the database.
 */
export function validateMessageId(id: unknown): string | null {
    if (typeof id !== 'number' || !Number.isFinite(id) || !Number.isInteger(id)) {
        return `ID not applied: ${String(id)} is not a whole number.`;
    }
    if (id < 0) {
        return `ID not applied: ${id} is negative.`;
    }
    const inStandardOrUnflagged = id <= MAX_EXTENDED_CAN_ID_VALUE;
    const inMarkedExtended = id >= DBC_EXTENDED_ID_FLAG && id <= MAX_DBC_MESSAGE_ID;
    if (!inStandardOrUnflagged && !inMarkedExtended) {
        return (
            `ID not applied: ${hex(id)} is outside the valid range ` +
            `(0..${hex(MAX_EXTENDED_CAN_ID_VALUE)}, or an extended id with the ` +
            `${hex(DBC_EXTENDED_ID_FLAG)} marker up to ${hex(MAX_DBC_MESSAGE_ID)}).`
        );
    }
    return null;
}
