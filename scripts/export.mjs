import { chromium } from "playwright";
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const root=path.resolve(import.meta.dirname,"..");
const out=path.join(root,"diagram","exports");
fs.mkdirSync(out,{recursive:true});
const browser=await chromium.launch({headless:true,executablePath:process.env.CHROME_PATH||"/usr/bin/google-chrome"});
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
