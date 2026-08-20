# EIP-8282 proof flow map

Source-grounded architecture and Lean 4 proof planning for draft EIP-8282.

The analysis pins `ethereum/sys-asm@83f9801245ff56878a450b5625801101b9a225a1`
(unchanged since 2026-08-04) and the working EIP text at
`lfglabs-dev/EIPs@b759aae8` (PR [ethereum/EIPs#12120](https://github.com/ethereum/EIPs/pull/12120),
stacked on [ethereum/EIPs#11869](https://github.com/ethereum/EIPs/pull/11869)).
Read [source pins and exact references](SOURCES.md) first. Each flow keeps
code behavior, EIP requirements, assumptions, and open specification
differences separate.

- Open [`diagram/index.html`](diagram/index.html) directly. It is self-contained and works offline.
- Read the [flow target](verity/targets/eip-8282-flow-map.md), [artifact manifest](verity/targets/eip-8282-artifact-manifest.md), and [proof plan](verity/targets/eip-8282-proof-plan.md).
- Run `npm ci && npm run export && npm run verify` to reproduce and validate browser exports.

This package still **plans** F1–F7 relational theorems. It does **not**
contain Lean proofs. Concrete-trace Lean evidence for three load-bearing
IDs (`P-SUBMIT-1`, `P-DRAIN-1`, `P-CONTROL-1`) lives in
[`lfglabs-dev/eip-8282-proof-closure`](https://github.com/lfglabs-dev/eip-8282-proof-closure)
against the same sys-asm pin, under `EvmYul.EVM.Ξ`. Those parents are
finite traces, not the `∀` statements sketched here.
