import { writable } from 'svelte/store';

/** Backing `TextDocument.uri.toString()` for the active custom editor (set from `database.update`). */
export const documentUri = writable<string>('');

/**
 * Last edit the extension host rejected (for example a duplicate message id), so the editor can
 * show the reason next to the field. `messageId` is the id the webview used to address the message.
 */
export interface MutationError {
  messageId: number;
  key?: string;
  message: string;
}

export const mutationError = writable<MutationError | null>(null);
