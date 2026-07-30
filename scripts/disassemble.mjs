import fs from "node:fs";

const names = {
  0x00:"STOP",0x01:"ADD",0x02:"MUL",0x03:"SUB",0x04:"DIV",0x10:"LT",0x11:"GT",
  0x14:"EQ",0x15:"ISZERO",0x16:"AND",0x17:"OR",0x18:"XOR",0x19:"NOT",0x1b:"SHL",
  0x1c:"SHR",0x33:"CALLER",0x34:"CALLVALUE",0x35:"CALLDATALOAD",
  0x36:"CALLDATASIZE",0x37:"CALLDATACOPY",0x38:"CODESIZE",0x39:"CODECOPY",
  0x50:"POP",0x51:"MLOAD",0x52:"MSTORE",0x53:"MSTORE8",0x54:"SLOAD",0x55:"SSTORE",
  0x56:"JUMP",0x57:"JUMPI",0x58:"PC",0x5f:"PUSH0",0x5b:"JUMPDEST",0xa0:"LOG0",
  0xf3:"RETURN",0xfd:"REVERT"
};
for (let i=1;i<=32;i++) names[0x5f+i]=`PUSH${i}`;
for (let i=1;i<=16;i++) names[0x7f+i]=`DUP${i}`;
for (let i=1;i<=16;i++) names[0x8f+i]=`SWAP${i}`;

export function disassemble(hex) {
  const bytes = Buffer.from(hex.trim(), "hex");
  const rows = [], set = new Set();
  for (let pc=0; pc<bytes.length;) {
    const at=pc, op=bytes[pc++], name=names[op] ?? `UNKNOWN_0x${op.toString(16).padStart(2,"0")}`;
    let immediate="";
    if (op>=0x60 && op<=0x7f) {
      const n=op-0x5f;
      immediate=bytes.subarray(pc,pc+n).toString("hex");
      pc+=n;
    }
    rows.push({pc:at,byte:`0x${op.toString(16).padStart(2,"0")}`,name,immediate});
    set.add(name);
  }
  return {rows, opcodes:[...set].sort(), byteLength:bytes.length};
}

if (process.argv[1]?.endsWith("disassemble.mjs") && process.argv[2]) {
  const result=disassemble(fs.readFileSync(process.argv[2],"utf8"));
  console.log(JSON.stringify(result,null,2));
}
