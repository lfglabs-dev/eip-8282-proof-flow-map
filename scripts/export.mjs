import { chromium } from "playwright";
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath, pathToFileURL } from "node:url";

const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),"..");
const out=path.join(root,"diagram","exports");
fs.mkdirSync(out,{recursive:true});
let browser;
try {
browser=await chromium.launch({headless:true,executablePath:process.env.CHROME_PATH||"/usr/bin/google-chrome"});
const page=await browser.newPage({viewport:{width:1600,height:1000},deviceScaleFactor:1});
await page.goto(pathToFileURL(path.join(root,"diagram","index.html")).href);
await page.waitForFunction(()=>window.__mapReady===true);

async function saveDownload(selector,file) {
  const downloadPromise=page.waitForEvent("download");
  await page.click(selector);
  const download=await downloadPromise;
  await download.saveAs(path.join(out,file));
}

await page.click("#reset"); // neutral structural view: nothing selected, no dimming or highlight
await saveDownload("#export-svg","eip-8282-map-all.svg");
await saveDownload("#export-png","eip-8282-map-all.png");
for (let i=1;i<=6;i++) {
  await page.click("#reset");
  await page.click(`#flow-f${i}`);
  await saveDownload("#export-png",`f${i}.png`);
}
await browser.close();
} catch (error) {
  if (browser) await browser.close();
  if (!process.env.ALLOW_STATIC_EXPORT) throw error;
  const html=fs.readFileSync(path.join(root,"diagram","index.html"),"utf8");
  const style=html.match(/<style>([\s\S]*?)<\/style>/)?.[1];
  const base=html.match(/<svg\b[\s\S]*?<\/svg>/)?.[0];
  if (!style || !base) throw Error("cannot extract inline SVG");
  const render=(flow,file)=>{
    let svg=base
      .replaceAll("&middot;","·")
      .replaceAll("&rarr;","→")
      .replaceAll("&larr;","←")
      .replaceAll("&nbsp;"," ");
    if (!/<svg\b[^>]*\bxmlns=/.test(svg)) svg=svg.replace(/<svg\b/,`<svg xmlns="http://www.w3.org/2000/svg"`);
    svg=svg.replace(/(<svg\b[^>]*>)/,`$1<style>${style}</style>`);
    if (flow) {
      svg=svg.replace(/(<svg\b[^>]*class=")([^"]*)"/,`$1$2 filtered"`);
      if (!/<svg\b[^>]*class=/.test(svg)) svg=svg.replace(/<svg\b/,`<svg class="filtered"`);
      svg=svg.replace(/<([a-z]+)([^>]*data-flows="([^"]*)"[^>]*)>/g,(tag,name,attrs,flows)=>{
        if (!flows.split(/\s+/).includes(flow)) return tag;
        return attrs.includes('class="')
          ? `<${name}${attrs.replace(/class="([^"]*)"/,`class="$1 active"`)}>`
          : `<${name} class="active"${attrs}>`;
      });
    }
    const svgPath=path.join(out,file+".svg");
    fs.writeFileSync(svgPath,svg);
    execFileSync("rsvg-convert",["-w","1660","-h","840","-o",path.join(out,file+".png"),svgPath]);
  };
  render(null,"eip-8282-map-all");
  for(let i=1;i<=6;i++) render(`f${i}`,`f${i}`);
  for(let i=1;i<=6;i++) fs.rmSync(path.join(out,`f${i}.svg`));
}
