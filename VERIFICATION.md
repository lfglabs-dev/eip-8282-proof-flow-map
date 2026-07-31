# Verification record

Run from repository root:

```sh
npm ci
node scripts/generate-manifest.mjs
npm run export
npm run verify
```

Observed on 2026-07-31 (macOS, Chrome via Playwright, after the actor/byte-panel rework):

- All six isolated flow toggles, F1+F3 multi-selection, all and reset states passed; every pill exposed `aria-pressed`.
- Fullscreen control exists. Headless automation does not assert fullscreen entry because browser policy may deny it; the handler uses the standard Fullscreen API and catches denial.
- All-flow standalone SVG loaded with an SVG document root.
- All seven PNG files had the PNG signature and dimensions 1660 by 840.
- Per-flow dimming now survives export: the `filtered` state is stamped on the SVG root, not `<body>`, so the committed f1-f6 renders actually isolate their flow (pre-rework exports did not dim).
- No external runtime JS/CSS URLs were found.
- All graph edges carried `data-source` provenance; all nodes carried full title tooltips (byte-panel segments carry per-field tooltips as well).
- All four artifact Keccak-256 values matched; both constructors ended with the exact respective runtime bytes.
- PUSH-aware disassembly found no unknown opcodes.
- Flow-map images are remapped to the six diagram exports (doc flows F1-F7 vs diagram flows F1-F6 are different partitions; alt text names both). EIP8282-I1-I4 and EIP8282-P1-P8 are present in target documentation.

The pinned sys-asm `make build` command was attempted and failed before compilation at `go install` because `go` was not installed. This is a recorded reproducibility limitation, not a successful build claim. The checked-in artifact SHA-256 values match pinned `checksums.txt`.

Semantics conformance executables and new Lean `#print axioms` checks were not run because the pinned Lake dependency closure was not fetched/built. Upstream checked-in axiom guards and exact API locations are reported, while project-level results remain explicitly pending.
