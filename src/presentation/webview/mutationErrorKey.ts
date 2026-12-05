import { ValidationError } from '../../shared/errors';

/**
 * Name the field a rejected edit failed on, so the editor can show the reason beside it.
 *
 * @param err - The failure thrown while applying the edit.
 * @param changes - The edit payload sent by the webview.
 * @returns The field named by a {@link ValidationError}, otherwise the first changed field
 *   (payload order is not the failing field when several are sent together), or `undefined`
 *   when the payload was empty.
 */
export function mutationErrorKey(
    err: unknown,
    changes: Record<string, unknown>,
): string | undefined {
    if (err instanceof ValidationError && err.path) {
        return err.path;
    }
    return Object.keys(changes)[0];
}
