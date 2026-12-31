import sharp from "sharp";
import { readdirSync, readFileSync, writeFileSync, unlinkSync } from "node:fs";
import { join } from "node:path";

const DIR = join(process.cwd(), "public", "cards");
const files = readdirSync(DIR).filter((f) => f.endsWith(".webp"));

for (const f of files) {
  const src = join(DIR, f);
  const input = readFileSync(src); // buffer penuh dulu, tutup handle-nya
  const meta = await sharp(input).metadata();
  const out = await sharp(input)
    .resize({ width: Math.min(420, meta.width ?? 420), withoutEnlargement: true })
    .webp({ quality: 68, effort: 6 })
    .toBuffer();
  const tmp = src + ".tmp";
  writeFileSync(tmp, out);
  unlinkSync(src);
  writeFileSync(src, readFileSync(tmp));
  unlinkSync(tmp);
}

console.log("done:", files.length, "file");
