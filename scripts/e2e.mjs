import { chromium } from "playwright";

const base = "http://localhost:3000";
let failures = 0;
function check(name, cond) {
  console.log(`${cond ? "✅" : "❌"} ${name}`);
  if (!cond) failures += 1;
}

const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 1200, height: 900 } });
const page = await ctx.newPage();
const errors = [];
page.on("pageerror", (e) => errors.push(e.message));

// ---------- Home: harian ----------
await page.goto(`${base}/`);
const btnDaily = page.getByRole("button", { name: "Buka kartu harian" });
await btnDaily.waitFor({ timeout: 20000 });
await btnDaily.click();
await page.getByText("Kartu harian sama untuk semua orang").waitFor({ timeout: 10000 });
check("harian: kartu terbuka + makna tampil", true);

// ---------- Reading 3 kartu ----------
await page.goto(`${base}/reading?spread=three`);
const btnStart = page.getByRole("button", { name: /Kocok/ }).first();
await btnStart.waitFor({ timeout: 20000 });
await btnStart.click();
await page.getByText("Petik 3 kartu lagi").waitFor({ timeout: 15000 });
check("reading: fase fan tampil", true);

for (let i = 0; i < 3; i++) {
  await page.locator('[aria-label^="Petik kartu"]').first().click({ force: true });
  await page.waitForTimeout(400);
}
await page.getByText("Buka kartunya satu-satu").waitFor({ timeout: 10000 });
check("reading: semua kartu terciptik, fase flip", true);

const posiLabels = ["Lalu", "Kini", "Nanti"];
for (const label of posiLabels) {
  await page.locator(`div[aria-label="${label}"]`).first().click({ force: true });
  await page.waitForTimeout(500);
}
await page.getByText("Ringkasan").waitFor({ timeout: 10000 });
check("reading: hasil + ringkasan tampil", true);

const historyCount = await page.evaluate(
  () => JSON.parse(localStorage.getItem("tarotmistik.history.v1") || "[]").length,
);
check("history: bacaan tersimpan otomatis", historyCount >= 1);

// ---------- Reading Celtic Cross ----------
await page.goto(`${base}/reading?spread=celtic`);
const btnStart2 = page.getByRole("button", { name: /Kocok/ }).first();
await btnStart2.waitFor({ timeout: 20000 });
await btnStart2.click();
await page.getByText(/Petik \d+ kartu lagi/).waitFor({ timeout: 15000 });
const celticLabels = [
  "Situasi", "Penyeberang", "Akar", "Baru Lalu", "Mahkota",
  "Depan", "Diri", "Lingkungan", "Harapan/Takut", "Hasil",
];
for (let i = 0; i < 10; i++) {
  await page.locator('[aria-label^="Petik kartu"]').first().click({ force: true });
  await page.waitForTimeout(250);
}
await page.getByText("Buka kartunya satu-satu").waitFor({ timeout: 10000 });
await page.waitForTimeout(300);
for (const label of celticLabels) {
  const slot = page.locator(`div[aria-label="${label}"]`).first();
  await slot.click({ force: true });
  await page.waitForTimeout(300);
}
await page.getByText("Ringkasan").waitFor({ timeout: 10000 });
check("celtic: 10 kartu selesai + ringkasan", true);

// ---------- Katalog ----------
await page.goto(`${base}/katalog`);
await page.getByText("78 kartu", { exact: true }).waitFor({ timeout: 20000 });
check("katalog: 78 kartu tampil", true);

await page.getByLabel("Cari kartu").fill("bulan");
await page.waitForTimeout(400);
const countBulan = await page.getByText(/^\d+ kartu$/).innerText();
check(`katalog: cari "bulan" memfilter (${countBulan})`, parseInt(countBulan) > 0 && parseInt(countBulan) < 78);

await page.getByLabel('Lihat makna kartu Bulan').click();
await page.getByText("Terbalik", { exact: true }).first().waitFor({ timeout: 5000 });
check("katalog: modal makna terbuka", true);
await page.getByRole("button", { name: "Tutup" }).click();

// ---------- Riwayat ----------
await page.goto(`${base}/history`);
await page.getByText(/bacaan tersimpan/).waitFor({ timeout: 15000 });
check("riwayat: list bacaan tampil", true);

await page.getByRole("button", { name: /lihat detail/ }).first().click();
await page.getByText(/hapus bacaan ini/).waitFor({ timeout: 5000 });
check("riwayat: detail bacaan terbuka", true);

const beforeCount = await page.evaluate(
  () => JSON.parse(localStorage.getItem("tarotmistik.history.v1") || "[]").length,
);
await page.getByText("hapus bacaan ini").first().click();
await page.waitForTimeout(400);
const afterCount = await page.evaluate(
  () => JSON.parse(localStorage.getItem("tarotmistik.history.v1") || "[]").length,
);
check("riwayat: hapus bekerja", afterCount === beforeCount - 1);

// ---------- Mobile (viewport HP) ----------
await page.setViewportSize({ width: 390, height: 844 });
await page.goto(`${base}/`);
await page.getByText("Petik kartunya.").waitFor({ timeout: 15000 });
check("mobile: hero tampil di HP", true);

await page.goto(`${base}/reading?spread=quick`);
const btnStartMob = page.getByRole("button", { name: /Kocok/ }).first();
await btnStartMob.waitFor({ timeout: 15000 });
await btnStartMob.click();
await page.getByText(/Petik \d+ kartu lagi/).waitFor({ timeout: 15000 });
await page.locator('[aria-label^="Petik kartu"]').first().click({ force: true });
await page.getByText("Buka kartunya satu-satu").waitFor({ timeout: 10000 });
await page.waitForTimeout(600);
await page.locator('div[aria-label="Kartu kamu"]:visible').first().click({ force: true });
await page.getByText("Ringkasan").waitFor({ timeout: 10000 });
check("mobile: bacaan 1 kartu sampai hasil", true);

// celtic mobile pakai deret vertikal
await page.goto(`${base}/reading?spread=celtic`);
const btnCelt = page.getByRole("button", { name: /Kocok/ }).first();
await btnCelt.waitFor({ timeout: 15000 });
await btnCelt.click();
await page.getByText(/Petik \d+ kartu lagi/).waitFor({ timeout: 15000 });
const mobSlots = await page.locator("div[aria-label='Hasil']").count();
check("mobile: celtic punya slot (2 layout ada di DOM)", mobSlots === 2);

check("tanpa page error", errors.length === 0);
if (errors.length > 0) console.log(errors);

await browser.close();
console.log(failures === 0 ? "SEMUA PASS" : `${failures} GAGAL`);
process.exit(failures === 0 ? 0 : 1);
