import * as assert from 'assert';
import { mutationErrorKey } from '../../../src/presentation/webview/mutationErrorKey';
import { ValidationError } from '../../../src/shared/errors';

// spec: database-editor/Rejected identifier edits are explained
suite('mutationErrorKey', () => {
    test('uses the field named by a ValidationError, not the first key of the payload', () => {
        const err = new ValidationError('ID not applied: duplicate', 'id');
        assert.strictEqual(mutationErrorKey(err, { name: 'RENAMED', id: 0x200 }), 'id');
    });

    test('falls back to the first changed field for other errors', () => {
        assert.strictEqual(mutationErrorKey(new Error('boom'), { comment: 'x' }), 'comment');
    });

    test('falls back to the first changed field when a ValidationError has no path', () => {
        assert.strictEqual(mutationErrorKey(new ValidationError('bad'), { dlc: 99 }), 'dlc');
    });

    test('is undefined for an empty payload and a non-validation error', () => {
        assert.strictEqual(mutationErrorKey(new Error('boom'), {}), undefined);
    });
});
