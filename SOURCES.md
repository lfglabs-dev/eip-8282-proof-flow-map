# Source pins and exact references

The analysis uses immutable commit links. Pins last reviewed 2026-08-20.

| Source | Pin | Role |
| --- | --- | --- |
| [`ethereum/sys-asm`](https://github.com/ethereum/sys-asm/tree/83f9801245ff56878a450b5625801101b9a225a1) | `83f9801245ff56878a450b5625801101b9a225a1` | Code behavior and checked-in runtime artifacts |
| [`lfglabs-dev/EIPs`](https://github.com/lfglabs-dev/EIPs/commit/b759aae809235802e23df47adeea50a1e6a7befb) | `b759aae809235802e23df47adeea50a1e6a7befb` | Working EIP-8282 text locked by proof-closure (`INHIBITOR`, slots 0–4, upgrade) |
| [`ethereum/EIPs` PR 12120](https://github.com/ethereum/EIPs/pull/12120) | same working text, stacked on #11869 | Public EIP PR |
| [`ethereum/EIPs` PR 11869](https://github.com/ethereum/EIPs/pull/11869) | `ca8dfe928fe8401393c83ef57c3ad8a547d955fc` | Upstream cleanup PR this work is stacked on |
| [`lfglabs-dev/eip-8282-proof-closure`](https://github.com/lfglabs-dev/eip-8282-proof-closure) | `85dab78e63d15780b930b467bd7ff8fec095e977` | Concrete-trace Lean evidence (P-SUBMIT-1 / P-DRAIN-1 / P-CONTROL-1) |

**Superseded pin.** Until 2026-08-20 this map cited `ethereum/EIPs` PR 12057
head `ab06dfac0bf3531ac267efb011ae8864c3eb70ab`. That PR is no longer the
working draft. Code pin `sys-asm@83f9801` is unchanged.

The working EIP text names the latch `INHIBITOR` (`2^256-1`), not
`EXCESS_INHIBITOR`. Only the **exit** constructor writes it to slot 0; the
deposit constructor does not. Deposits can queue before the fork. Felix
confirmed (2026-08-12 / 2026-08-19) that SYSTEM drain-then-inhibit and
reversible re-enable are intended, including for contract upgrade.

## Exact code references

- Deposit dispatch and inhibitor check: [`main.eas` lines 49-68](https://github.com/ethereum/sys-asm/blob/83f9801245ff56878a450b5625801101b9a225a1/src/builder_deposits/main.eas#L49-L68).
- Deposit fee and calldata dispatch: [`main.eas` lines 70-117](https://github.com/ethereum/sys-asm/blob/83f9801245ff56878a450b5625801101b9a225a1/src/builder_deposits/main.eas#L70-L117).
- Deposit amount, value, queue, and log behavior: [`main.eas` lines 119-265](https://github.com/ethereum/sys-asm/blob/83f9801245ff56878a450b5625801101b9a225a1/src/builder_deposits/main.eas#L119-L265).
- Deposit drain and serialization: [`main.eas` lines 267-436](https://github.com/ethereum/sys-asm/blob/83f9801245ff56878a450b5625801101b9a225a1/src/builder_deposits/main.eas#L267-L436).
- Deposit state update and non-empty SYSTEM branch: [`main.eas` lines 438-528](https://github.com/ethereum/sys-asm/blob/83f9801245ff56878a450b5625801101b9a225a1/src/builder_deposits/main.eas#L438-L528).
- Exit dispatch and inhibitor check: [`main.eas` lines 48-67](https://github.com/ethereum/sys-asm/blob/83f9801245ff56878a450b5625801101b9a225a1/src/builder_exits/main.eas#L48-L67).
- Exit fee and calldata dispatch: [`main.eas` lines 69-116](https://github.com/ethereum/sys-asm/blob/83f9801245ff56878a450b5625801101b9a225a1/src/builder_exits/main.eas#L69-L116).
- Exit value, queue, and log behavior: [`main.eas` lines 118-204](https://github.com/ethereum/sys-asm/blob/83f9801245ff56878a450b5625801101b9a225a1/src/builder_exits/main.eas#L118-L204).
- Exit drain and serialization: [`main.eas` lines 206-331](https://github.com/ethereum/sys-asm/blob/83f9801245ff56878a450b5625801101b9a225a1/src/builder_exits/main.eas#L206-L331).
- Exit state update and non-empty SYSTEM branch: [`main.eas` lines 333-424](https://github.com/ethereum/sys-asm/blob/83f9801245ff56878a450b5625801101b9a225a1/src/builder_exits/main.eas#L333-L424).
- Deposit constructor, with no storage write: [`ctor.eas` lines 1-10](https://github.com/ethereum/sys-asm/blob/83f9801245ff56878a450b5625801101b9a225a1/src/builder_deposits/ctor.eas#L1-L10).
- Exit constructor, with the slot-0 inhibitor write: [`ctor.eas` lines 1-16](https://github.com/ethereum/sys-asm/blob/83f9801245ff56878a450b5625801101b9a225a1/src/builder_exits/ctor.eas#L1-L16).

## Exact EIP references

Working text: `lfglabs-dev/EIPs` commit used by proof-closure
(`b759aae8`, PR [ethereum/EIPs#12120](https://github.com/ethereum/EIPs/pull/12120)).
Line numbers below are for that file, not PR 12057.

- Constants (`INHIBITOR`, slots, TARGET, caps): `EIPS/eip-8282.md` Constants
- Deployment / constructors: Deployment
- Queue and system calls: Queue
- Fee / activation / `fake_exponential`: Fee
- Deposits / exits: Deposits, Exits
- Upgrade (SYSTEM inhibit old, keep draining): Rationale, Contract upgrade

## Evidence labels

- **CODE BEHAVIOR**: The pinned assembly or bytecode does the stated action.
- **EIP REQUIREMENT**: The working EIP text uses normative language for the stated action.
- **ASSUMPTION**: The map needs the statement to compose flows but does not prove it from the runtime.
- **OPEN SPECIFICATION DIFFERENCE**: The EIP conflicts with the code, conflicts with itself, or does not define the code branch.
- **CONCRETE TRACE**: A Lean parent in `eip-8282-proof-closure` that executes the pinned bytes under `EvmYul.EVM.Ξ` on a finite family of storage images. Not a `∀` theorem.
