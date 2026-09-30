import { describe, expect, it } from 'vitest';
import {
  CAN_EXTENDED_ID_FLAG,
  arbitrationId,
  formatFrameId,
  formatMessageId,
  isExtendedId,
  toRawId,
} from './formatMessageId';

describe('formatMessageId helpers', () => {
  describe('isExtendedId', () => {
    it('reports no marker bit for standard ids', () => {
      expect(isExtendedId(0)).toBe(false);
      expect(isExtendedId(0x64)).toBe(false);
      expect(isExtendedId(0x1fffffff)).toBe(false);
    });

    it('detects the 0x80000000 marker bit as extended', () => {
      expect(isExtendedId((0x64 | CAN_EXTENDED_ID_FLAG) >>> 0)).toBe(true);
      expect(isExtendedId((0x1fffffff | CAN_EXTENDED_ID_FLAG) >>> 0)).toBe(true);
    });
  });

  describe('arbitrationId', () => {
    it('strips the extended marker bit', () => {
      expect(arbitrationId(0)).toBe(0);
      expect(arbitrationId(0x64)).toBe(0x64);
      expect(arbitrationId((0x64 | CAN_EXTENDED_ID_FLAG) >>> 0)).toBe(0x64);
      expect(arbitrationId((0x1fffffff | CAN_EXTENDED_ID_FLAG) >>> 0)).toBe(0x1fffffff);
    });
  });

  describe('toRawId', () => {
    it('keeps the arbitration id unchanged for standard frames', () => {
      expect(toRawId(0, false)).toBe(0);
      expect(toRawId(0x64, false)).toBe(0x64);
      expect(toRawId(0x1fffffff, false)).toBe(0x1fffffff);
    });

    it('sets the marker bit and stays unsigned for extended frames', () => {
      const raw = toRawId(0x64, true);
      expect(raw).toBe(0x80000064);
      // Without the `>>> 0`, 0x80000000 | 0x64 is negative; assert it stays unsigned.
      expect(raw).toBeGreaterThan(0);
      expect(toRawId(0x1fffffff, true)).toBe(0x9fffffff);
    });

    it('round-trips with arbitrationId / isExtendedId', () => {
      for (const arb of [0, 0x64, 0x1fffffff]) {
        for (const ext of [false, true]) {
          const raw = toRawId(arb, ext);
          expect(arbitrationId(raw)).toBe(arb);
          expect(isExtendedId(raw)).toBe(ext);
        }
      }
    });
  });

  describe('formatMessageId', () => {
    it('zero-pads short ids to three hex digits', () => {
      expect(formatMessageId(0)).toBe('0x000');
      expect(formatMessageId(0x64)).toBe('0x064');
    });

    it('appends an x suffix for extended frames', () => {
      expect(formatMessageId(toRawId(0x64, true))).toBe('0x064x');
    });

    it('does not truncate 29-bit ids past the three-digit pad', () => {
      expect(formatMessageId(0x1fffffff)).toBe('0x1FFFFFFF');
      expect(formatMessageId(toRawId(0x1fffffff, true))).toBe('0x1FFFFFFFx');
    });

    it('distinguishes standard and extended ids with the same arbitration id', () => {
      const std = formatMessageId(0x64);
      const ext = formatMessageId(toRawId(0x64, true));
      expect(std).toBe('0x064');
      expect(ext).toBe('0x064x');
      expect(std).not.toBe(ext);
    });
  });

  describe('formatFrameId', () => {
    it('uses the separate extended flag rather than the marker bit', () => {
      expect(formatFrameId(0x123, false)).toBe('0x123');
      expect(formatFrameId(0x123, true)).toBe('0x123x');
    });

    it('defensively strips a stray marker bit from the id', () => {
      expect(formatFrameId((0x64 | CAN_EXTENDED_ID_FLAG) >>> 0, true)).toBe('0x064x');
    });
  });
});
