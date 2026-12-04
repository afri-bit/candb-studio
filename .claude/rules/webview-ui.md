---
paths:
  - "webview-ui/src/**"
---

# Webview UI (Svelte 5)

- **Runes** (`$state`, `$derived`, `$props`, `$effect`) as in existing components; do not mix legacy `export let` unless the file still uses it.
- **Styling**: VS Code variables `var(--vscode-*)` and shared tokens in `app-shell.css` (`--dbc-*`, `.dbc-card`). Match neighbours' spacing and typography.
- **Layout**: respect `min-height: 0`, `flex: 1`, overflow handling inside the editor shell; do not break the resizable sidebar in `App.svelte`.
- **Data**: props are projections of host state; mutate only via typed `vscode.postMessage` messages mirrored in `src/presentation/webview/messages/WebviewMessageTypes.ts`.
- **A11y**: native elements and labels; custom interactive elements need role, name, keyboard handling and visible focus; never colour alone for state.
- **Performance**: virtualise large lists, batch updates, decimate chart data; avoid heavy dependencies; no Node/`fs` in the webview.
- **Safety**: never `{@html}` or `innerHTML` with file-derived text.
- **Verify**: `npm run check --prefix webview-ui` and `npm run compile`; say so when no browser host was available to view the UI.
