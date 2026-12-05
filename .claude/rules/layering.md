---
paths:
  - "src/core/**"
  - "src/infrastructure/parsers/**"
  - "src/application/**"
---

# Layering

- `src/core` and `src/infrastructure/parsers` MUST NOT import `vscode` (nor presentation/application code). Domain stays testable outside the editor.
- `src/application` orchestrates through ports; avoid `vscode` here too unless the file already is a presentation bridge.
- Dependencies point inward: presentation -> application -> core; infrastructure implements ports defined inward.
- Domain logic must not read the wall clock or environment; inject time and randomness.
- Parser/serializer changes: extend `test/unit/infrastructure/parsers/` and keep parse -> serialize -> parse stable. Preserve or report unknown constructs; never drop them silently.
- Webview shape changes: update `serializeDatabaseForWebview.ts` **and** `webview-ui/src/lib/types` together.
