import * as assert from 'assert';
import {
    DBC_EXTENDED_ID_FLAG,
    MAX_DBC_MESSAGE_ID,
    validateMessageId,
} from '../../../../src/core/models/database/messageIdRule';

// spec: database-editor/Rejected identifier edits are explained
suite('validateMessageId', () => {
    test('accepts the boundaries of the standard range', () => {
        assert.strictEqual(validateMessageId(0), null);
        assert.strictEqual(validateMessageId(0x7ff), null);
    });

    test('accepts ids above 0x7FF up to the 29-bit maximum (unflagged extended)', () => {
        assert.strictEqual(validateMessageId(0x800), null);
        assert.strictEqual(validateMessageId(0x1fffffff), null);
    });

    test('accepts DBC extended ids carrying the 0x80000000 marker, up to the 29-bit maximum', () => {
        assert.strictEqual(validateMessageId(DBC_EXTENDED_ID_FLAG), null);
        assert.strictEqual(validateMessageId(DBC_EXTENDED_ID_FLAG + 0x64), null);
        assert.strictEqual(validateMessageId(MAX_DBC_MESSAGE_ID), null);
    });

    test('rejects negative ids', () => {
        const err = validateMessageId(-1);
        assert.ok(err && err.startsWith('ID not applied'), String(err));
    });

    test('rejects the gap between 29-bit ids and the extended marker', () => {
        assert.ok(validateMessageId(0x20000000));
        assert.ok(validateMessageId(DBC_EXTENDED_ID_FLAG - 1));
    });

    test('rejects ids above the marked 29-bit maximum', () => {
        assert.ok(validateMessageId(MAX_DBC_MESSAGE_ID + 1));
    });

    test('rejects non-integers, NaN, Infinity and non-numbers', () => {
        assert.ok(validateMessageId(1.5));
        assert.ok(validateMessageId(Number.NaN));
        assert.ok(validateMessageId(Number.POSITIVE_INFINITY));
        assert.ok(validateMessageId('291'));
        assert.ok(validateMessageId(undefined));
        assert.ok(validateMessageId(null));
    });

    test('error text names the offending value in hex', () => {
        const err = validateMessageId(0x20000000);
        assert.ok(err && err.includes('0x20000000'), String(err));
    });
});
