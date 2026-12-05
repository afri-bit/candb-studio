import { untrack } from 'svelte';

/**
 * Draft state for a free-text comment field that is saved through the extension host.
 *
 * Fixes two ways a typed comment used to be lost (issue #7): it was sent only on blur, and the
 * draft was overwritten by every host update. Here the text is sent shortly after typing stops,
 * on blur and on Ctrl/Cmd+Enter, and a host update never replaces text the user has not sent yet.
 *
 * @typeParam T - Identity of the item being edited (message id, signal name).
 */
export class CommentDraft<T extends string | number> {
  /** Text shown in the field; bind it to the textarea. */
  value = $state('');
  /** True while the field holds text that has not been sent to the host. */
  dirty = $state(false);

  private target: T | null = null;
  private timer: ReturnType<typeof setTimeout> | undefined;

  /**
   * @param send - Posts the comment for `target` to the host. Called at most once per edit burst.
   * @param debounceMs - Idle time after the last keystroke before the draft is sent.
   */
  constructor(
    private readonly send: (target: T, text: string) => void,
    private readonly debounceMs = 600,
  ) {}

  /**
   * Show the stored comment of the selected item. Keeps the draft when the user has unsent text
   * for the same item; sends it first when the selection moved to another item.
   *
   * @param target - Selected item, or `null` when nothing is selected.
   * @param stored - Comment currently held by the host for that item.
   */
  sync(target: T | null, stored: string): void {
    untrack(() => {
      if (this.dirty && target !== null && target === this.target) return;
      if (this.dirty && this.target !== null) this.flush();
      this.cancel();
      this.target = target;
      this.value = stored;
      this.dirty = false;
    });
  }

  /** Call from the textarea's `input` event. */
  input(target: T): void {
    this.target = target;
    this.dirty = true;
    this.cancel();
    this.timer = setTimeout(() => this.flush(), this.debounceMs);
  }

  /** Send the draft now (blur, Ctrl/Cmd+Enter, selection change). No-op when there is nothing unsent. */
  flush(): void {
    this.cancel();
    if (!this.dirty || this.target === null) return;
    this.dirty = false;
    this.send(this.target, this.value);
  }

  /** Throw the draft away and show `stored` again. */
  revert(stored: string): void {
    this.cancel();
    this.value = stored;
    this.dirty = false;
  }

  /** Ctrl/Cmd+Enter sends now; Esc reverts to `stored`. Plain Enter stays a newline. */
  keydown(event: KeyboardEvent, stored: string): void {
    if (event.key === 'Enter' && (event.ctrlKey || event.metaKey)) {
      event.preventDefault();
      this.flush();
    } else if (event.key === 'Escape') {
      event.preventDefault();
      this.revert(stored);
    }
  }

  private cancel(): void {
    if (this.timer !== undefined) {
      clearTimeout(this.timer);
      this.timer = undefined;
    }
  }
}
