# EIP-8282 artifact manifest

## Pins and build

The artifacts are copied byte-for-byte from `ethereum/sys-asm@83f9801245ff56878a450b5625801101b9a225a1`. The source declares geas `0.3.3` and build command `make build`, expanding to `bin/geas-0.3.3 -a -no-nl -o bytecode/... src/...`. Reproduction was attempted. It stopped before compilation because `go` is not installed, so a fresh geas binary could not be built. Checked-in SHA-256 checksums do match pinned `checksums.txt`.

The working EIP pin is `lfglabs-dev/EIPs@b759aae809235802e23df47adeea50a1e6a7befb` (PR [ethereum/EIPs#12120](https://github.com/ethereum/EIPs/pull/12120), stacked on #11869 `ca8dfe92`). The previous map pin was PR 12057 `ab06dfac` — superseded. Consensus pin remains `53a9d0ce366f665eb682102f67d9f722fb260506`. Executed EVM semantics for the Lean traces is EVMYulLean `f7e4ee0dc8f8d5265ce822a937ab5be771f182e9` (the older `evm-semantics@601183cb` pin is planning-only). Runtime target fork in both `.eas` files is Prague.

## Exact bytes and hashes

### Deposit runtime

- Path: `evidence/sys-asm/builder_deposits/main.hex`
- Byte length: `628`
- Keccak-256 of decoded bytes: `0x1dd29c1e0dbc3ab670d229dbd3438003ec9015c1df9058beeb64ff301b60b98d`
- Exact hex bytes:

```text
3373fffffffffffffffffffffffffffffffffffffffe1461011c575f54807fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff146102705760015460088111605257506058565b60089003015b601190600182026001905f5b5f821115607f57810190830284830290049160010191906064565b90939004925050503660b814609f57366102705734610270575f5260205ff35b8034106102705760383567ffffffffffffffff1680633b9aca001161027057633b9aca00029034031061027057600154600101600155600354806006026004015f358155600101602035815560010160403581556001016060358155600101608035815560010160a035905560b85f5f3760b85fa0600101600355005b60035460025480820380604011610131575060405b5f5b8181146101d7578281016006026004018160b8028154815260200181600101548152602001816002015480825260401c67ffffffffffffffff16816010018160381c81600701538160301c81600601538160281c81600501538160201c81600401538160181c81600301538160101c81600201538160081c816001015353602001816003015481526020018160040154815260200190600501549052600101610133565b91018092146101e957906002556101f4565b90505f6002555f6003555b36610242575f54600154817fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff1461023057600882820111610238575b50505f610264565b0160089003610264565b7fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff5b5f555f60015560b8025ff35b5f5ffd
```

### Deposit constructor

- Path: `evidence/sys-asm/builder_deposits/ctor.hex`
- Byte length: `638`
- Keccak-256 of decoded bytes: `0x28fea4efa57c16b7f3b97372eda9c84ac0941263c121571027957d783017f9fd`
- Exact hex bytes:

```text
61027480600a5f395ff33373fffffffffffffffffffffffffffffffffffffffe1461011c575f54807fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff146102705760015460088111605257506058565b60089003015b601190600182026001905f5b5f821115607f57810190830284830290049160010191906064565b90939004925050503660b814609f57366102705734610270575f5260205ff35b8034106102705760383567ffffffffffffffff1680633b9aca001161027057633b9aca00029034031061027057600154600101600155600354806006026004015f358155600101602035815560010160403581556001016060358155600101608035815560010160a035905560b85f5f3760b85fa0600101600355005b60035460025480820380604011610131575060405b5f5b8181146101d7578281016006026004018160b8028154815260200181600101548152602001816002015480825260401c67ffffffffffffffff16816010018160381c81600701538160301c81600601538160281c81600501538160201c81600401538160181c81600301538160101c81600201538160081c816001015353602001816003015481526020018160040154815260200190600501549052600101610133565b91018092146101e957906002556101f4565b90505f6002555f6003555b36610242575f54600154817fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff1461023057600882820111610238575b50505f610264565b0160089003610264565b7fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff5b5f555f60015560b8025ff35b5f5ffd
```

### Exit runtime

- Path: `evidence/sys-asm/builder_exits/main.hex`
- Byte length: `458`
- Keccak-256 of decoded bytes: `0x90a0b24eb190d6c50f00f6f751dc4c2778658abf3631aceb80586c43f8bd9f2f`
- Exact hex bytes:

```text
3373fffffffffffffffffffffffffffffffffffffffe1460e1575f54807fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff146101c65760015460028111605157506057565b60029003015b601190600182026001905f5b5f821115607e57810190830284830290049160010191906063565b909390049250505036603014609e57366101c657346101c6575f5260205ff35b34106101c657600154600101600155600354806003026004013381556001015f35815560010160203590553360601b5f5260305f60143760445fa0600101600355005b6003546002548082038060101160f5575060105b5f5b81811461012d5782810160030260040181604402815460601b8152601401816001015481526020019060020154905260010160f7565b910180921461013f579060025561014a565b90505f6002555f6003555b36610198575f54600154817fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff146101865760028282011161018e575b50505f6101ba565b01600290036101ba565b7fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff5b5f555f6001556044025ff35b5f5ffd
```

### Exit constructor

- Path: `evidence/sys-asm/builder_exits/ctor.hex`
- Byte length: `503`
- Keccak-256 of decoded bytes: `0x7a6f1735761067dc2d2aad939590e0d78e2588abf983412ab6f20896a21125f1`
- Exact hex bytes:

```text
7fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff5f556101ca80602d5f395ff33373fffffffffffffffffffffffffffffffffffffffe1460e1575f54807fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff146101c65760015460028111605157506057565b60029003015b601190600182026001905f5b5f821115607e57810190830284830290049160010191906063565b909390049250505036603014609e57366101c657346101c6575f5260205ff35b34106101c657600154600101600155600354806003026004013381556001015f35815560010160203590553360601b5f5260305f60143760445fa0600101600355005b6003546002548082038060101160f5575060105b5f5b81811461012d5782810160030260040181604402815460601b8152601401816001015481526020019060020154905260010160f7565b910180921461013f579060025561014a565b90505f6002555f6003555b36610198575f54600154817fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff146101865760028282011161018e575b50505f6101ba565b01600290036101ba565b7fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff5b5f555f6001556044025ff35b5f5ffd
```

## Deployment identity

Specified addresses are deposit `0x0000bFF46984e3725691FA540a8C7589300D8282` and exit `0x000064D678505ad48F8cCb093BC65613800E8282`. Deployment transactions, sender addresses, nonces, signatures, and raw RLP are not present in the pinned EIP or sys-asm snapshot. Therefore CREATE addresses cannot be independently derived from these ctor bytes. Address-to-byte identity is **UNRESOLVED**, not assumed. The working EIP text (`b759aae8`) names the latch `INHIBITOR` and documents the constructor split: only the exit ctor writes it.

Constructor inspection proves the deposit ctor is runtime-copy-only, while the exit ctor first stores `2^256-1` at slot 0. Both constructors contain the exact runtime as their terminal embedded bytes and use `CODECOPY; RETURN`; F1's exact runtime-return target is therefore suitable, while "both initialize inhibitor" is false for this pin.

## Fork and queue configuration

| Item | Deposit | Exit |
| --- | --- | --- |
| Address | `0x0000bFF46984e3725691FA540a8C7589300D8282` | `0x000064D678505ad48F8cCb093BC65613800E8282` |
| Request type | draft `0x03` | draft `0x04` |
| Input / output record | 184 / 184 bytes | 48 / 68 bytes |
| Slots per item | 6 | 3 |
| Target / cap | 8 / 64 | 2 / 16 |
| Min fee / update fraction | 1 / 17 | 1 / 17 |
| Compiler target | Prague | Prague |
| Constructor inhibitor | **absent** | present |

Shared layout is slot 0 excess, 1 current-block count, 2 head, 3 tail, records from 4. The Rep relation must ignore slots outside active `[head,tail)`.

## Complete decoded opcode manifests

PUSH immediates are consumed as data and never decoded as opcodes. Distinct deposit opcodes:

`ADD, AND, CALLDATACOPY, CALLDATALOAD, CALLDATASIZE, CALLER, CALLVALUE, DIV, DUP1, DUP2, DUP3, DUP4, DUP5, EQ, GT, ISZERO, JUMP, JUMPDEST, JUMPI, LOG0, LT, MSTORE, MSTORE8, MUL, POP, PUSH0, PUSH1, PUSH2, PUSH20, PUSH32, PUSH4, PUSH8, RETURN, REVERT, SHR, SLOAD, SSTORE, STOP, SUB, SWAP1, SWAP2, SWAP3, SWAP4`

Distinct exit opcodes:

`ADD, CALLDATACOPY, CALLDATALOAD, CALLDATASIZE, CALLER, CALLVALUE, DIV, DUP1, DUP2, DUP3, DUP4, DUP5, EQ, GT, ISZERO, JUMP, JUMPDEST, JUMPI, LOG0, LT, MSTORE, MUL, POP, PUSH0, PUSH1, PUSH2, PUSH20, PUSH32, RETURN, REVERT, SHL, SLOAD, SSTORE, STOP, SUB, SWAP1, SWAP2, SWAP3, SWAP4`

### Deposit runtime, every instruction

| PC | Byte | Opcode | PUSH immediate |
| ---: | --- | --- | --- |
| 0 | 0x33 | `CALLER` | `-` |
| 1 | 0x73 | `PUSH20` | `fffffffffffffffffffffffffffffffffffffffe` |
| 22 | 0x14 | `EQ` | `-` |
| 23 | 0x61 | `PUSH2` | `011c` |
| 26 | 0x57 | `JUMPI` | `-` |
| 27 | 0x5f | `PUSH0` | `-` |
| 28 | 0x54 | `SLOAD` | `-` |
| 29 | 0x80 | `DUP1` | `-` |
| 30 | 0x7f | `PUSH32` | `ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff` |
| 63 | 0x14 | `EQ` | `-` |
| 64 | 0x61 | `PUSH2` | `0270` |
| 67 | 0x57 | `JUMPI` | `-` |
| 68 | 0x60 | `PUSH1` | `01` |
| 70 | 0x54 | `SLOAD` | `-` |
| 71 | 0x60 | `PUSH1` | `08` |
| 73 | 0x81 | `DUP2` | `-` |
| 74 | 0x11 | `GT` | `-` |
| 75 | 0x60 | `PUSH1` | `52` |
| 77 | 0x57 | `JUMPI` | `-` |
| 78 | 0x50 | `POP` | `-` |
| 79 | 0x60 | `PUSH1` | `58` |
| 81 | 0x56 | `JUMP` | `-` |
| 82 | 0x5b | `JUMPDEST` | `-` |
| 83 | 0x60 | `PUSH1` | `08` |
| 85 | 0x90 | `SWAP1` | `-` |
| 86 | 0x03 | `SUB` | `-` |
| 87 | 0x01 | `ADD` | `-` |
| 88 | 0x5b | `JUMPDEST` | `-` |
| 89 | 0x60 | `PUSH1` | `11` |
| 91 | 0x90 | `SWAP1` | `-` |
| 92 | 0x60 | `PUSH1` | `01` |
| 94 | 0x82 | `DUP3` | `-` |
| 95 | 0x02 | `MUL` | `-` |
| 96 | 0x60 | `PUSH1` | `01` |
| 98 | 0x90 | `SWAP1` | `-` |
| 99 | 0x5f | `PUSH0` | `-` |
| 100 | 0x5b | `JUMPDEST` | `-` |
| 101 | 0x5f | `PUSH0` | `-` |
| 102 | 0x82 | `DUP3` | `-` |
| 103 | 0x11 | `GT` | `-` |
| 104 | 0x15 | `ISZERO` | `-` |
| 105 | 0x60 | `PUSH1` | `7f` |
| 107 | 0x57 | `JUMPI` | `-` |
| 108 | 0x81 | `DUP2` | `-` |
| 109 | 0x01 | `ADD` | `-` |
| 110 | 0x90 | `SWAP1` | `-` |
| 111 | 0x83 | `DUP4` | `-` |
| 112 | 0x02 | `MUL` | `-` |
| 113 | 0x84 | `DUP5` | `-` |
| 114 | 0x83 | `DUP4` | `-` |
| 115 | 0x02 | `MUL` | `-` |
| 116 | 0x90 | `SWAP1` | `-` |
| 117 | 0x04 | `DIV` | `-` |
| 118 | 0x91 | `SWAP2` | `-` |
| 119 | 0x60 | `PUSH1` | `01` |
| 121 | 0x01 | `ADD` | `-` |
| 122 | 0x91 | `SWAP2` | `-` |
| 123 | 0x90 | `SWAP1` | `-` |
| 124 | 0x60 | `PUSH1` | `64` |
| 126 | 0x56 | `JUMP` | `-` |
| 127 | 0x5b | `JUMPDEST` | `-` |
| 128 | 0x90 | `SWAP1` | `-` |
| 129 | 0x93 | `SWAP4` | `-` |
| 130 | 0x90 | `SWAP1` | `-` |
| 131 | 0x04 | `DIV` | `-` |
| 132 | 0x92 | `SWAP3` | `-` |
| 133 | 0x50 | `POP` | `-` |
| 134 | 0x50 | `POP` | `-` |
| 135 | 0x50 | `POP` | `-` |
| 136 | 0x36 | `CALLDATASIZE` | `-` |
| 137 | 0x60 | `PUSH1` | `b8` |
| 139 | 0x14 | `EQ` | `-` |
| 140 | 0x60 | `PUSH1` | `9f` |
| 142 | 0x57 | `JUMPI` | `-` |
| 143 | 0x36 | `CALLDATASIZE` | `-` |
| 144 | 0x61 | `PUSH2` | `0270` |
| 147 | 0x57 | `JUMPI` | `-` |
| 148 | 0x34 | `CALLVALUE` | `-` |
| 149 | 0x61 | `PUSH2` | `0270` |
| 152 | 0x57 | `JUMPI` | `-` |
| 153 | 0x5f | `PUSH0` | `-` |
| 154 | 0x52 | `MSTORE` | `-` |
| 155 | 0x60 | `PUSH1` | `20` |
| 157 | 0x5f | `PUSH0` | `-` |
| 158 | 0xf3 | `RETURN` | `-` |
| 159 | 0x5b | `JUMPDEST` | `-` |
| 160 | 0x80 | `DUP1` | `-` |
| 161 | 0x34 | `CALLVALUE` | `-` |
| 162 | 0x10 | `LT` | `-` |
| 163 | 0x61 | `PUSH2` | `0270` |
| 166 | 0x57 | `JUMPI` | `-` |
| 167 | 0x60 | `PUSH1` | `38` |
| 169 | 0x35 | `CALLDATALOAD` | `-` |
| 170 | 0x67 | `PUSH8` | `ffffffffffffffff` |
| 179 | 0x16 | `AND` | `-` |
| 180 | 0x80 | `DUP1` | `-` |
| 181 | 0x63 | `PUSH4` | `3b9aca00` |
| 186 | 0x11 | `GT` | `-` |
| 187 | 0x61 | `PUSH2` | `0270` |
| 190 | 0x57 | `JUMPI` | `-` |
| 191 | 0x63 | `PUSH4` | `3b9aca00` |
| 196 | 0x02 | `MUL` | `-` |
| 197 | 0x90 | `SWAP1` | `-` |
| 198 | 0x34 | `CALLVALUE` | `-` |
| 199 | 0x03 | `SUB` | `-` |
| 200 | 0x10 | `LT` | `-` |
| 201 | 0x61 | `PUSH2` | `0270` |
| 204 | 0x57 | `JUMPI` | `-` |
| 205 | 0x60 | `PUSH1` | `01` |
| 207 | 0x54 | `SLOAD` | `-` |
| 208 | 0x60 | `PUSH1` | `01` |
| 210 | 0x01 | `ADD` | `-` |
| 211 | 0x60 | `PUSH1` | `01` |
| 213 | 0x55 | `SSTORE` | `-` |
| 214 | 0x60 | `PUSH1` | `03` |
| 216 | 0x54 | `SLOAD` | `-` |
| 217 | 0x80 | `DUP1` | `-` |
| 218 | 0x60 | `PUSH1` | `06` |
| 220 | 0x02 | `MUL` | `-` |
| 221 | 0x60 | `PUSH1` | `04` |
| 223 | 0x01 | `ADD` | `-` |
| 224 | 0x5f | `PUSH0` | `-` |
| 225 | 0x35 | `CALLDATALOAD` | `-` |
| 226 | 0x81 | `DUP2` | `-` |
| 227 | 0x55 | `SSTORE` | `-` |
| 228 | 0x60 | `PUSH1` | `01` |
| 230 | 0x01 | `ADD` | `-` |
| 231 | 0x60 | `PUSH1` | `20` |
| 233 | 0x35 | `CALLDATALOAD` | `-` |
| 234 | 0x81 | `DUP2` | `-` |
| 235 | 0x55 | `SSTORE` | `-` |
| 236 | 0x60 | `PUSH1` | `01` |
| 238 | 0x01 | `ADD` | `-` |
| 239 | 0x60 | `PUSH1` | `40` |
| 241 | 0x35 | `CALLDATALOAD` | `-` |
| 242 | 0x81 | `DUP2` | `-` |
| 243 | 0x55 | `SSTORE` | `-` |
| 244 | 0x60 | `PUSH1` | `01` |
| 246 | 0x01 | `ADD` | `-` |
| 247 | 0x60 | `PUSH1` | `60` |
| 249 | 0x35 | `CALLDATALOAD` | `-` |
| 250 | 0x81 | `DUP2` | `-` |
| 251 | 0x55 | `SSTORE` | `-` |
| 252 | 0x60 | `PUSH1` | `01` |
| 254 | 0x01 | `ADD` | `-` |
| 255 | 0x60 | `PUSH1` | `80` |
| 257 | 0x35 | `CALLDATALOAD` | `-` |
| 258 | 0x81 | `DUP2` | `-` |
| 259 | 0x55 | `SSTORE` | `-` |
| 260 | 0x60 | `PUSH1` | `01` |
| 262 | 0x01 | `ADD` | `-` |
| 263 | 0x60 | `PUSH1` | `a0` |
| 265 | 0x35 | `CALLDATALOAD` | `-` |
| 266 | 0x90 | `SWAP1` | `-` |
| 267 | 0x55 | `SSTORE` | `-` |
| 268 | 0x60 | `PUSH1` | `b8` |
| 270 | 0x5f | `PUSH0` | `-` |
| 271 | 0x5f | `PUSH0` | `-` |
| 272 | 0x37 | `CALLDATACOPY` | `-` |
| 273 | 0x60 | `PUSH1` | `b8` |
| 275 | 0x5f | `PUSH0` | `-` |
| 276 | 0xa0 | `LOG0` | `-` |
| 277 | 0x60 | `PUSH1` | `01` |
| 279 | 0x01 | `ADD` | `-` |
| 280 | 0x60 | `PUSH1` | `03` |
| 282 | 0x55 | `SSTORE` | `-` |
| 283 | 0x00 | `STOP` | `-` |
| 284 | 0x5b | `JUMPDEST` | `-` |
| 285 | 0x60 | `PUSH1` | `03` |
| 287 | 0x54 | `SLOAD` | `-` |
| 288 | 0x60 | `PUSH1` | `02` |
| 290 | 0x54 | `SLOAD` | `-` |
| 291 | 0x80 | `DUP1` | `-` |
| 292 | 0x82 | `DUP3` | `-` |
| 293 | 0x03 | `SUB` | `-` |
| 294 | 0x80 | `DUP1` | `-` |
| 295 | 0x60 | `PUSH1` | `40` |
| 297 | 0x11 | `GT` | `-` |
| 298 | 0x61 | `PUSH2` | `0131` |
| 301 | 0x57 | `JUMPI` | `-` |
| 302 | 0x50 | `POP` | `-` |
| 303 | 0x60 | `PUSH1` | `40` |
| 305 | 0x5b | `JUMPDEST` | `-` |
| 306 | 0x5f | `PUSH0` | `-` |
| 307 | 0x5b | `JUMPDEST` | `-` |
| 308 | 0x81 | `DUP2` | `-` |
| 309 | 0x81 | `DUP2` | `-` |
| 310 | 0x14 | `EQ` | `-` |
| 311 | 0x61 | `PUSH2` | `01d7` |
| 314 | 0x57 | `JUMPI` | `-` |
| 315 | 0x82 | `DUP3` | `-` |
| 316 | 0x81 | `DUP2` | `-` |
| 317 | 0x01 | `ADD` | `-` |
| 318 | 0x60 | `PUSH1` | `06` |
| 320 | 0x02 | `MUL` | `-` |
| 321 | 0x60 | `PUSH1` | `04` |
| 323 | 0x01 | `ADD` | `-` |
| 324 | 0x81 | `DUP2` | `-` |
| 325 | 0x60 | `PUSH1` | `b8` |
| 327 | 0x02 | `MUL` | `-` |
| 328 | 0x81 | `DUP2` | `-` |
| 329 | 0x54 | `SLOAD` | `-` |
| 330 | 0x81 | `DUP2` | `-` |
| 331 | 0x52 | `MSTORE` | `-` |
| 332 | 0x60 | `PUSH1` | `20` |
| 334 | 0x01 | `ADD` | `-` |
| 335 | 0x81 | `DUP2` | `-` |
| 336 | 0x60 | `PUSH1` | `01` |
| 338 | 0x01 | `ADD` | `-` |
| 339 | 0x54 | `SLOAD` | `-` |
| 340 | 0x81 | `DUP2` | `-` |
| 341 | 0x52 | `MSTORE` | `-` |
| 342 | 0x60 | `PUSH1` | `20` |
| 344 | 0x01 | `ADD` | `-` |
| 345 | 0x81 | `DUP2` | `-` |
| 346 | 0x60 | `PUSH1` | `02` |
| 348 | 0x01 | `ADD` | `-` |
| 349 | 0x54 | `SLOAD` | `-` |
| 350 | 0x80 | `DUP1` | `-` |
| 351 | 0x82 | `DUP3` | `-` |
| 352 | 0x52 | `MSTORE` | `-` |
| 353 | 0x60 | `PUSH1` | `40` |
| 355 | 0x1c | `SHR` | `-` |
| 356 | 0x67 | `PUSH8` | `ffffffffffffffff` |
| 365 | 0x16 | `AND` | `-` |
| 366 | 0x81 | `DUP2` | `-` |
| 367 | 0x60 | `PUSH1` | `10` |
| 369 | 0x01 | `ADD` | `-` |
| 370 | 0x81 | `DUP2` | `-` |
| 371 | 0x60 | `PUSH1` | `38` |
| 373 | 0x1c | `SHR` | `-` |
| 374 | 0x81 | `DUP2` | `-` |
| 375 | 0x60 | `PUSH1` | `07` |
| 377 | 0x01 | `ADD` | `-` |
| 378 | 0x53 | `MSTORE8` | `-` |
| 379 | 0x81 | `DUP2` | `-` |
| 380 | 0x60 | `PUSH1` | `30` |
| 382 | 0x1c | `SHR` | `-` |
| 383 | 0x81 | `DUP2` | `-` |
| 384 | 0x60 | `PUSH1` | `06` |
| 386 | 0x01 | `ADD` | `-` |
| 387 | 0x53 | `MSTORE8` | `-` |
| 388 | 0x81 | `DUP2` | `-` |
| 389 | 0x60 | `PUSH1` | `28` |
| 391 | 0x1c | `SHR` | `-` |
| 392 | 0x81 | `DUP2` | `-` |
| 393 | 0x60 | `PUSH1` | `05` |
| 395 | 0x01 | `ADD` | `-` |
| 396 | 0x53 | `MSTORE8` | `-` |
| 397 | 0x81 | `DUP2` | `-` |
| 398 | 0x60 | `PUSH1` | `20` |
| 400 | 0x1c | `SHR` | `-` |
| 401 | 0x81 | `DUP2` | `-` |
| 402 | 0x60 | `PUSH1` | `04` |
| 404 | 0x01 | `ADD` | `-` |
| 405 | 0x53 | `MSTORE8` | `-` |
| 406 | 0x81 | `DUP2` | `-` |
| 407 | 0x60 | `PUSH1` | `18` |
| 409 | 0x1c | `SHR` | `-` |
| 410 | 0x81 | `DUP2` | `-` |
| 411 | 0x60 | `PUSH1` | `03` |
| 413 | 0x01 | `ADD` | `-` |
| 414 | 0x53 | `MSTORE8` | `-` |
| 415 | 0x81 | `DUP2` | `-` |
| 416 | 0x60 | `PUSH1` | `10` |
| 418 | 0x1c | `SHR` | `-` |
| 419 | 0x81 | `DUP2` | `-` |
| 420 | 0x60 | `PUSH1` | `02` |
| 422 | 0x01 | `ADD` | `-` |
| 423 | 0x53 | `MSTORE8` | `-` |
| 424 | 0x81 | `DUP2` | `-` |
| 425 | 0x60 | `PUSH1` | `08` |
| 427 | 0x1c | `SHR` | `-` |
| 428 | 0x81 | `DUP2` | `-` |
| 429 | 0x60 | `PUSH1` | `01` |
| 431 | 0x01 | `ADD` | `-` |
| 432 | 0x53 | `MSTORE8` | `-` |
| 433 | 0x53 | `MSTORE8` | `-` |
| 434 | 0x60 | `PUSH1` | `20` |
| 436 | 0x01 | `ADD` | `-` |
| 437 | 0x81 | `DUP2` | `-` |
| 438 | 0x60 | `PUSH1` | `03` |
| 440 | 0x01 | `ADD` | `-` |
| 441 | 0x54 | `SLOAD` | `-` |
| 442 | 0x81 | `DUP2` | `-` |
| 443 | 0x52 | `MSTORE` | `-` |
| 444 | 0x60 | `PUSH1` | `20` |
| 446 | 0x01 | `ADD` | `-` |
| 447 | 0x81 | `DUP2` | `-` |
| 448 | 0x60 | `PUSH1` | `04` |
| 450 | 0x01 | `ADD` | `-` |
| 451 | 0x54 | `SLOAD` | `-` |
| 452 | 0x81 | `DUP2` | `-` |
| 453 | 0x52 | `MSTORE` | `-` |
| 454 | 0x60 | `PUSH1` | `20` |
| 456 | 0x01 | `ADD` | `-` |
| 457 | 0x90 | `SWAP1` | `-` |
| 458 | 0x60 | `PUSH1` | `05` |
| 460 | 0x01 | `ADD` | `-` |
| 461 | 0x54 | `SLOAD` | `-` |
| 462 | 0x90 | `SWAP1` | `-` |
| 463 | 0x52 | `MSTORE` | `-` |
| 464 | 0x60 | `PUSH1` | `01` |
| 466 | 0x01 | `ADD` | `-` |
| 467 | 0x61 | `PUSH2` | `0133` |
| 470 | 0x56 | `JUMP` | `-` |
| 471 | 0x5b | `JUMPDEST` | `-` |
| 472 | 0x91 | `SWAP2` | `-` |
| 473 | 0x01 | `ADD` | `-` |
| 474 | 0x80 | `DUP1` | `-` |
| 475 | 0x92 | `SWAP3` | `-` |
| 476 | 0x14 | `EQ` | `-` |
| 477 | 0x61 | `PUSH2` | `01e9` |
| 480 | 0x57 | `JUMPI` | `-` |
| 481 | 0x90 | `SWAP1` | `-` |
| 482 | 0x60 | `PUSH1` | `02` |
| 484 | 0x55 | `SSTORE` | `-` |
| 485 | 0x61 | `PUSH2` | `01f4` |
| 488 | 0x56 | `JUMP` | `-` |
| 489 | 0x5b | `JUMPDEST` | `-` |
| 490 | 0x90 | `SWAP1` | `-` |
| 491 | 0x50 | `POP` | `-` |
| 492 | 0x5f | `PUSH0` | `-` |
| 493 | 0x60 | `PUSH1` | `02` |
| 495 | 0x55 | `SSTORE` | `-` |
| 496 | 0x5f | `PUSH0` | `-` |
| 497 | 0x60 | `PUSH1` | `03` |
| 499 | 0x55 | `SSTORE` | `-` |
| 500 | 0x5b | `JUMPDEST` | `-` |
| 501 | 0x36 | `CALLDATASIZE` | `-` |
| 502 | 0x61 | `PUSH2` | `0242` |
| 505 | 0x57 | `JUMPI` | `-` |
| 506 | 0x5f | `PUSH0` | `-` |
| 507 | 0x54 | `SLOAD` | `-` |
| 508 | 0x60 | `PUSH1` | `01` |
| 510 | 0x54 | `SLOAD` | `-` |
| 511 | 0x81 | `DUP2` | `-` |
| 512 | 0x7f | `PUSH32` | `ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff` |
| 545 | 0x14 | `EQ` | `-` |
| 546 | 0x61 | `PUSH2` | `0230` |
| 549 | 0x57 | `JUMPI` | `-` |
| 550 | 0x60 | `PUSH1` | `08` |
| 552 | 0x82 | `DUP3` | `-` |
| 553 | 0x82 | `DUP3` | `-` |
| 554 | 0x01 | `ADD` | `-` |
| 555 | 0x11 | `GT` | `-` |
| 556 | 0x61 | `PUSH2` | `0238` |
| 559 | 0x57 | `JUMPI` | `-` |
| 560 | 0x5b | `JUMPDEST` | `-` |
| 561 | 0x50 | `POP` | `-` |
| 562 | 0x50 | `POP` | `-` |
| 563 | 0x5f | `PUSH0` | `-` |
| 564 | 0x61 | `PUSH2` | `0264` |
| 567 | 0x56 | `JUMP` | `-` |
| 568 | 0x5b | `JUMPDEST` | `-` |
| 569 | 0x01 | `ADD` | `-` |
| 570 | 0x60 | `PUSH1` | `08` |
| 572 | 0x90 | `SWAP1` | `-` |
| 573 | 0x03 | `SUB` | `-` |
| 574 | 0x61 | `PUSH2` | `0264` |
| 577 | 0x56 | `JUMP` | `-` |
| 578 | 0x5b | `JUMPDEST` | `-` |
| 579 | 0x7f | `PUSH32` | `ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff` |
| 612 | 0x5b | `JUMPDEST` | `-` |
| 613 | 0x5f | `PUSH0` | `-` |
| 614 | 0x55 | `SSTORE` | `-` |
| 615 | 0x5f | `PUSH0` | `-` |
| 616 | 0x60 | `PUSH1` | `01` |
| 618 | 0x55 | `SSTORE` | `-` |
| 619 | 0x60 | `PUSH1` | `b8` |
| 621 | 0x02 | `MUL` | `-` |
| 622 | 0x5f | `PUSH0` | `-` |
| 623 | 0xf3 | `RETURN` | `-` |
| 624 | 0x5b | `JUMPDEST` | `-` |
| 625 | 0x5f | `PUSH0` | `-` |
| 626 | 0x5f | `PUSH0` | `-` |
| 627 | 0xfd | `REVERT` | `-` |

### Exit runtime, every instruction

| PC | Byte | Opcode | PUSH immediate |
| ---: | --- | --- | --- |
| 0 | 0x33 | `CALLER` | `-` |
| 1 | 0x73 | `PUSH20` | `fffffffffffffffffffffffffffffffffffffffe` |
| 22 | 0x14 | `EQ` | `-` |
| 23 | 0x60 | `PUSH1` | `e1` |
| 25 | 0x57 | `JUMPI` | `-` |
| 26 | 0x5f | `PUSH0` | `-` |
| 27 | 0x54 | `SLOAD` | `-` |
| 28 | 0x80 | `DUP1` | `-` |
| 29 | 0x7f | `PUSH32` | `ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff` |
| 62 | 0x14 | `EQ` | `-` |
| 63 | 0x61 | `PUSH2` | `01c6` |
| 66 | 0x57 | `JUMPI` | `-` |
| 67 | 0x60 | `PUSH1` | `01` |
| 69 | 0x54 | `SLOAD` | `-` |
| 70 | 0x60 | `PUSH1` | `02` |
| 72 | 0x81 | `DUP2` | `-` |
| 73 | 0x11 | `GT` | `-` |
| 74 | 0x60 | `PUSH1` | `51` |
| 76 | 0x57 | `JUMPI` | `-` |
| 77 | 0x50 | `POP` | `-` |
| 78 | 0x60 | `PUSH1` | `57` |
| 80 | 0x56 | `JUMP` | `-` |
| 81 | 0x5b | `JUMPDEST` | `-` |
| 82 | 0x60 | `PUSH1` | `02` |
| 84 | 0x90 | `SWAP1` | `-` |
| 85 | 0x03 | `SUB` | `-` |
| 86 | 0x01 | `ADD` | `-` |
| 87 | 0x5b | `JUMPDEST` | `-` |
| 88 | 0x60 | `PUSH1` | `11` |
| 90 | 0x90 | `SWAP1` | `-` |
| 91 | 0x60 | `PUSH1` | `01` |
| 93 | 0x82 | `DUP3` | `-` |
| 94 | 0x02 | `MUL` | `-` |
| 95 | 0x60 | `PUSH1` | `01` |
| 97 | 0x90 | `SWAP1` | `-` |
| 98 | 0x5f | `PUSH0` | `-` |
| 99 | 0x5b | `JUMPDEST` | `-` |
| 100 | 0x5f | `PUSH0` | `-` |
| 101 | 0x82 | `DUP3` | `-` |
| 102 | 0x11 | `GT` | `-` |
| 103 | 0x15 | `ISZERO` | `-` |
| 104 | 0x60 | `PUSH1` | `7e` |
| 106 | 0x57 | `JUMPI` | `-` |
| 107 | 0x81 | `DUP2` | `-` |
| 108 | 0x01 | `ADD` | `-` |
| 109 | 0x90 | `SWAP1` | `-` |
| 110 | 0x83 | `DUP4` | `-` |
| 111 | 0x02 | `MUL` | `-` |
| 112 | 0x84 | `DUP5` | `-` |
| 113 | 0x83 | `DUP4` | `-` |
| 114 | 0x02 | `MUL` | `-` |
| 115 | 0x90 | `SWAP1` | `-` |
| 116 | 0x04 | `DIV` | `-` |
| 117 | 0x91 | `SWAP2` | `-` |
| 118 | 0x60 | `PUSH1` | `01` |
| 120 | 0x01 | `ADD` | `-` |
| 121 | 0x91 | `SWAP2` | `-` |
| 122 | 0x90 | `SWAP1` | `-` |
| 123 | 0x60 | `PUSH1` | `63` |
| 125 | 0x56 | `JUMP` | `-` |
| 126 | 0x5b | `JUMPDEST` | `-` |
| 127 | 0x90 | `SWAP1` | `-` |
| 128 | 0x93 | `SWAP4` | `-` |
| 129 | 0x90 | `SWAP1` | `-` |
| 130 | 0x04 | `DIV` | `-` |
| 131 | 0x92 | `SWAP3` | `-` |
| 132 | 0x50 | `POP` | `-` |
| 133 | 0x50 | `POP` | `-` |
| 134 | 0x50 | `POP` | `-` |
| 135 | 0x36 | `CALLDATASIZE` | `-` |
| 136 | 0x60 | `PUSH1` | `30` |
| 138 | 0x14 | `EQ` | `-` |
| 139 | 0x60 | `PUSH1` | `9e` |
| 141 | 0x57 | `JUMPI` | `-` |
| 142 | 0x36 | `CALLDATASIZE` | `-` |
| 143 | 0x61 | `PUSH2` | `01c6` |
| 146 | 0x57 | `JUMPI` | `-` |
| 147 | 0x34 | `CALLVALUE` | `-` |
| 148 | 0x61 | `PUSH2` | `01c6` |
| 151 | 0x57 | `JUMPI` | `-` |
| 152 | 0x5f | `PUSH0` | `-` |
| 153 | 0x52 | `MSTORE` | `-` |
| 154 | 0x60 | `PUSH1` | `20` |
| 156 | 0x5f | `PUSH0` | `-` |
| 157 | 0xf3 | `RETURN` | `-` |
| 158 | 0x5b | `JUMPDEST` | `-` |
| 159 | 0x34 | `CALLVALUE` | `-` |
| 160 | 0x10 | `LT` | `-` |
| 161 | 0x61 | `PUSH2` | `01c6` |
| 164 | 0x57 | `JUMPI` | `-` |
| 165 | 0x60 | `PUSH1` | `01` |
| 167 | 0x54 | `SLOAD` | `-` |
| 168 | 0x60 | `PUSH1` | `01` |
| 170 | 0x01 | `ADD` | `-` |
| 171 | 0x60 | `PUSH1` | `01` |
| 173 | 0x55 | `SSTORE` | `-` |
| 174 | 0x60 | `PUSH1` | `03` |
| 176 | 0x54 | `SLOAD` | `-` |
| 177 | 0x80 | `DUP1` | `-` |
| 178 | 0x60 | `PUSH1` | `03` |
| 180 | 0x02 | `MUL` | `-` |
| 181 | 0x60 | `PUSH1` | `04` |
| 183 | 0x01 | `ADD` | `-` |
| 184 | 0x33 | `CALLER` | `-` |
| 185 | 0x81 | `DUP2` | `-` |
| 186 | 0x55 | `SSTORE` | `-` |
| 187 | 0x60 | `PUSH1` | `01` |
| 189 | 0x01 | `ADD` | `-` |
| 190 | 0x5f | `PUSH0` | `-` |
| 191 | 0x35 | `CALLDATALOAD` | `-` |
| 192 | 0x81 | `DUP2` | `-` |
| 193 | 0x55 | `SSTORE` | `-` |
| 194 | 0x60 | `PUSH1` | `01` |
| 196 | 0x01 | `ADD` | `-` |
| 197 | 0x60 | `PUSH1` | `20` |
| 199 | 0x35 | `CALLDATALOAD` | `-` |
| 200 | 0x90 | `SWAP1` | `-` |
| 201 | 0x55 | `SSTORE` | `-` |
| 202 | 0x33 | `CALLER` | `-` |
| 203 | 0x60 | `PUSH1` | `60` |
| 205 | 0x1b | `SHL` | `-` |
| 206 | 0x5f | `PUSH0` | `-` |
| 207 | 0x52 | `MSTORE` | `-` |
| 208 | 0x60 | `PUSH1` | `30` |
| 210 | 0x5f | `PUSH0` | `-` |
| 211 | 0x60 | `PUSH1` | `14` |
| 213 | 0x37 | `CALLDATACOPY` | `-` |
| 214 | 0x60 | `PUSH1` | `44` |
| 216 | 0x5f | `PUSH0` | `-` |
| 217 | 0xa0 | `LOG0` | `-` |
| 218 | 0x60 | `PUSH1` | `01` |
| 220 | 0x01 | `ADD` | `-` |
| 221 | 0x60 | `PUSH1` | `03` |
| 223 | 0x55 | `SSTORE` | `-` |
| 224 | 0x00 | `STOP` | `-` |
| 225 | 0x5b | `JUMPDEST` | `-` |
| 226 | 0x60 | `PUSH1` | `03` |
| 228 | 0x54 | `SLOAD` | `-` |
| 229 | 0x60 | `PUSH1` | `02` |
| 231 | 0x54 | `SLOAD` | `-` |
| 232 | 0x80 | `DUP1` | `-` |
| 233 | 0x82 | `DUP3` | `-` |
| 234 | 0x03 | `SUB` | `-` |
| 235 | 0x80 | `DUP1` | `-` |
| 236 | 0x60 | `PUSH1` | `10` |
| 238 | 0x11 | `GT` | `-` |
| 239 | 0x60 | `PUSH1` | `f5` |
| 241 | 0x57 | `JUMPI` | `-` |
| 242 | 0x50 | `POP` | `-` |
| 243 | 0x60 | `PUSH1` | `10` |
| 245 | 0x5b | `JUMPDEST` | `-` |
| 246 | 0x5f | `PUSH0` | `-` |
| 247 | 0x5b | `JUMPDEST` | `-` |
| 248 | 0x81 | `DUP2` | `-` |
| 249 | 0x81 | `DUP2` | `-` |
| 250 | 0x14 | `EQ` | `-` |
| 251 | 0x61 | `PUSH2` | `012d` |
| 254 | 0x57 | `JUMPI` | `-` |
| 255 | 0x82 | `DUP3` | `-` |
| 256 | 0x81 | `DUP2` | `-` |
| 257 | 0x01 | `ADD` | `-` |
| 258 | 0x60 | `PUSH1` | `03` |
| 260 | 0x02 | `MUL` | `-` |
| 261 | 0x60 | `PUSH1` | `04` |
| 263 | 0x01 | `ADD` | `-` |
| 264 | 0x81 | `DUP2` | `-` |
| 265 | 0x60 | `PUSH1` | `44` |
| 267 | 0x02 | `MUL` | `-` |
| 268 | 0x81 | `DUP2` | `-` |
| 269 | 0x54 | `SLOAD` | `-` |
| 270 | 0x60 | `PUSH1` | `60` |
| 272 | 0x1b | `SHL` | `-` |
| 273 | 0x81 | `DUP2` | `-` |
| 274 | 0x52 | `MSTORE` | `-` |
| 275 | 0x60 | `PUSH1` | `14` |
| 277 | 0x01 | `ADD` | `-` |
| 278 | 0x81 | `DUP2` | `-` |
| 279 | 0x60 | `PUSH1` | `01` |
| 281 | 0x01 | `ADD` | `-` |
| 282 | 0x54 | `SLOAD` | `-` |
| 283 | 0x81 | `DUP2` | `-` |
| 284 | 0x52 | `MSTORE` | `-` |
| 285 | 0x60 | `PUSH1` | `20` |
| 287 | 0x01 | `ADD` | `-` |
| 288 | 0x90 | `SWAP1` | `-` |
| 289 | 0x60 | `PUSH1` | `02` |
| 291 | 0x01 | `ADD` | `-` |
| 292 | 0x54 | `SLOAD` | `-` |
| 293 | 0x90 | `SWAP1` | `-` |
| 294 | 0x52 | `MSTORE` | `-` |
| 295 | 0x60 | `PUSH1` | `01` |
| 297 | 0x01 | `ADD` | `-` |
| 298 | 0x60 | `PUSH1` | `f7` |
| 300 | 0x56 | `JUMP` | `-` |
| 301 | 0x5b | `JUMPDEST` | `-` |
| 302 | 0x91 | `SWAP2` | `-` |
| 303 | 0x01 | `ADD` | `-` |
| 304 | 0x80 | `DUP1` | `-` |
| 305 | 0x92 | `SWAP3` | `-` |
| 306 | 0x14 | `EQ` | `-` |
| 307 | 0x61 | `PUSH2` | `013f` |
| 310 | 0x57 | `JUMPI` | `-` |
| 311 | 0x90 | `SWAP1` | `-` |
| 312 | 0x60 | `PUSH1` | `02` |
| 314 | 0x55 | `SSTORE` | `-` |
| 315 | 0x61 | `PUSH2` | `014a` |
| 318 | 0x56 | `JUMP` | `-` |
| 319 | 0x5b | `JUMPDEST` | `-` |
| 320 | 0x90 | `SWAP1` | `-` |
| 321 | 0x50 | `POP` | `-` |
| 322 | 0x5f | `PUSH0` | `-` |
| 323 | 0x60 | `PUSH1` | `02` |
| 325 | 0x55 | `SSTORE` | `-` |
| 326 | 0x5f | `PUSH0` | `-` |
| 327 | 0x60 | `PUSH1` | `03` |
| 329 | 0x55 | `SSTORE` | `-` |
| 330 | 0x5b | `JUMPDEST` | `-` |
| 331 | 0x36 | `CALLDATASIZE` | `-` |
| 332 | 0x61 | `PUSH2` | `0198` |
| 335 | 0x57 | `JUMPI` | `-` |
| 336 | 0x5f | `PUSH0` | `-` |
| 337 | 0x54 | `SLOAD` | `-` |
| 338 | 0x60 | `PUSH1` | `01` |
| 340 | 0x54 | `SLOAD` | `-` |
| 341 | 0x81 | `DUP2` | `-` |
| 342 | 0x7f | `PUSH32` | `ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff` |
| 375 | 0x14 | `EQ` | `-` |
| 376 | 0x61 | `PUSH2` | `0186` |
| 379 | 0x57 | `JUMPI` | `-` |
| 380 | 0x60 | `PUSH1` | `02` |
| 382 | 0x82 | `DUP3` | `-` |
| 383 | 0x82 | `DUP3` | `-` |
| 384 | 0x01 | `ADD` | `-` |
| 385 | 0x11 | `GT` | `-` |
| 386 | 0x61 | `PUSH2` | `018e` |
| 389 | 0x57 | `JUMPI` | `-` |
| 390 | 0x5b | `JUMPDEST` | `-` |
| 391 | 0x50 | `POP` | `-` |
| 392 | 0x50 | `POP` | `-` |
| 393 | 0x5f | `PUSH0` | `-` |
| 394 | 0x61 | `PUSH2` | `01ba` |
| 397 | 0x56 | `JUMP` | `-` |
| 398 | 0x5b | `JUMPDEST` | `-` |
| 399 | 0x01 | `ADD` | `-` |
| 400 | 0x60 | `PUSH1` | `02` |
| 402 | 0x90 | `SWAP1` | `-` |
| 403 | 0x03 | `SUB` | `-` |
| 404 | 0x61 | `PUSH2` | `01ba` |
| 407 | 0x56 | `JUMP` | `-` |
| 408 | 0x5b | `JUMPDEST` | `-` |
| 409 | 0x7f | `PUSH32` | `ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff` |
| 442 | 0x5b | `JUMPDEST` | `-` |
| 443 | 0x5f | `PUSH0` | `-` |
| 444 | 0x55 | `SSTORE` | `-` |
| 445 | 0x5f | `PUSH0` | `-` |
| 446 | 0x60 | `PUSH1` | `01` |
| 448 | 0x55 | `SSTORE` | `-` |
| 449 | 0x60 | `PUSH1` | `44` |
| 451 | 0x02 | `MUL` | `-` |
| 452 | 0x5f | `PUSH0` | `-` |
| 453 | 0xf3 | `RETURN` | `-` |
| 454 | 0x5b | `JUMPDEST` | `-` |
| 455 | 0x5f | `PUSH0` | `-` |
| 456 | 0x5f | `PUSH0` | `-` |
| 457 | 0xfd | `REVERT` | `-` |

## Semantic coverage and axiom footprint

All decoded operations map through pinned `EvmSemantics/EVM/Decode.lean` to relational constructors in `Step.lean`; executable helpers live in `StepF.lean`, soundness in `Equiv.lean`, completeness/determinism in `StepDeterminism.lean`, and per-op completeness in `StepComplete/*`. Relevant families are arithmetic (`ADD MUL SUB DIV`), comparisons/bitwise (`LT GT EQ ISZERO AND SHL SHR`), environment/calldata (`CALLER CALLVALUE CALLDATALOAD CALLDATASIZE CALLDATACOPY CODECOPY`), memory/storage (`MSTORE MSTORE8 SLOAD SSTORE`), flow/stack (`STOP POP PUSH0/PUSHn DUPn SWAPn JUMP JUMPI JUMPDEST`), `LOG0`, `RETURN`, and `REVERT`.

Expected upstream correspondence footprint is exactly the checked-in guard output `[propext, Classical.choice, Quot.sound]`. No project theorem exists yet, so no project `#print axioms` result is claimed. Crypto FFI is not exercised by this runtime subset. Full Prague conformance was not run; static opcode coverage alone does not establish fork-rule conformance. Gas/termination remains EIP8282-P7 with explicit enough-gas assumptions and loop variant `count-i`.
