import Link from "next/link";
import { SiteNav } from "@/components/SiteNav";
import { SiteFooter } from "@/components/SiteFooter";
import { DailyDraw } from "@/components/DailyDraw";
import { TarotCard } from "@/components/TarotCard";
import { CARD_BY_ID } from "@/data/cards";
import { SPREADS } from "@/data/spreads";

const STEPS = [
  {
    n: "I",
    title: "Tahan satu pertanyaan di kepala",
    body: "Gak harus berat. \u201CArah kerja gue sekarang oke gak?\u201D sudah cukup. Yang penting satu, jelas, dan tentang kamu.",
  },
  {
    n: "II",
    title: "Petik kartu pakai feeling",
    body: "Kartu ditata tertutup. Milihnya jangan mikir — yang rasanya \u201Cdipanggil\u201D, ambil. Nggak ada pilihan yang salah di sini, serius.",
  },
  {
    n: "III",
    title: "Baca kalimatnya",
    body: "Tiap kartu dijelaskan kayak teman ngobrol: langsung ke inti. Kartu terbalik pun ada maknanya — tinggal dibaca.",
  },
];

const SUITS = [
  { name: "Tongkat", el: "api", body: "gairah, aksi, kreativitas — mulai dari api di dada." },
  { name: "Cangkir", el: "air", body: "emosi, hubungan, intuisi — urusan hati." },
  { name: "Pedang", el: "udara", body: "pikiran, konflik, kebenaran — urusan kepala." },
  { name: "Koin", el: "tanah", body: "kerja, uang, materi — fondasi kaki berdiri." },
];

const heroCards = [
  { id: "the-star", depth: 0.1, drift: "-260px", rot: "-8deg", left: "0%", top: "6%", z: 3 },
  { id: "the-moon", depth: 0.16, drift: "-420px", rot: "3deg", left: "88px", top: "2%", z: 2 },
  { id: "the-sun", depth: 0.22, drift: "-560px", rot: "12deg", left: "178px", top: "14%", z: 1 },
];

