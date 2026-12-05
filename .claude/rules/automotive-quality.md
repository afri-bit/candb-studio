# Automotive-grade quality bar (applies to all work)

This tool is on a path from hobby project to automotive-grade engineering software. Output engineers trust must be **correct, reproducible and explainable**.

- **No silent data changes**: never drop, truncate, round, reorder or "repair" DBC content, frames or timestamps without telling the user (diagnostic, warning or error with location).
- **Fail explicit**: "no result", "no differences", "undecoded" and "error" are different states and must look different.
- **Deterministic**: same input and settings give the same output; inject clocks and seeds; no wall-clock dependence in domain logic.
- **Bit-exact**: test boundaries (DLC 0/8/9->12/15->64, start bit 0/63, length 1/64, signed extremes, Intel vs Motorola, 29-bit IDs).
- **Untrusted input**: DBC, BLF, recordings and webview messages are hostile until validated; bound sizes and time.
- **Traceable**: behaviour change <-> OpenSpec scenario <-> test; design decision <-> ADR.
- **Safe on the bus**: transmit only on explicit user action, visible state, never from replay.
- **No claims without evidence**: say a build or test passes only after running it and seeing it pass; say what was *not* verified.
- Never claim certification or compliance; say "designed to support" and list evidence (`docs/quality/`).
