import Link from "next/link";
import { SiteNav } from "@/components/SiteNav";
import { SiteFooter } from "@/components/SiteFooter";
import { DailyDraw } from "@/components/DailyDraw";
import { SPREADS } from "@/data/spreads";
import { SUITS } from "@/data/minor";

const STEPS = [
  {
    n: "1",
    title: "Pikirkan satu pertanyaan",
    body: "Gak harus berat. \u201cArah kerja gue sekarang oke gak?\u201d sudah cukup. Yang penting satu, jelas, dan tentang kamu.",
  },
  {
    n: "2",
    title: "Petik kartu dari deck",
    body: "Kartu ditata terbalik — pake feeling aja pas milih. Nggak ada pilihan yang salah di sini, serius.",
  },
  {
    n: "3",
    title: "Baca artinya",
    body: "Tiap kartu dijelasin kayak teman ngobrol: langsung ke inti, tanpa bahasa dewa-dewi. Kartu terbalik pun ada artinya.",
  },
];

export default function Home() {
  return (
    <>
      <SiteNav />
      <main className="mx-auto w-full max-w-6xl flex-1 px-5">
        {/* ---------- hero ---------- */}
        <section className="pt-16 pb-20 sm:pt-24">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs tracking-[0.35em] text-gold-2 uppercase">
              Ramal tarot, bahasa manusia
            </p>
            <h1 className="mt-5 font-display text-5xl leading-[1.05] font-semibold text-cream sm:text-6xl">
              Petik kartunya.
              <br />
              Dengar jawabannya.
            </h1>
            <p className="mx-auto mt-6 max-w-lg text-lg leading-relaxed text-muted">
              Belum pernah pegang tarot? Justru pas. Kamu tinggal fokusin satu
              pertanyaan, petik kartu, dan baca — sisanya biar kartu yang
              ngomong.
            </p>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/reading?spread=three"
                className="rounded-full bg-gold px-7 py-3 text-sm font-semibold text-night transition-colors hover:bg-gold-2"
              >
                Mulai bacaan 3 kartu
              </Link>
              <Link
                href="/katalog"
                className="rounded-full border border-edge px-7 py-3 text-sm text-cream transition-colors hover:border-gold hover:text-gold-2"
              >
                Kenalan sama kartunya dulu
              </Link>
            </div>
          </div>
        </section>

        {/* ---------- tarot harian ---------- */}
        <section className="border-t border-edge/40 py-16" id="harian">
          <DailyDraw />
        </section>

        {/* ---------- tarot 101 ---------- */}
        <section className="border-t border-edge/40 py-16" id="tarot-101">
          <div className="mx-auto max-w-xl text-center">
            <h2 className="font-display text-3xl text-cream sm:text-4xl">
              Belum pernah main tarot?
            </h2>
            <p className="mt-3 text-muted">
              Tenang, cuma tiga langkah — lebih gampang dari pesan gojek.
            </p>
          </div>
          <ol className="mt-12 grid gap-8 sm:grid-cols-3">
            {STEPS.map((s) => (
              <li key={s.n} className="relative rounded-2xl border border-edge/60 bg-night-2/60 p-7">
                <span className="font-display text-4xl text-gold">{s.n}</span>
                <h3 className="mt-3 font-display text-xl text-cream">
                  {s.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {s.body}
                </p>
              </li>
            ))}
          </ol>
        </section>

        {/* ---------- pilih spread ---------- */}
        <section className="border-t border-edge/40 py-16" id="spread">
          <div className="mx-auto max-w-xl text-center">
            <h2 className="font-display text-3xl text-cream sm:text-4xl">
              Mau bacaan sebesar apa?
            </h2>
            <p className="mt-3 text-muted">
              Pertanyaan kecil cukup satu kartu. Hal besar layak Celtic Cross.
            </p>
          </div>
          <div className="mt-12 grid gap-5 sm:grid-cols-2">
            {SPREADS.map((spread) => (
              <Link
                key={spread.id}
                href={`/reading?spread=${spread.id}`}
                className="group rounded-2xl border border-edge/60 bg-night-2/60 p-7 transition-colors hover:border-gold/70"
              >
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-display text-2xl text-cream group-hover:text-gold-2">
                    {spread.name}
                  </h3>
                  <span className="text-xs tracking-widest text-muted uppercase">
                    {spread.positions.length} kartu
                  </span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {spread.desc}
                </p>
                <p className="mt-5 text-sm font-medium text-gold">
                  Mulai bacaan &rarr;
                </p>
              </Link>
            ))}
          </div>
        </section>

        {/* ---------- suit teaser ---------- */}
        <section className="border-t border-edge/40 py-16">
          <div className="mx-auto max-w-xl text-center">
            <h2 className="font-display text-3xl text-cream sm:text-4xl">
              Empat simbol, empat wilayah hidup
            </h2>
            <p className="mt-3 text-muted">
              Deck tarot dibagi empat suit. Kenali sekali, langsung paham 56
              kartu.
            </p>
          </div>
          <div className="mt-12 grid gap-5 sm:grid-cols-4">
            {Object.entries(SUITS).map(([key, suit]) => (
              <div
                key={key}
                className="rounded-2xl border border-edge/60 bg-night-2/60 p-6 text-center"
              >
                <p className="font-display text-xl text-gold-2">{suit.name}</p>
                <p className="mt-1 text-xs tracking-widest text-muted uppercase">
                  {suit.element}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {suit.vibe}
                </p>
              </div>
            ))}
          </div>
          <p className="mx-auto mt-8 max-w-md text-center text-sm text-muted">
            Penasaran isinya?{" "}
            <Link href="/katalog" className="text-gold underline-offset-4 hover:underline">
              Jelajahi katalog 78 kartu
            </Link>
            .
          </p>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
