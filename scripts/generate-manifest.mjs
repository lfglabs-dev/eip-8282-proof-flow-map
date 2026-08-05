import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { keccak256 } from "ethereum-cryptography/keccak.js";
import { disassemble } from "./disassemble.mjs";

const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),"..");
const specs=[
  ["Deposit runtime","builder_deposits/main.hex"],
  ["Deposit constructor","builder_deposits/ctor.hex"],
  ["Exit runtime","builder_exits/main.hex"],
  ["Exit constructor","builder_exits/ctor.hex"]
];
const items=specs.map(([label,rel])=>{
  const hex=fs.readFileSync(path.join(root,"evidence/sys-asm",rel),"utf8").trim();
  const bytes=Buffer.from(hex,"hex");
  return {label,rel,hex,bytes:bytes.length,keccak:"0x"+Buffer.from(keccak256(bytes)).toString("hex"),...disassemble(hex)};
});
const dep=items[0],exit=items[2];
const rows=x=>x.rows.map(r=>`| ${r.pc} | ${r.byte} | \`${r.name}\` | \`${r.immediate||"-"}\` |`).join("\n");
const text=`# EIP-8282 artifact manifest

## Pins and build

The artifacts are copied byte-for-byte from \`ethereum/sys-asm@83f9801245ff56878a450b5625801101b9a225a1\`. The source declares geas \`0.3.3\` and build command \`make build\`, expanding to \`bin/geas-0.3.3 -a -no-nl -o bytecode/... src/...\`. Reproduction was attempted. It stopped before compilation because \`go\` is not installed, so a fresh geas binary could not be built. Checked-in SHA-256 checksums do match pinned \`checksums.txt\`.

The EIP pin is PR 12057 head \`ab06dfac0bf3531ac267efb011ae8864c3eb70ab\` (immutable PR base \`78525144ee85c57f50e5e6675ca3561d3101caeb\`, distinct from mutable current \`master\`); semantics pin \`601183cb2d959748243d59093c144652a6f10716\`; consensus pin \`53a9d0ce366f665eb682102f67d9f722fb260506\`. Runtime target fork in both \`.eas\` files is Prague.

## Exact bytes and hashes

${items.map(x=>`### ${x.label}

- Path: \`evidence/sys-asm/${x.rel}\`
- Byte length: \`${x.bytes}\`
- Keccak-256 of decoded bytes: \`${x.keccak}\`
- Exact hex bytes:

\`\`\`text
${x.hex}
\`\`\``).join("\n\n")}

## Deployment identity

Specified addresses are deposit \`0x0000bFF46984e3725691FA540a8C7589300D8282\` and exit \`0x000064D678505ad48F8cCb093BC65613800E8282\`. Deployment transactions, sender addresses, nonces, signatures, and raw RLP are not present in the pinned EIP or sys-asm snapshot. Therefore CREATE addresses cannot be independently derived from these ctor bytes. The EIP reference implementation is a TODO. Address-to-byte identity is **UNRESOLVED**, not assumed. PR 12057's updated fee section agrees with the constructor split. Its Deployment section and inhibitor constant comment still say that both constructors set the inhibitor.

Constructor inspection proves the deposit ctor is runtime-copy-only, while the exit ctor first stores \`2^256-1\` at slot 0. Both constructors contain the exact runtime as their terminal embedded bytes and use \`CODECOPY; RETURN\`; F1's exact runtime-return target is therefore suitable, while "both initialize inhibitor" is false for this pin.

## Fork and queue configuration

| Item | Deposit | Exit |
| --- | --- | --- |
| Address | \`0x0000bFF46984e3725691FA540a8C7589300D8282\` | \`0x000064D678505ad48F8cCb093BC65613800E8282\` |
| Request type | draft \`0x03\` | draft \`0x04\` |
| Input / output record | 184 / 184 bytes | 48 / 68 bytes |
| Slots per item | 6 | 3 |
| Target / cap | 8 / 64 | 2 / 16 |
| Min fee / update fraction | 1 / 17 | 1 / 17 |
| Compiler target | Prague | Prague |
| Constructor inhibitor | **absent** | present |

Shared layout is slot 0 excess, 1 current-block count, 2 head, 3 tail, records from 4. The Rep relation must ignore slots outside active \`[head,tail)\`.

## Complete decoded opcode manifests

PUSH immediates are consumed as data and never decoded as opcodes. Distinct deposit opcodes:

\`${dep.opcodes.join(", ")}\`

Distinct exit opcodes:

\`${exit.opcodes.join(", ")}\`

### Deposit runtime, every instruction

| PC | Byte | Opcode | PUSH immediate |
| ---: | --- | --- | --- |
${rows(dep)}

### Exit runtime, every instruction

| PC | Byte | Opcode | PUSH immediate |
| ---: | --- | --- | --- |
${rows(exit)}

## Semantic coverage and axiom footprint

All decoded operations map through pinned \`EvmSemantics/EVM/Decode.lean\` to relational constructors in \`Step.lean\`; executable helpers live in \`StepF.lean\`, soundness in \`Equiv.lean\`, completeness/determinism in \`StepDeterminism.lean\`, and per-op completeness in \`StepComplete/*\`. Relevant families are arithmetic (\`ADD MUL SUB DIV\`), comparisons/bitwise (\`LT GT EQ ISZERO AND SHL SHR\`), environment/calldata (\`CALLER CALLVALUE CALLDATALOAD CALLDATASIZE CALLDATACOPY CODECOPY\`), memory/storage (\`MSTORE MSTORE8 SLOAD SSTORE\`), flow/stack (\`STOP POP PUSH0/PUSHn DUPn SWAPn JUMP JUMPI JUMPDEST\`), \`LOG0\`, \`RETURN\`, and \`REVERT\`.

Expected upstream correspondence footprint is exactly the checked-in guard output \`[propext, Classical.choice, Quot.sound]\`. No project theorem exists yet, so no project \`#print axioms\` result is claimed. Crypto FFI is not exercised by this runtime subset. Full Prague conformance was not run; static opcode coverage alone does not establish fork-rule conformance. Gas/termination remains EIP8282-P7 with explicit enough-gas assumptions and loop variant \`count-i\`.
`;
fs.mkdirSync(path.join(root,"verity/targets"),{recursive:true});
fs.writeFileSync(path.join(root,"verity/targets/eip-8282-artifact-manifest.md"),text);
