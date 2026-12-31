import { chromium } from "playwright";
import { readdirSync, readFileSync, writeFileSync, unlinkSync } from "node:fs";
import { join, basename } from "node:path";

const DIR = join(process.cwd(), "public", "cards");
const files = readdirSync(DIR).filter((f) => f.endsWith(".jpg"));

const browser = await chromium.launch();
const page = await browser.newPage();

for (const f of files) {
  const raw = readFileSync(join(DIR, f));
  const b64 = raw.toString("base64");
  const webpB64 = await page.evaluate(
    ([data]) => {
      return new Promise((resolve) => {
        const img = new Image();
        img.onload = () => {
          const c = document.createElement("canvas");
          c.width = img.naturalWidth;
          c.height = img.naturalHeight;
          const ctx = c.getContext("2d");
          ctx.drawImage(img, 0, 0);
          resolve(c.toDataURL("image/webp", 0.78));
        };
        img.onerror = () => resolve(null);
        img.src = "data:image/jpeg;base64," + data;
      });
    },
    [b64],
  );
  if (!webpB64) {
    console.log(`GAGAL: ${f}`);
    continue;
  }
  const out = join(DIR, basename(f, ".jpg") + ".webp");
  writeFileSync(out, Buffer.from(webpB64.split(",")[1], "base64"));
  unlinkSync(join(DIR, f));
}

await browser.close();
const webpCount = readdirSync(DIR).filter((f) => f.endsWith(".webp")).length;
console.log(`WebP: ${webpCount} file`);
