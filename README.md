# Tarotmistik (tarot-web)

Peramal Tarot interaktif berbahasa Indonesia — ramah pemula, vibe mistik gelap.
Dibangun dengan Next.js 16, TypeScript, dan Tailwind CSS v4.

## Fitur

- **Tarot Harian** — satu kartu per hari, sama untuk semua orang, beda tiap hari
- **Pembacaan interaktif** — kocok → petik kartu sendiri → flip → baca makna per posisi
- **4 spread** — Jawaban Cepat (1), Lalu–Kini–Nanti (3), Bintang Lima (5), Celtic Cross (10)
- **Katalog 78 kartu** — filter per arcana/suit, pencarian, makna tegak & terbalik
- **Riwayat** — tersimpan otomatis di localStorage perangkat kamu
- **Ramah pemula** — Tarot 101 di homepage, interpretasi bahasa manusia, hint saat bacaan

## Menjalankan

```sh
npm install
npm run dev      # http://localhost:3000
```

## Build & QA

```sh
npm run build    # produksi
npm run lint     # eslint
node scripts/e2e.mjs   # e2e test (butuh `npm run start` jalan dulu)
```

## Struktur

```
app/            route Next.js (/ , /reading, /katalog, /history)
components/     TarotCard, CardArt (SVG prosedural), ReadingFlow, dll.
data/           deck 78 kartu + definisi 4 spread
lib/            seeded RNG (draw.ts), localStorage (history.ts)
```

## Catatan

Kartu di sini alat renungan dan hiburan — bukan kepastian masa depan.
Keputusan tetap ada di tangan kamu.

## Ilustrasi kartu

Seluruh 78 gambar kartu memakai deck **Rider-Waite-Smith** karya
**Pamela Colman Smith** (1909) yang sudah **domain publik** — diambil dari
Wikimedia Commons, dikompres ke WebP (`public/cards/`). Skrip
`scripts/fetch-cards.ps1` + `scripts/to-webp.mjs` + `scripts/compress-webp.mjs`
bisa dipakai ulang kapan saja.

## License

Kode: [MIT](./LICENSE). Ilustrasi kartu: domain publik.
