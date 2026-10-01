/**
 * CAN message-id helpers for the UI layer.
 *
 * The canonical implementation lives in `src/core/models/bus/canId.ts` (aliased as
 * `@can-id`) so the domain model (`Message.idHex`) and the webview share one
 * formatter and cannot drift — e.g. both pad to `0x064` / `0x064x`.
 */
export {
  CAN_EXTENDED_ID_FLAG,
  isExtendedId,
  arbitrationId,
  toRawId,
  formatMessageId,
  formatFrameId,
} from '@can-id';
