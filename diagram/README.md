# EIP-8282 architecture and proof-flow diagram

Reader text uses ASD-STE100 Simplified Technical English. Sentences are short. Text uses active voice and simple tenses. Protocol terms are Technical Names.

## Use the diagram

Open [`index.html`](index.html) in a browser. The file does not need a server or a network connection.

The controls show six display flows:

1. F1 shows fee queries.
2. F2 shows deposit enqueue.
3. F3 shows exit enqueue.
4. F4 shows bounded drains.
5. F5 shows deployment activation and the runtime inhibitor.
6. F6 shows the EIP-7685 request bus.

You can select more than one flow. `All flows` selects all flows. `Reset` clears the selection. The export controls create SVG and PNG files. Each edge has a `data-source` reference. Each node and record field has a tooltip.

## Source pins

The check date of the **diagram artwork** is 2026-08-04 (edge `data-source` labels still cite PR 12057). Pins for the **working text** are in [`SOURCES.md`](../SOURCES.md) (reviewed 2026-08-20).

| Repository | Full commit |
| --- | --- |
| `lfglabs-dev/EIPs` working EIP-8282 | `b759aae809235802e23df47adeea50a1e6a7befb` |
| `ethereum/EIPs` PR 12120 | same working text, stacked on #11869 |
| `ethereum/sys-asm` | `83f9801245ff56878a450b5625801101b9a225a1` |
| `ethereum/consensus-specs` | `53a9d0ce366f665eb682102f67d9f722fb260506` |
| `lfglabs-dev/EVMYulLean` (executed) | `f7e4ee0dc8f8d5265ce822a937ab5be771f182e9` |

[`SOURCES.md`](../SOURCES.md) gives exact assembly and EIP line references. The [artifact manifest](../verity/targets/eip-8282-artifact-manifest.md) gives exact bytecode and hashes.

## Evidence classes

- **CODE BEHAVIOR** describes the pinned assembly and bytecode.
- **EIP REQUIREMENT** describes normative text at the PR head.
- **ASSUMPTION** describes an integration statement that the runtime does not prove.
- **OPEN SPECIFICATION DIFFERENCE** describes code and specification differences.

## Current open differences

1. **Deployment text.** The deposit constructor starts active. The exit constructor starts inhibited. The working EIP (`b759aae8`, `INHIBITOR`) documents this split. The 2026-08-04 diagram still quotes the older PR 12057 `EXCESS_INHIBITOR` wording.
2. **SYSTEM calldata.** A SYSTEM call with calldata drains records and then inhibits the called contract. A later empty SYSTEM call enables it. The EIP does not define SYSTEM calldata or this disable operation.
3. **Credential processing.** The EIP records credential byte 0 as a builder version and does not require a fixed prefix. The pinned consensus specification requires the `0xB0` prefix and records version 0.
4. **Request types.** Values `0x03` and `0x04` are draft allocations. Draft EIP-7804 also claims `0x03`.
5. **Deployment identity.** The pinned sources do not include the presigned deployment transactions. The map cannot derive the specified contract addresses from the constructors.

## Record layout

The deposit input is `pubkey 48 ++ withdrawal_credentials 32 ++ amount 8 ++ signature 96`. The input amount is big-endian. The drain changes the amount to little-endian. The record size is 184 bytes. The drain returns at most 64 records.

The exit input is a 48-byte public key. The stored and returned record is `source_address 20 ++ pubkey 48`. The record size is 68 bytes. The drain returns at most 16 records.

The execution client adds request type `0x03` or `0x04`. This operation is an integration assumption in this repository.
