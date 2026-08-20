# EIP-8282 verification targets by flow

Labels are strict: **CODE BEHAVIOR**, **EIP REQUIREMENT**, **ASSUMPTION**, **PROPOSED THEOREM**, and **OPEN SPECIFICATION DIFFERENCE**. The F1–F7 relational theorems below are still **proposed**, not proved in this repo. Concrete-trace Lean parents for `P-SUBMIT-1`, `P-DRAIN-1`, and `P-CONTROL-1` live in [`eip-8282-proof-closure`](https://github.com/lfglabs-dev/eip-8282-proof-closure) (`85dab78e`, same `sys-asm@83f9801`). [`SOURCES.md`](../../SOURCES.md) gives immutable pins.

## Cross-reference

Numbering note: this document's proof flows (F1-F7) and the interactive diagram's display flows (F1-F6) are different partitions of the same system; each section below embeds the diagram render closest to it and names the diagram flow in the alt text. Open [`diagram/index.html`](../../diagram/index.html) for the interactive version with per-flow toggles, actor labels, the byte-record panel, and PNG/SVG export.

| Flow | Boundary | Main properties | Invariants | Status |
| --- | --- | --- | --- | --- |
| [F1](#f1-deployment-and-activation) | geas -> ctor -> runtime -> deployment -> active | EIP8282-P6, P7 | EIP8282-I1-I4 | blocked by freeze |
| [F2](#f2-fee-query-and-pricing) | empty non-system call -> fee/revert | EIP8282-P1, P2, P6 | EIP8282-I1-I4 | ready |
| [F3](#f3-deposit-enqueue) | 184 bytes/value -> six-slot queue/log | EIP8282-P2, P3-D, P6 | EIP8282-I1-I4 | ready |
| [F4](#f4-exit-enqueue) | caller/48 bytes/fee -> three-slot queue/log | EIP8282-P2, P3-E, P6 | EIP8282-I1-I4 | ready |
| [F5](#f5-parallel-bounded-drains) | SYSTEM -> FIFO bounded bytes/state | EIP8282-P4, P5-D/E, P6, P7 | EIP8282-I1-I4 | ready |
| [F6](#f6-system-non-empty-calldata) | SYSTEM non-empty -> drain and inhibit | EIP8282-P1, P4, P6 | EIP8282-I1-I4 | requires specification decision |
| [F7](#f7-eip-7685-handoff) | request_data -> types/hash -> CL handlers | EIP8282-P8 | EIP8282-I4 | integration assumption |

## Stable vocabulary

`FeeState := inhibited | active Nat`. `QueueCore α` contains `feeState`, `count`, and active FIFO `queue`. Deployment is contract-specific: the deposit queue starts as `active 0`; the exit queue starts as `inhibited`. `DepositRecord` fields are `Bytes48`, `Bytes32`, `UInt64`, `Bytes96`; `ExitRecord` fields are `Address20`, `Bytes48`. `Rep` interprets excess/count/head/tail and only records in `[head,tail)`, ignoring stale slots elsewhere.

- EIP8282-I1 StorageRepresentation
- EIP8282-I2 ArithmeticSafety
- EIP8282-I3 CounterConsistency
- EIP8282-I4 ReachabilityPreservation
- EIP8282-P1 DispatchCompleteness
- EIP8282-P2 RevertAtomicity
- EIP8282-P3 ExactEnqueue (EIP8282-P3-D/E)
- EIP8282-P4 FifoAndCap
- EIP8282-P5 ExactSerialization (EIP8282-P5-D/E)
- EIP8282-P6 FeeAndControl
- EIP8282-P7 ArtifactGasAndTermination
- EIP8282-P8 RequestBusCompatibility

## F1 deployment and activation

![F1 deployment and activation — diagram flow F5 Inhibit](../../diagram/exports/f5.png)

**Purpose.** Establish exact constructor/runtime identity, initialized storage, deployment identity, inhibition, and first normal empty SYSTEM activation.

**CODE BEHAVIOR.** Both constructors return their corresponding runtime. The deposit constructor does not write storage, so its zero-initialized excess is active. The exit constructor writes the inhibitor to slot 0. Exact bytes and hashes are in the manifest.

**EIP REQUIREMENT.** The updated fee section says that only the exit contract starts inhibited. It says that deposits can queue before the fork. The Deployment section still says that each init code sets the inhibitor.

**OPEN SPECIFICATION DIFFERENCE (partially closed in the working text).** The working EIP at `lfglabs-dev/EIPs@b759aae8` (PR [ethereum/EIPs#12120](https://github.com/ethereum/EIPs/pull/12120)) names the latch `INHIBITOR` and documents the constructor split: only the exit ctor writes it. Presigned transaction bytes are still absent, so the stated addresses cannot be derived from these ctor bytes. The older PR 12057 pin (`EXCESS_INHIBITOR`, both-ctors inhibit) is superseded.

**Abstract transition.** `deployDeposit` produces `active 0`. `deployExit` produces `inhibited`. The first empty SYSTEM call can drain deposit records that users queued before the fork. The same call changes the exit queue from `inhibited` to `active 0`.

**PROPOSED relational theorem.** `EVM.Eval (ctorInitial artifact env) r -> ctorResult r runtime storage` and, separately, `Rep cfg concrete q -> EVM.Eval (call runtime SYSTEM [] 0 concrete) r -> Rep cfg r.state (activate q)`. Public statements use `Eval`/`Steps`; `stepF` is internal.

**Invariants.** EIP8282-I1 exact code/storage; I2 constructor offsets/length fit; I3 initial count/head/tail zero; I4 activation preserves reachability.

**Derived properties.** EIP8282-P6 inhibitor/control; EIP8282-P7 exact artifact and termination.

**Failure branches.** Bad code/constructor result; deployment collision or missing predeploy; insufficient gas; deposit starts active under actual ctor.

**ASSUMPTION.** The call has enough gas. The deployment envelope uses standard CREATE behavior. The semantics model supports the used Prague opcodes. **Exclusions:** presigning ceremony and chain inclusion. **Status:** **blocked by artifact freeze and the EIP deployment-text conflict**.

## F2 fee query and pricing

![F2 fee query — diagram flow F1](../../diagram/exports/f1.png)

**Purpose.** Prove exact successful read-only price, atomic rejection, effective excess and same-block recurrence.

**CODE BEHAVIOR.** Non-system empty calldata selects the fee getter; nonzero value reverts; inhibited excess reverts; fake exponential uses `(1,effectiveExcess,17)`, where `effectiveExcess = excess + max(0,count-target)`, returning one 32-byte word. EOB later sets `max(0,baseExcess+count-target)` and resets count.

**EIP REQUIREMENT.** The fee getter returns the current fee without state changes and rejects attached value. The exit getter rejects while inhibited. The updated EIP permits deposit fee queries and deposit writes before the fork.

**Abstract transition.** `feeQuery caller [] value q = if caller=SYSTEM then drain else if value=0 and active e then return32(fakeExp 1 (e+max(0,count-target)) 17) else reject`.

**PROPOSED relational theorem.** Under `caller != SYSTEM`, `Rep c q`, enough gas, and empty calldata, `EVM.Eval c r` iff the abstract result above holds; success preserves world/account/substate except permitted gas/read-access metadata.

**Invariants.** I1 storage read; I2 fake-exponential and additions in UInt256 range; I3 count included once; I4 no queue mutation.

**Derived properties.** P1 dispatch iff; P2 atomic revert; P6 exact fee/reference recurrence.

**Failure branches.** inhibitor, nonzero value, non-empty wrong-size calldata, OOG. **ASSUMPTION:** a proved Lean reference `fake_exponential`; gas/read-set framing. **Exclusions:** economic optimality. **OPEN SPECIFICATION DIFFERENCE:** the EIP does not say if a later non-empty SYSTEM call can inhibit either getter. **Status:** **ready for the empty-SYSTEM normative flow**.

## F3 deposit enqueue

![F3 deposit enqueue — diagram flow F2](../../diagram/exports/f2.png)

**Purpose.** Relate an accepted raw builder deposit to exactly one queue append, count/tail change, storage image, and LOG0.

**CODE BEHAVIOR.** Input is 184 bytes `[0:48] pubkey`, `[48:80] credentials`, `[80:88]` BE uint64 gwei, `[88:184] signature. Success requires active fee state, `amount>=1_000_000_000` gwei, and `CALLVALUE-fee >= amount*1 gwei`. Six slots store input; one 184-byte LOG0 is emitted.

**EIP REQUIREMENT.** The deposit contract accepts this record before the fork and after activation when the size, minimum, fee, and funding rules pass. It appends the input and emits LOG0. On drain, it returns the amount in little-endian form.

**Abstract transition.** `enqueueD q rec value` succeeds iff enabled, exact size, minimum and funding predicates; result has `queue ++ [rec]`, `count+1`, same fee state.

**PROPOSED relational theorem.** `Rep depositCfg c q -> EVM.Eval (depositFrame data value c) r` refines exactly `enqueueD`; success yields `Rep r.state q'`, exact log, tail/count increments and no other account storage changes.

**Invariants.** I1 six-slot encoding; I2 multiplication/subtraction safety from checked ordering; I3 one accepted request means count+1; I4 append preserves active interval.

**Derived properties.** P2 atomic failure; P3-D exact enqueue; P6 funding/fee. **Failure branches:** inhibited, size, minimum, fee, stake, OOG. **ASSUMPTION:** CALLVALUE is frame value; transaction success causes value to be retained by the predeploy. This is separate from the frame-level bytecode theorem. **Exclusions:** BLS and credential validation (none in runtime). **OPEN SPECIFICATION DIFFERENCE:** the EIP and pinned consensus-layer credential rules differ, as F7 explains. **Status:** **ready**.

## F4 exit enqueue

![F4 exit enqueue — diagram flow F3](../../diagram/exports/f3.png)

**Purpose.** Prove caller-bound 68-byte record append with exact fee behavior and no bytecode authorization claim.

**CODE BEHAVIOR.** Exact 48-byte pubkey and `CALLVALUE>=fee`; storage is caller plus pubkey in three slots; log is 20-byte caller followed by 48-byte pubkey.

**EIP REQUIREMENT.** The write call uses exactly 48 bytes, pays the exit contract's current fee, appends caller plus pubkey, and emits that 68-byte record. The consensus layer performs authorization.

**Abstract transition.** `enqueueE q {source:=caller,pubkey} value` succeeds iff active, exact size, and sufficient fee; one append and count increment.

**PROPOSED relational theorem.** Under Rep/enough gas, `EVM.Eval` refines `enqueueE`, producing exact P3-E storage and 68-byte LOG0 or an atomic rejection.

**Invariants.** I1 three-slot layout; I2 address shifting/offset bounds; I3 one count increment; I4 append reachability.

**Derived properties.** P2, P3-E, P6. **Failure branches:** inhibition, size, insufficient value, OOG. **Assumptions:** caller is transaction-derived execution address. **Exclusions:** whether caller authorizes builder exit; that is CL-only. **Discrepancies:** none local. **Status:** **ready**.

## F5 parallel bounded drains

![F5 bounded drains — diagram flow F4](../../diagram/exports/f4.png)

**Purpose.** Prove both SYSTEM drains with one generic queue theorem plus record-specific serialization.

**CODE BEHAVIOR.** Deposit `n=min(length,64)`, 184-byte output with BE submitted amount rewritten LE; exit `n=min(length,16)`, 68-byte output. Both take oldest first, update head or normalize head/tail to zero, update excess, reset count. Slots are not cleared.

**EIP REQUIREMENT.** Each SYSTEM call dequeues oldest records up to its contract cap, returns their concatenation, advances or resets the queue, updates excess, and resets count. The execution layer uses 30,000,000 dedicated gas and invalidates the block on call failure.

**Abstract transition.** `drain cap encode q = (concatMap encode (take cap q.queue), {q with queue:=drop cap q.queue, count:=0, feeState:=active(nextExcess q)})`.

**PROPOSED relational theorem.** `Rep cfg c q -> EVM.Eval (systemEmpty cfg c) r -> output r = drain.output /\ Rep cfg r.state drain.state`. Loop invariant: `i<=n`; memory prefix equals encodings of first `i`; unread suffix and record storage unchanged; queue metadata unchanged until final block; expected stack/memory-pointer shape.

**Invariants.** I1 active-only Rep and stale irrelevance; I2 `i`, offsets and lengths bounded; I3 reset/count recurrence; I4 take/drop reachability.

**Derived properties.** P4 no skip/dup/replay, FIFO/cap; P5-D/E exact serialization and lengths; P6 excess; P7 loop termination/gas.

**Failure branches.** OOG or malformed initial concrete state outside Rep. **Assumptions:** enough gas parameterized by queue length up to cap; Prague costs. **Exclusions:** CL decode/processing. **Discrepancies:** no stale-zero invariant is permitted. **Status:** **ready**.

## F6 SYSTEM non-empty calldata

![F6 SYSTEM non-empty calldata — diagram flow F5 Inhibit](../../diagram/exports/f5.png)

**Purpose.** Classify and model the current bytecode emergency behavior without presenting it as settled normative behavior.

**CODE BEHAVIOR.** The caller test precedes calldata inspection, so SYSTEM with non-empty calldata still drains bounded records, then because `calldatasize != 0` writes inhibitor to excess, preserves the suffix, resets count, and disables users. A later empty SYSTEM call drains again if needed and sets ordinary excess, treating inhibitor as zero.

**Abstract transition.** `systemNonEmpty q = inhibit (drain q)`; subsequent `systemEmpty` produces `active 0` when count is zero, while preserving queued suffix semantics.

**PROPOSED relational theorem.** Current-runtime-only `Eval` refinement to `systemNonEmpty`, plus user paths reject while inhibited and later empty SYSTEM recovers.

**Invariants.** I1 storage/control; I2 drain bounds; I3 count reset; I4 suffix preserved.

**Derived properties.** P1 caller-first dispatch; P4 suffix safety; P6 inhibit/re-enable.

**Failure branches.** OOG makes the protocol block invalid under the EIP rule. **ASSUMPTION.** An execution client can issue such a call only through an extension that is outside the current EIP. **Exclusions:** claiming that inhibition is EIP-required. **OPEN SPECIFICATION DIFFERENCE:** the EIP does not define SYSTEM calldata or a post-deployment disable operation; the current runtime implements both disable and re-enable behavior. **Status:** **requires specification decision**.

## F7 EIP-7685 handoff

![F7 EIP-7685 handoff — diagram flow F6 Request bus](../../diagram/exports/f6.png)

**Purpose.** Specify the bytes-to-request-bus boundary and isolate EL/CL dependencies.

**Concrete source + bytecode path.** **VERIFIED SOURCE FACT:** deposit output is fixed 184-byte SSZ shape, exit output fixed 68 bytes; draft types are 0x03/0x04. Pinned CL decoder rejects empty data and unknown/out-of-order types, then fixed-decodes fields. CL handlers perform BLS registration checks and execution-address exit authorization outside runtime.

**Abstract transition.** `handoff type data` omits empty data, otherwise prefixes type; ordered non-confusing list is hashed and decoded into the matching progressive field; independent builder and validator registries remain account-independent.

**PROPOSED relational theorem.** P8 composes P5-D/E with an explicitly modeled `encodeRequest`/fixed SSZ decoder: decode(0x03++D)=builder deposits, decode(0x04++E)=builder exits, cross-type decode cannot confuse records, and empty data contributes no list element.

**Invariants.** I4 request order/reachability; account and registry isolation.

**Derived properties.** P8 RequestBusCompatibility. **Failure branches:** unknown/duplicate/order/type, malformed fixed width, hash mismatch, CL signature/auth rejection. **Assumptions:** execution client calls both predeploys, prefixes/types/orders/omits/hash correctly; consensus client implements pinned decode/handlers. **Exclusions:** CL BLS soundness and registry authorization from runtime proof. **Discrepancies:** type allocation not final; pinned CL still requires builder withdrawal credential whereas EIP says no prefix and records version byte. **Status:** **integration assumption**.

## Cross-cutting proof obligations

- **Semantics/opcodes:** exact opcode lists are generated from both runtimes with PUSH immediates skipped; use the pinned relational `Step`/`Steps`/`Eval`. `stepF` and `step_iff_stepF` are internal only.
- **Axioms:** upstream guards report `propext`, `Classical.choice`, `Quot.sound`. Run project `#print axioms` after correspondence modules compile. Reject `sorry`, new axioms, opaque executable shortcuts, or unproved FFI.
- **Gas/termination:** every public runtime theorem assumes enough gas unless P7 discharges an exact bound. Loops use `count-i`; caps are 64/16. Prague gas/fork conformance remains to be executed.
- **Transaction value:** CALLVALUE checks are frame-local. Retained ETH and revert rollback require transaction/world-state integration lemmas.
- **Deployment identity:** exact ctor/runtime hashes are verified; CREATE address derivation is blocked by missing presigned transactions.
- **Account isolation:** deposit and exit proofs frame all other accounts; F7 separately frames validator registries.
- **Version skew:** EIP draft, sys-asm, consensus-specs, and request-type allocation must be frozen together before final theorem statements.
