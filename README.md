# EIP-8282 proof flow map

Source-grounded architecture and Lean 4 proof planning for draft EIP-8282.

The analysis pins `ethereum/sys-asm` current `main` and the head of `ethereum/EIPs` PR 12057 as inspected on 2026-08-04. Read [source pins and exact references](SOURCES.md) first. Each flow keeps code behavior, EIP requirements, assumptions, and open specification differences separate.

- Open [`diagram/index.html`](diagram/index.html) directly. It is self-contained and works offline.
- Read the [flow target](verity/targets/eip-8282-flow-map.md), [artifact manifest](verity/targets/eip-8282-artifact-manifest.md), and [proof plan](verity/targets/eip-8282-proof-plan.md).
- Run `npm ci && npm run export && npm run verify` to reproduce and validate browser exports.

No Lean theorem is claimed proved. The package identifies proposed relational statements, evidence, dependencies, and blockers.
