import { chromium } from "playwright";

const base = "http://localhost:3000";
const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
const page = await ctx.newPage();

// reading sampai hasil (3 kartu)
await page.goto(`${base}/reading?spread=three`, { waitUntil: "networkidle" });
await page.getByRole("button", { name: /Kocok/ }).first().waitFor();
await page.getByRole("button", { name: /Kocok/ }).first().click();
await page.getByText(/Petik \d+ kartu lagi/).waitFor({ timeout: 15000 });
for (let i = 0; i < 3; i++) {
  await page.locator('[aria-label^="Petik kartu"]').first().click({ force: true });
  await page.waitForTimeout(300);
}
await page.getByText("Buka kartunya satu-satu").waitFor({ timeout: 10000 });
await page.waitForTimeout(600);
await page.screenshot({ path: `.taste-skill/desktop-reading-flip.png` });
for (const label of ["Lalu", "Kini", "Nanti"]) {
  await page.locator(`div[aria-label="${label}"]`).first().click({ force: true });
  await page.waitForTimeout(500);
}
await page.getByText("Ringkasan").waitFor({ timeout: 10000 });
await page.screenshot({ path: `.taste-skill/desktop-reading-result.png` });

// katalog
await page.goto(`${base}/katalog`, { waitUntil: "networkidle" });
await page.waitForTimeout(1500);
await page.screenshot({ path: `.taste-skill/desktop-katalog.png` });

await browser.close();
console.log("done");
