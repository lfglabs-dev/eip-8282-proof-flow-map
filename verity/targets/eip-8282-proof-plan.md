# EIP-8282 Lean 4 proof plan

No file below is claimed implemented in **this** repository. Signatures are sketches for a later `∀` / `Rep` correspondence campaign. Concrete-trace Lean evidence against the pinned runtimes under `EvmYul.EVM.Ξ` is in [`eip-8282-proof-closure`](https://github.com/lfglabs-dev/eip-8282-proof-closure) (`85dab78e`), not here. The historical `evm-semantics@601183cb` pin is a planning target; the executed interpreter is EVMYulLean `f7e4ee0`.

## Exact module tree

```text
EIP8282/
  Artifacts.lean
  Assumptions.lean
  Model/QueueCore.lean
  Model/Deposit.lean
  Model/Exit.lean
  Concrete/Storage.lean
  Concrete/Representation.lean
  Concrete/InitialState.lean
  Flows/F1.lean ... Flows/F7.lean
  Properties/Dispatch.lean
  Properties/Atomicity.lean
  Properties/Queue.lean
  Properties/Serialization.lean
  Properties/Fee.lean
  Properties/Isolation.lean
  Properties/Gas.lean
  EIP8282.lean
```

## State abstraction

```lean
inductive FeeState | inhibited | active (excess : Nat)
structure QueueCore (α) where feeState : FeeState; count : Nat; queue : List α
structure DepositRecord where pubkey : Bytes48; credentials : Bytes32
  amount : UInt64; signature : Bytes96
structure ExitRecord where source : Address20; pubkey : Bytes48
```

`Rep cfg concrete abstract` requires correct code/account, slots 0-3, `head<=tail`, arithmetic bounds, and decoding exactly `abstract.queue` from record slots for indices in `[head,tail)`. It says nothing about record slots below head or at/above tail. This deliberate quotient over stale storage is EIP8282-I1 StorageRepresentation.

EIP8282-I2 ArithmeticSafety packages UInt256/natural conversions, record offsets, fee intermediate bounds and loop memory bounds. EIP8282-I3 CounterConsistency relates count only to accepted requests in the current block, not queue length. EIP8282-I4 ReachabilityPreservation says every abstract transition preserves the domain needed by Rep.

## Public relational theorem shape

```lean
theorem flow_refines
  (hrep : Rep cfg s q) (henough : EnoughGas cfg call q)
  (heval : EVM.Eval (initialState cfg call s) result) :
  ∃ out q', AbstractFlow cfg call q = .ok (out,q') ∧
    ResultBytes result = out ∧ Rep cfg (ResultState result) q'
```

Use an explicit wrapper around `EVM.Eval` only to construct the initial call frame and project result/world state. Public statements must not expose `stepF`. Internally, bytecode symbolic execution may calculate with `stepF`; each segment is lifted with `step_iff_stepF`, soundness and completeness. Multi-step composition uses `EVM.Steps`; terminal statements use `EVM.Eval`.

The global theorem splits first on `caller = SYSTEM_ADDRESS`; SYSTEM splits on `calldatasize=0`; user calls split on deposit/exit expected calldata size, empty fee query, other size; each branch splits value, inhibitor and enough-gas conditions. This makes EIP8282-P1 DispatchCompleteness a compact exhaustive theorem, not duplicated path lemmas.

## Flow refinement statements

- F1: ctor `Eval` returns exact frozen runtime and exact initial storage. Deposit deployment yields `active 0`; exit deployment yields `inhibited`. The first empty SYSTEM theorem can drain pre-fork deposit records and separately activates exits.
- F2: fee-query `Eval` iff active/empty/zero-value success, with exact reference function; all rejected branches satisfy P2.
- F3/F4: accepted `Eval` iff abstract enqueue predicate, with P3-D/E storage/log/count and framed accounts.
- F5: generic bounded drain refinement parameterized by cap/record codec, instantiated for D/E; loop lemma tracks `i<=n`, exact memory prefix, untouched suffix/storage and pre-final metadata.
- F6: implementation theorem for non-empty SYSTEM drain-then-inhibit; kept separate from normative interface.
- F7: pure bytes theorem composing P5 codecs with fixed SSZ decoder and request-type registry; EL/CL calls are assumptions, not EVM theorems.

## Compact property index

| ID | Owning module | Depends on |
| --- | --- | --- |
| EIP8282-P1 DispatchCompleteness | `Properties/Dispatch` | F2-F6 branch refinements |
| EIP8282-P2 RevertAtomicity | `Properties/Atomicity` | relational exception/revert world rollback |
| EIP8282-P3 ExactEnqueue (P3-D/E) | `Properties/Queue` | F3/F4, I1-I4 |
| EIP8282-P4 FifoAndCap | `Properties/Queue` | generic F5 take/drop |
| EIP8282-P5 ExactSerialization (P5-D/E) | `Properties/Serialization` | F5 codecs |
| EIP8282-P6 FeeAndControl | `Properties/Fee` | F1/F2/F5/F6 |
| EIP8282-P7 ArtifactGasAndTermination | `Properties/Gas` | Artifacts, opcode costs, loop variants |
| EIP8282-P8 RequestBusCompatibility | `EIP8282`/F7 | P5-D/E, pure SSZ/request model |

## Dependencies and order

1. Pin toolchain/semantics; import and `#print` exact APIs/axioms.
2. `Artifacts`: frozen byte arrays, hashes, decoder proof, PC/jumpdest table.
3. `Model`: queue, records, fee, codecs and pure take/drop theorems.
4. `Concrete`: storage word codecs and Rep with stale-slot irrelevance.
5. Straight-line dispatch/fee/enqueue refinements F2-F4.
6. Generic loop invariant and F5 instantiations.
7. F1 constructors/activation after freeze decision; F6 implementation-only behavior.
8. P1-P7 closure; exact gas only after functional flows.
9. Pure F7 decoder/handoff plus explicit client assumptions; P8.
10. Global caller/calldata/value/inhibitor theorem and final `#print axioms`.

Flow refinements come before headline global properties. Yul/geas source is documentation only; the frozen `main.hex` byte arrays are the execution target. EVMYulLean and evm-smith may guide small opcode/sequence lemmas, but no gas-free Yul theorem, opaque interpreter result, partial-correctness shortcut, or default unsupported branch enters the trusted base.

## Assumption ledger

- Enough gas until EIP8282-P7 proves exact sufficient bounds.
- Correct call-frame/world-state construction and transaction-value transfer/rollback wrapper.
- Prague fork selection and semantic conformance for the exact opcode subset.
- Execution client makes both EOB calls, forms ordered EIP-7685 list and requests hash.
- Consensus client fixed-decodes and runs builder handlers; BLS and authorization are outside runtime.
- Final artifact bytes, request types, addresses and CL credential/version rule must be frozen.

Each assumption receives a named declaration in `Assumptions.lean`, a consumer list, and an eventual discharge route. No nonstandard axiom is silently admitted.
