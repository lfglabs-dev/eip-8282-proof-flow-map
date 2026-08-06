import { chromium } from "playwright";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { keccak256 } from "ethereum-cryptography/keccak.js";
import { disassemble } from "./disassemble.mjs";

const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),"..");
const html=fs.readFileSync(path.join(root,"diagram","index.html"),"utf8");
if (/<(?:script|link)[^>]+(?:src|href)=["']https?:/i.test(html)) throw Error("external runtime dependency");
if ((html.match(/class="edge"/g)||[]).length !== (html.match(/class="edge"[^>]*data-source=/g)||[]).length) throw Error("edge without provenance");
if ((html.match(/class="node /g)||[]).length !== (html.match(/<g\s+class="node [\s\S]*?<title>[\s\S]*?<\/title>/g)||[]).length) throw Error("node without tooltip");

const artifacts=[
 ["builder_deposits/main.hex","1dd29c1e0dbc3ab670d229dbd3438003ec9015c1df9058beeb64ff301b60b98d"],
 ["builder_deposits/ctor.hex","28fea4efa57c16b7f3b97372eda9c84ac0941263c121571027957d783017f9fd"],
 ["builder_exits/main.hex","90a0b24eb190d6c50f00f6f751dc4c2778658abf3631aceb80586c43f8bd9f2f"],
 ["builder_exits/ctor.hex","7a6f1735761067dc2d2aad939590e0d78e2588abf983412ab6f20896a21125f1"]
];
for(const [rel,want] of artifacts){
 const hex=fs.readFileSync(path.join(root,"evidence/sys-asm",rel),"utf8").trim();
 const got=Buffer.from(keccak256(Buffer.from(hex,"hex"))).toString("hex");
 if(got!==want) throw Error(`${rel} keccak`);
 const unknown=disassemble(hex).opcodes.filter(x=>x.startsWith("UNKNOWN"));
 if(unknown.length) throw Error(`${rel} unknown opcodes: ${unknown}`);
}
for(const family of ["builder_deposits","builder_exits"]){
 const runtime=fs.readFileSync(path.join(root,"evidence/sys-asm",family,"main.hex"),"utf8").trim();
 const ctor=fs.readFileSync(path.join(root,"evidence/sys-asm",family,"ctor.hex"),"utf8").trim();
 if(!ctor.endsWith(runtime)) throw Error(`${family} ctor does not embed exact runtime`);
}
if (!process.env.ALLOW_STATIC_VERIFY) {
const browser=await chromium.launch({headless:true,executablePath:process.env.CHROME_PATH||"/usr/bin/google-chrome"});
const page=await browser.newPage({viewport:{width:1280,height:900}});
await page.goto(pathToFileURL(path.join(root,"diagram","index.html")).href);
await page.waitForFunction(()=>window.__mapReady===true);
for(let i=1;i<=6;i++){
  await page.click("#reset"); await page.click(`#flow-f${i}`);
  if(await page.getAttribute(`#flow-f${i}`,"aria-pressed")!=="true") throw Error(`f${i} state`);
}
await page.click("#reset"); await page.click("#flow-f1"); await page.click("#flow-f3");
if(await page.getAttribute("#flow-f1","aria-pressed")!=="true"||await page.getAttribute("#flow-f3","aria-pressed")!=="true") throw Error("multi-select");
await page.click("#all");
for(let i=1;i<=6;i++) if(await page.getAttribute(`#flow-f${i}`,"aria-pressed")!=="true") throw Error("all");
await page.click("#reset");
for(let i=1;i<=6;i++) if(await page.getAttribute(`#flow-f${i}`,"aria-pressed")!=="false") throw Error("reset");
if(await page.locator("#fullscreen").count()!==1) throw Error("fullscreen");
const svgPage=await browser.newPage();
await svgPage.goto(pathToFileURL(path.join(root,"diagram","exports","eip-8282-map-all.svg")).href);
if(await svgPage.evaluate(()=>document.documentElement.localName)!=="svg") throw Error("standalone SVG parse");
await svgPage.close();
await browser.close();
} else {
  for(let i=1;i<=6;i++){
    if(!html.includes(`id="flow-f${i}"`)||!html.includes(`data-flow="f${i}"`)) throw Error(`f${i} control`);
  }
  for(const id of ["all","reset","fullscreen","export-svg","export-png"]){
    if(!html.includes(`id="${id}"`)) throw Error(`${id} control`);
  }
  console.log("browser interaction checks skipped: static fallback requested");
}

for(const file of ["eip-8282-map-all.png",...Array.from({length:6},(_,i)=>`f${i+1}.png`)]){
 const b=fs.readFileSync(path.join(root,"diagram","exports",file));
 if(b.subarray(0,8).toString("hex")!=="89504e470d0a1a0a") throw Error(`${file} signature`);
 const w=b.readUInt32BE(16),h=b.readUInt32BE(20);
 if(w<1000||h<600) throw Error(`${file} dimensions ${w}x${h}`);
 console.log(`${file}: PNG ${w}x${h}`);
}
const svg=fs.readFileSync(path.join(root,"diagram","exports","eip-8282-map-all.svg"),"utf8");
if(!svg.startsWith("<svg")||!svg.includes("</svg>")) throw Error("SVG parse shape");
console.log("interactive controls, offline dependency check, PNGs, and SVG: OK");
