# Verification record

Run from repository root:

```sh
npm ci
node scripts/generate-manifest.mjs
npm run export
npm run verify
```

Observed in the creation environment:

- All seven isolated flow toggles, F1+F3 multi-selection, all and reset states passed; every pill exposed `aria-pressed`.
- Fullscreen control exists. Headless automation does not assert fullscreen entry because browser policy may deny it; the handler uses the standard Fullscreen API and catches denial.
- All-flow standalone SVG loaded with an SVG document root.
- All eight PNG files had the PNG signature and dimensions 1480 by 970.
- No external runtime JS/CSS URLs were found.
- All 19 graph edges carried `data-source` provenance; all 21 nodes carried full title tooltips.
- All four artifact Keccak-256 values matched; both constructors ended with the exact respective runtime bytes.
- PUSH-aware disassembly found no unknown opcodes.
- F1-F7 images exist and are linked. EIP8282-I1-I4 and EIP8282-P1-P8 are present in target documentation.

The pinned sys-asm `make build` command was attempted and failed before compilation at `go install` because `go` was not installed. This is a recorded reproducibility limitation, not a successful build claim. The checked-in artifact SHA-256 values match pinned `checksums.txt`.

Semantics conformance executables and new Lean `#print axioms` checks were not run because the pinned Lake dependency closure was not fetched/built. Upstream checked-in axiom guards and exact API locations are reported, while project-level results remain explicitly pending.
