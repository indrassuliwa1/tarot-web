import { chromium } from "playwright";

const base = "http://localhost:3000";
const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
const page = await ctx.newPage();

await page.goto(`${base}/reading?spread=three`, { waitUntil: "networkidle" });
await page.getByRole("button", { name: /Kocok/ }).first().waitFor();
await page.getByRole("button", { name: /Kocok/ }).first().click();
// screenshot di tengah animasi kocok
await page.waitForTimeout(900);
await page.screenshot({ path: `.taste-skill/desktop-shuffle.png` });

// lanjut sampai hasil
await page.getByText(/Petik \d+ kartu lagi/).waitFor({ timeout: 15000 });
for (let i = 0; i < 3; i++) {
  await page.locator('[aria-label^="Petik kartu"]').first().click({ force: true });
  await page.waitForTimeout(250);
}
await page.getByText("Buka kartunya satu-satu").waitFor({ timeout: 10000 });
await page.waitForTimeout(600);
for (const label of ["Lalu", "Kini", "Nanti"]) {
  await page.locator(`div[aria-label="${label}"]`).first().click({ force: true });
  await page.waitForTimeout(400);
}
await page.getByText("Ringkasan").waitFor({ timeout: 10000 });
await page.screenshot({ path: `.taste-skill/desktop-result-rich.png`, fullPage: true });

// quick spread (1 kartu) — yang kemarin kosong
await page.goto(`${base}/reading?spread=quick`, { waitUntil: "networkidle" });
await page.getByRole("button", { name: /Kocok/ }).first().waitFor();
await page.getByRole("button", { name: /Kocok/ }).first().click();
await page.getByText(/Petik \d+ kartu lagi/).waitFor({ timeout: 15000 });
await page.locator('[aria-label^="Petik kartu"]').first().click({ force: true });
await page.getByText("Buka kartunya satu-satu").waitFor({ timeout: 10000 });
await page.waitForTimeout(600);
await page.locator('div[aria-label="Kartu kamu"]').first().click({ force: true });
await page.getByText("Ringkasan").waitFor({ timeout: 10000 });
await page.waitForTimeout(600);
await page.screenshot({ path: `.taste-skill/desktop-quick-result.png`, fullPage: true });

await browser.close();
console.log("done");
