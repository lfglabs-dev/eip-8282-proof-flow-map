# Source pins and exact references

The analysis uses immutable commit links. The source pin date is 2026-08-04.

| Source | Pin | Role |
| --- | --- | --- |
| [`ethereum/sys-asm`](https://github.com/ethereum/sys-asm/tree/83f9801245ff56878a450b5625801101b9a225a1) | `83f9801245ff56878a450b5625801101b9a225a1` | Code behavior and checked-in runtime artifacts |
| [`ethereum/EIPs` PR 12057](https://github.com/ethereum/EIPs/pull/12057) | `ab06dfac0bf3531ac267efb011ae8864c3eb70ab` | Current requested EIP-8282 draft |
| [`ethereum/EIPs` PR base](https://github.com/ethereum/EIPs/tree/78525144ee85c57f50e5e6675ca3561d3101caeb) | `78525144ee85c57f50e5e6675ca3561d3101caeb` | Immutable PR base; distinct from mutable current `master`; PR 12057 is not merged |

The EIP PR changes only the request-fee text. It says that only the exit contract starts inhibited and that the deposit contract can accept requests before the fork. The EIP Deployment section and the `EXCESS_INHIBITOR` constant comment still say that each contract starts inhibited. This internal difference is unresolved.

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

All EIP links use PR 12057 head commit `ab06dfac0bf3531ac267efb011ae8864c3eb70ab`.

- Constants: [`eip-8282.md` lines 44-65](https://github.com/ethereum/EIPs/blob/ab06dfac0bf3531ac267efb011ae8864c3eb70ab/EIPS/eip-8282.md#L44-L65).
- Deployment: [`eip-8282.md` lines 67-73](https://github.com/ethereum/EIPs/blob/ab06dfac0bf3531ac267efb011ae8864c3eb70ab/EIPS/eip-8282.md#L67-L73).
- Queue and system calls: [`eip-8282.md` lines 75-91](https://github.com/ethereum/EIPs/blob/ab06dfac0bf3531ac267efb011ae8864c3eb70ab/EIPS/eip-8282.md#L75-L91).
- Updated fee and activation text: [`eip-8282.md` lines 93-106](https://github.com/ethereum/EIPs/blob/ab06dfac0bf3531ac267efb011ae8864c3eb70ab/EIPS/eip-8282.md#L93-L106).
- Deposits: [`eip-8282.md` lines 108-125](https://github.com/ethereum/EIPs/blob/ab06dfac0bf3531ac267efb011ae8864c3eb70ab/EIPS/eip-8282.md#L108-L125).
- Exits: [`eip-8282.md` lines 127-131](https://github.com/ethereum/EIPs/blob/ab06dfac0bf3531ac267efb011ae8864c3eb70ab/EIPS/eip-8282.md#L127-L131).
- Consensus records: [`eip-8282.md` lines 133-166](https://github.com/ethereum/EIPs/blob/ab06dfac0bf3531ac267efb011ae8864c3eb70ab/EIPS/eip-8282.md#L133-L166).

## Evidence labels

- **CODE BEHAVIOR**: The pinned assembly or bytecode does the stated action.
- **EIP REQUIREMENT**: PR 12057 head uses normative text for the stated action.
- **ASSUMPTION**: The map needs the statement to compose flows but does not prove it from the runtime.
- **OPEN SPECIFICATION DIFFERENCE**: The EIP conflicts with the code, conflicts with itself, or does not define the code branch.
