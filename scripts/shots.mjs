import { chromium } from "playwright";

const base = "http://localhost:3000";
const shots = process.argv[2] || "shots";

const browser = await chromium.launch();
const desktop = await browser.newContext({ viewport: { width: 1440, height: 900 } });
const dpage = await desktop.newPage();

await dpage.goto(`${base}/`, { waitUntil: "networkidle" });
await dpage.waitForTimeout(1200);
await dpage.screenshot({ path: `.taste-skill/${shots}-home-top.png` });
await dpage.evaluate(() => window.scrollTo(0, 900));
await dpage.waitForTimeout(800);
await dpage.screenshot({ path: `desktop-home-mid.png` });

await dpage.goto(`${base}/reading?spread=three`, { waitUntil: "networkidle" });
await dpage.waitForTimeout(800);
await dpage.screenshot({ path: `desktop-reading-intro.png` });

await desktop.close();

const mobile = await browser.newContext({ viewport: { width: 390, height: 844 } });
const mpage = await mobile.newPage();
await mpage.goto(`${base}/`, { waitUntil: "networkidle" });
await mpage.waitForTimeout(1000);
await mpage.screenshot({ path: `mobile-home-top.png`, fullPage: false });
await mobile.close();

await browser.close();
console.log("shots selesai");