export default function Home() {
  return (
    <>
      <SiteNav />
      <main className="mx-auto w-full max-w-6xl px-5">
        {/* ---------- opening: nama + hasil di sampingnya ---------- */}
        <section className="grid items-center gap-10 pt-16 pb-24 sm:pt-24 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <p className="label-caps text-oxblood">Peramal Tarot · Bahasa Manusia</p>
            <h1 className="mt-6 font-display text-[clamp(3rem,7.5vw,5.2rem)] leading-[0.98] text-ink">
              Tanya.
              <br />
              Petik.
              <br />
              <span className="italic text-oxblood">Baca.</span>
            </h1>
            <p className="mt-7 max-w-md text-lg leading-[1.7] text-ink-2">
              Pembacaan tarot interaktif buat yang belum pernah pegang kartu
              sekalipun. Tiap kartu dijelaskan kayak teman ngobrol — bukan
              bahasa dewa-dewi.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-5">
              <Link href="/reading?spread=three" className="ts-button">
                Mulai bacaan 3 kartu
              </Link>
              <Link
                href="/katalog"
                className="text-sm text-ink-2 underline decoration-line underline-offset-4 transition-colors hover:text-oxblood"
              >
                Kenalan sama kartunya dulu
              </Link>
            </div>
          </div>

          {/* fan kartu hero — parallax beberapa lapis */}
          <div className="relative mx-auto hidden h-[440px] w-[280px] sm:block">
            {heroCards.map(({ id, depth, drift, rot, left, top, z }) => {
              const card = CARD_BY_ID.get(id);
              if (!card) return null;
              return (
                <div
                  key={id}
                  className="plx absolute"
                  style={
                    {
                      left,
                      top,
                      zIndex: z,
                      transform: `rotate(${rot})`,
                      "--depth": depth,
                      "--drift": drift,
                    } as React.CSSProperties
                  }
                >
                  <div className="float-soft" style={{ animationDelay: `${z * 1.7}s` }}>
                    <TarotCard width={164} card={card} revealed />
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <hr className="hr-fade" />

        {/* ---------- kartu harian ---------- */}
        <section
          id="harian"
          className="grid items-center gap-10 py-20 sm:py-24 md:grid-cols-[0.85fr_1.15fr]"
        >
          <DailyDraw />
          <div className="md:pl-10">
            <p className="label-caps text-brass">Tiap hari, satu kartu</p>
            <h2 className="mt-3 font-display text-4xl leading-tight text-ink sm:text-[2.9rem]">
              Kartu hari ini sudah dipilih sebelum kamu datang.
            </h2>
            <p className="mt-6 max-w-lg leading-[1.75] text-ink-2">
              Diambil dari tanggal hari ini — orang lain yang buka halaman ini
              hari ini juga bakal dapat kartu yang sama. Kamu gak perlu account,
              gak perlu data. Buka, petik, baca, tutup. Besok dia ganti sendiri.
            </p>
          </div>
        </section>

        <hr className="hr-fade" />

        {/* ---------- tarot 101: alur bernomor, bukan trio kartu ---------- */}
        <section id="tarot-101" className="py-20 sm:py-24">
          <div className="max-w-3xl">
            <h2 className="font-display text-[clamp(2.2rem,4.5vw,3.4rem)] leading-[1.05] text-ink">
              Belum pernah main tarot?{" "}
              <span className="italic text-oxblood">
                Tiga langkah, selesai.
              </span>
            </h2>
            <p className="mt-5 max-w-xl leading-[1.75] text-ink-2">
              Serius, ini lebih gampang dari pesan gojek. Gak ada yang perlu
              dihafal, gak ada yatim sesi &ldquo;pembersihan energi&rdquo;.
            </p>
          </div>
          <ol className="mt-14 max-w-4xl">
            {STEPS.map((s, i) => (
              <li
                key={s.n}
                className={`flex flex-col gap-3 py-8 sm:flex-row sm:items-baseline sm:gap-10 ${
                  i > 0 ? "border-t border-line" : ""
                }`}
              >
                <span className="font-display text-2xl text-brass sm:w-24">
                  {s.n}.
                </span>
                <div>
                  <h3 className="font-display text-2xl text-ink">{s.title}</h3>
                  <p className="mt-2 max-w-2xl leading-[1.75] text-ink-2">
                    {s.body}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <hr className="hr-fade" />

        {/* ---------- pilih bacaan: daftar menu ---------- */}
        <section id="spread" className="py-20 sm:py-24">
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <h2 className="font-display text-[clamp(2.2rem,4.5vw,3.2rem)] text-ink">
              Pilih bacaanmu.
            </h2>
            <p className="max-w-sm text-sm leading-relaxed text-ink-2">
              Pertanyaan kecil cukup satu kartu. Hal besar layak Celtic Cross.
            </p>
          </div>
          <div className="mt-10">
            {SPREADS.map((spread, i) => (
              <Link
                key={spread.id}
                href={`/reading?spread=${spread.id}`}
                className={`group flex items-baseline justify-between gap-6 border-t border-line py-7 transition-colors last:border-b hover:bg-paper-2/60 ${
                  i === 0 ? "" : ""
                }`}
              >
                <div className="flex items-baseline gap-5 sm:gap-10">
                  <span className="hidden w-16 shrink-0 font-display text-xl text-brass sm:block">
                    {["I", "II", "III", "IV"][i]}
                  </span>
                  <div>
                    <h3 className="font-display text-[1.7rem] leading-tight text-ink transition-colors group-hover:text-oxblood">
                      {spread.name}
                    </h3>
                    <p className="mt-1 max-w-xl text-sm leading-relaxed text-ink-2">
                      {spread.desc}
                    </p>
                  </div>
                </div>
                <div className="flex shrink-0 items-center gap-4">
                  <span className="label-caps text-ink-2">
                    {spread.positions.length} kartu
                  </span>
                  <span className="font-display text-2xl text-oxblood opacity-0 transition-all group-hover:translate-x-1 group-hover:opacity-100">
                    &rarr;
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        <hr className="hr-fade" />

        {/* ---------- empat suit: catatan tinta, bukan kartu ---------- */}
        <section className="py-20 sm:py-24">
          <h2 className="max-w-2xl font-display text-[clamp(2.2rem,4.5vw,3.2rem)] leading-[1.1] text-ink">
            Empat simbol,{" "}
            <span className="italic text-oxblood">empat wilayah hidup.</span>
          </h2>
          <div className="mt-12 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
            {SUITS.map((suit) => (
              <div key={suit.name} className="border-t-2 border-ink/70 pt-4">
                <p className="font-display text-2xl text-ink">{suit.name}</p>
                <p className="label-caps mt-1 text-brass">{suit.el}</p>
                <p className="mt-3 text-sm leading-[1.7] text-ink-2">
                  {suit.body}
                </p>
              </div>
            ))}
          </div>
          <p className="mt-10 text-sm text-ink-2">
            Penasaran isinya?{" "}
            <Link
              href="/katalog"
              className="text-oxblood underline decoration-oxblood/40 underline-offset-4 hover:decoration-oxblood"
            >
              Jelajahi katalog 78 kartu
            </Link>{" "}
            — lengkap dengan makna tegak dan terbalik.
          </p>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
