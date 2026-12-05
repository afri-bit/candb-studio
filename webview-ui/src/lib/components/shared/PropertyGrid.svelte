<script lang="ts">
  /**
   * Key-value property editor displayed as a two-column grid.
   * Used by detail panels (e.g. signal properties, message metadata).
   */

  interface Property {
    key: string;
    label: string;
    value: string | number | boolean;
    /**
     * `integer`: text input (`inputmode=numeric`) that commits on Enter/blur, not per keystroke,
     * reverts on Esc, and hands the raw text to `onChange` so the caller can validate it.
     */
    type?: 'text' | 'number' | 'integer' | 'boolean' | 'select' | 'textarea';
    options?: string[];
    readonly?: boolean;
    /** Inline error shown under the field (`role="alert"`); marks the input `aria-invalid`. */
    error?: string;
    /**
     * `textarea` only: the caller owns the draft (it passes the current text as `value`) and
     * handles saving, so edits go through these callbacks instead of `onChange`.
     */
    rows?: number;
    placeholder?: string;
    /** Short usage note shown under a `textarea` and linked with `aria-describedby`. */
    hint?: string;
    onInput?: (value: string) => void;
    onBlur?: () => void;
    onKeydown?: (event: KeyboardEvent) => void;
  }

  interface Props {
    properties: Property[];
    onChange?: (key: string, value: string | number | boolean) => void;
    /** Called when the user presses Esc in an `integer` field (the field is reset to its stored value). */
    onRevert?: (key: string) => void;
  }

  let { properties, onChange, onRevert }: Props = $props();

  // Enter commits too: Chromium fires `change` on Enter for a text input, so only Esc needs handling here.
  function handleIntegerKeydown(key: string, event: KeyboardEvent) {
    if (event.key !== 'Escape') return;
    const prop = properties.find((p) => p.key === key);
    if (!prop) return;
    (event.currentTarget as HTMLInputElement).value = String(prop.value);
    onRevert?.(key);
  }

  function handleInput(key: string, event: Event) {
    const target = event.target as HTMLInputElement | HTMLSelectElement;
    const prop = properties.find((p) => p.key === key);
    if (!prop) return;

    let value: string | number | boolean;
    if (prop.type === 'number') {
      value = Number(target.value);
    } else if (prop.type === 'integer') {
      value = target.value;
    } else if (prop.type === 'boolean') {
      value = (target as HTMLInputElement).checked;
    } else {
      value = target.value;
    }
    onChange?.(key, value);
  }
</script>

<div class="property-grid">
  {#each properties as prop}
    <label
      class="prop-label"
      class:prop-label-top={prop.type === 'textarea'}
      for={`prop-${prop.key}`}>{prop.label}</label
    >
    <div class="prop-value">
      {#if prop.type === 'boolean'}
        <input
          id={`prop-${prop.key}`}
          type="checkbox"
          checked={Boolean(prop.value)}
          disabled={prop.readonly}
          onchange={(e) => handleInput(prop.key, e)}
        />
      {:else if prop.type === 'select' && prop.options}
        <select
          id={`prop-${prop.key}`}
          value={String(prop.value)}
          disabled={prop.readonly}
          onchange={(e) => handleInput(prop.key, e)}
        >
          {#each prop.options as opt}
            <option value={opt}>{opt}</option>
          {/each}
        </select>
      {:else if prop.type === 'textarea'}
        <textarea
          id={`prop-${prop.key}`}
          rows={prop.rows ?? 3}
          value={String(prop.value)}
          placeholder={prop.placeholder}
          disabled={prop.readonly}
          aria-invalid={prop.error ? 'true' : undefined}
          aria-describedby={[
            prop.hint ? `prop-${prop.key}-hint` : '',
            prop.error ? `prop-${prop.key}-error` : '',
          ]
            .filter(Boolean)
            .join(' ') || undefined}
          oninput={(e) => prop.onInput?.((e.currentTarget as HTMLTextAreaElement).value)}
          onblur={() => prop.onBlur?.()}
          onkeydown={(e) => prop.onKeydown?.(e)}
        ></textarea>
        {#if prop.hint}
          <div class="prop-hint" id={`prop-${prop.key}-hint`}>{prop.hint}</div>
        {/if}
        {#if prop.error}
          <div class="prop-error" id={`prop-${prop.key}-error`} role="alert">{prop.error}</div>
        {/if}
      {:else if prop.type === 'integer'}
        <input
          id={`prop-${prop.key}`}
          type="text"
          inputmode="numeric"
          autocomplete="off"
          spellcheck="false"
          value={prop.value}
          disabled={prop.readonly}
          aria-invalid={prop.error ? 'true' : undefined}
          aria-describedby={prop.error ? `prop-${prop.key}-error` : undefined}
          onchange={(e) => handleInput(prop.key, e)}
          onkeydown={(e) => handleIntegerKeydown(prop.key, e)}
        />
        {#if prop.error}
          <div class="prop-error" id={`prop-${prop.key}-error`} role="alert">
            {prop.error}
          </div>
        {/if}
      {:else if prop.type === 'number'}
        <input
          id={`prop-${prop.key}`}
          type="number"
          value={prop.value}
          disabled={prop.readonly}
          oninput={(e) => handleInput(prop.key, e)}
        />
      {:else}
        <input
          id={`prop-${prop.key}`}
          type="text"
          value={prop.value}
          disabled={prop.readonly}
          oninput={(e) => handleInput(prop.key, e)}
        />
      {/if}
    </div>
  {/each}
</div>

<style>
  .property-grid {
    display: grid;
    grid-template-columns: minmax(120px, auto) 1fr;
    gap: 4px 8px;
    align-items: center;
  }

  /* A multi-row field: line the label up with its first row instead of its middle. */
  .prop-label-top {
    align-self: start;
    padding-top: 3px;
  }

  .prop-label {
    color: var(--vscode-descriptionForeground);
    font-size: 0.9em;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .prop-value input[type='text'],
  .prop-value input[type='number'],
  .prop-value select,
  .prop-value textarea {
    width: 100%;
    box-sizing: border-box;
    padding: 2px 6px;
    background: var(--vscode-input-background);
    color: var(--vscode-input-foreground);
    border: 1px solid var(--vscode-input-border, transparent);
    font-family: inherit;
    font-size: inherit;
  }

  .prop-value input:focus,
  .prop-value select:focus,
  .prop-value textarea:focus {
    outline: 1px solid var(--vscode-focusBorder);
  }

  .prop-value textarea {
    resize: vertical;
    min-height: 3.5em;
    line-height: 1.4;
  }

  .prop-hint {
    margin-top: 2px;
    font-size: 0.85em;
    color: var(--vscode-descriptionForeground);
  }

  .prop-value input[aria-invalid='true'],
  .prop-value textarea[aria-invalid='true'] {
    border-color: var(--vscode-inputValidation-errorBorder, var(--vscode-errorForeground));
  }

  .prop-error {
    margin-top: 2px;
    font-size: 0.85em;
    color: var(--vscode-errorForeground);
    overflow-wrap: anywhere;
  }

  .prop-value input:disabled,
  .prop-value select:disabled,
  .prop-value textarea:disabled {
    opacity: 0.6;
  }
</style>
