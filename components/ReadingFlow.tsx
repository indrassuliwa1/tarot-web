"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import type { TarotCard as TarotCardData } from "@/data/cards";
import { SPREAD_BY_ID, SPREADS, type Spread } from "@/data/spreads";
import { orientations, shuffledDeck } from "@/lib/draw";
import { newId, saveReading } from "@/lib/history";
import { cn } from "@/lib/cn";
import { TarotCard } from "@/components/TarotCard";
import { SpreadLayout, type LayoutSlot } from "@/components/SpreadLayout";
import { CardBack } from "@/components/CardArt";

type Phase = "intro" | "shuffle" | "fan" | "flip" | "result";

type LocalPick = { card: TarotCardData; reversed: boolean; position: number };

function ringkasanText(
  spread: Spread,
  picks: LocalPick[],
  question: string,
): string {
  const chain = picks
    .map((_, i) => spread.positions[i].label.toLowerCase())
    .join(" → ");
  const keys = picks
    .map((p) => p.card.keywords[0])
    .join(", ");
  if (!question) {
    return `Rangkaian posisinya: ${chain}. Dengan kata kunci: ${keys}. Tarik benang merahnya — kalau rangkaian ini terasa nyambung dengan keadaan kamu, itu jalannya.`;
  }
  return `Soal "${question}": posisi berurut dari ${chain}. Kata kuncinya: ${keys}. Kalau rangkaian ini terasa nyambung dengan pertanyaan kamu, berarti kartunya lagi bicara.`;
}

export function ReadingFlow() {
  const params = useSearchParams();
  const initial = (params.get("spread") ?? "three") as Spread["id"];
  const [spreadId, setSpreadId] = useState<Spread["id"]>(
    SPREAD_BY_ID[initial] ? initial : "three",
  );
  const spread = SPREAD_BY_ID[spreadId];

  const [phase, setPhase] = useState<Phase>("intro");
  const [question, setQuestion] = useState("");
  const [seed, setSeed] = useState<number | null>(null);
  const [picks, setPicks] = useState<LocalPick[]>([]);
  const [revealed, setRevealed] = useState<number[]>([]);
  const savedRef = useRef(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const total = spread.positions.length;
  const deck = useMemo(
    () => (seed !== null ? shuffledDeck(seed) : []),
    [seed],
  );
  const orients = useMemo(
    () => (seed !== null ? orientations(seed, total) : []),
    [seed, total],
  );

  // kocok → tampilkan fan
  useEffect(() => {
    if (phase === "shuffle") {
      timerRef.current = setTimeout(() => setPhase("fan"), 1400);
      return () => {
        if (timerRef.current) clearTimeout(timerRef.current);
      };
    }
  }, [phase]);

  // semua kartu terbuka → simpan & masuk hasil
  useEffect(() => {
    if (phase === "flip" && revealed.length === total && total > 0) {
      setPhase("result");
    }
  }, [phase, revealed.length, total]);

  // simpan sekali ke riwayat
  useEffect(() => {
    if (phase === "result" && !savedRef.current) {
      savedRef.current = true;
      saveReading({
        id: newId(),
        date: new Date().toISOString(),
        spreadId,
        question: question.trim() || undefined,
        picks: picks.map((p) => ({
          cardId: p.card.id,
          reversed: p.reversed,
          position: p.position,
        })),
      });
    }
  }, [phase, spreadId, question, picks]);

  function start() {
    savedRef.current = false;
    setPicks([]);
    setRevealed([]);
    setSeed(Math.floor(Math.random() * 2 ** 31));
    setPhase("shuffle");
  }

  function reset() {
    if (timerRef.current) clearTimeout(timerRef.current);
    setPhase("intro");
    setPicks([]);
    setRevealed([]);
  }

  function pickFromFan() {
    if (picks.length >= total) return;
    const position = picks.length;
    const next = [
      ...picks,
      { card: deck[position], reversed: orients[position], position },
    ];
    setPicks(next);
    if (next.length === total) {
      // sedikit jeda biar kartu terakhir kelihatan "terbang" ke slotnya
      timerRef.current = setTimeout(() => setPhase("flip"), 550);
    }
  }

  function flipSlot(position: number) {
    if (phase !== "flip" || revealed.includes(position)) return;
    setRevealed((prev) => [...prev, position]);
  }

  const slots: LayoutSlot[] = spread.positions.map((_, i) => {
    const p = picks[i];
    return {
      card: p?.card,
      reversed: p?.reversed,
      revealed: phase === "result" || revealed.includes(i),
      next:
        phase === "fan"
          ? i === picks.length
          : phase === "flip"
            ? !revealed.includes(i)
            : false,
    };
  });

  const cardSize =
    spreadId === "quick" ? 108 : spreadId === "three" ? 92 : spreadId === "star" ? 82 : 74;

  /* ================= intro ================= */
  if (phase === "intro") {
    return (
      <div className="mx-auto max-w-3xl py-14 text-center">
        <p className="text-xs tracking-[0.3em] text-muted uppercase">
          Pembacaan tarot
        </p>
        <h1 className="mt-4 font-display text-4xl font-semibold text-cream sm:text-5xl">
          {spread.name}
        </h1>
        <p className="mx-auto mt-4 max-w-md leading-relaxed text-muted">
          {spread.desc} Ingin tau posisi tiap kartu? Arahkan kursor ke slotnya
          nanti.
        </p>

        <div className="mt-10 text-left">
          <label
            htmlFor="pertanyaan"
            className="block text-sm font-medium text-cream"
          >
            Pertanyaan kamu <span className="font-normal text-muted">(opsional)</span>
          </label>
          <input
            id="pertanyaan"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            maxLength={120}
            placeholder="Contoh: apakah arah kerja saya sekarang sudah oke?"
            className="mt-2 w-full rounded-xl border border-edge bg-night-2/70 px-4 py-3 text-cream placeholder:text-muted/50 focus:border-gold focus:outline-none"
          />
        </div>

        <div className="mt-6">
          <p className="text-sm text-muted">Pilih sebarannya:</p>
          <div className="mt-3 flex flex-wrap justify-center gap-2">
            {SPREADS.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setSpreadId(s.id)}
                className={cn(
                  "rounded-full border px-4 py-2 text-sm transition-colors",
                  s.id === spreadId
                    ? "border-gold bg-gold/10 text-gold-2"
                    : "border-edge text-muted hover:border-gold/50 hover:text-cream",
                )}
              >
                {s.name} · {s.positions.length}
              </button>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={start}
          className="mt-10 rounded-full bg-gold px-8 py-3 text-sm font-semibold text-night transition-colors hover:bg-gold-2"
        >
          Kocok & mulai petik
        </button>
      </div>
    );
  }

  /* ================= shuffle ================= */
  if (phase === "shuffle") {
    return (
      <div className="flex flex-col items-center justify-center py-28 gap-8">
        <div className="flex -space-x-16">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="shuffle-wiggle"
              style={{ animationDelay: `${i * 0.13}s` }}
            >
              <div className="tarot-card" style={{ width: 96 }}>
                <div className="absolute inset-0">
                  <CardBack />
                </div>
              </div>
            </div>
          ))}
        </div>
        <p className="font-display text-2xl text-cream">
          Mengocok 78 kartu<span className="animate-pulse">...</span>
        </p>
        <button
          type="button"
          onClick={reset}
          className="text-xs text-muted underline-offset-4 hover:underline"
        >
          batalkan
        </button>
      </div>
    );
  }

  /* ================= fan (petik) ================= */
  if (phase === "fan") {
    const remaining = total - picks.length;
    return (
      <div className="mx-auto max-w-4xl py-10">
        <div className="text-center">
          <h2 className="font-display text-3xl text-cream">
            Petik {remaining > 0 ? remaining : 0} kartu lagi
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-muted">
            Jangan mikir lama — pilih yang rasanya "dipanggil". Nggak ada pilihan
            yang salah.
          </p>
        </div>

        {/* progress slot */}
        <div className="mt-8">
          <SpreadLayout spread={spread} slots={slots} cardSize={cardSize} />
        </div>

        {/* kipas kartu */}
        <div className="relative mx-auto mt-10 h-[300px] w-full max-w-2xl">
          {Array.from({ length: total - picks.length }).map((_, vi) => {
            const count = total - picks.length;
            const t = count === 1 ? 0.5 : vi / (count - 1);
            const angle = (t - 0.5) * 58;
            const drop = Math.abs(t - 0.5) * 130;
            return (
              <div
                key={vi}
                role="button"
                tabIndex={0}
                aria-label={`Petik kartu ${vi + 1}`}
                onClick={pickFromFan}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    pickFromFan();
                  }
                }}
                className="absolute left-1/2 top-1/2 cursor-pointer rounded-[10px] transition-shadow hover:ring-2 hover:ring-gold/70 focus-visible:ring-2 focus-visible:ring-gold"
                style={{
                  transform: `translate(-50%, -50%) rotate(${angle}deg) translateY(${drop}px)`,
                  zIndex: vi,
                }}
              >
                <div className="tarot-card w-[clamp(58px,11vmin,84px)]">
                  <div className="absolute inset-0">
                    <CardBack />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-6 text-center">
          <button
            type="button"
            onClick={reset}
            className="text-xs text-muted underline-offset-4 hover:underline"
          >
            mulai dari awal
          </button>
        </div>
      </div>
    );
  }

  /* ================= flip & result ================= */
  const allRevealed = phase === "result";

  return (
    <div className="mx-auto max-w-5xl py-10">
      <div className="text-center">
        <h2 className="font-display text-3xl text-cream sm:text-4xl">
          {allRevealed ? "Bacaan kamu" : "Buka kartunya satu-satu"}
        </h2>
        <p className="mx-auto mt-2 max-w-md text-sm text-muted">
          {allRevealed
            ? question.trim()
              ? `Soal: "${question.trim()}"`
              : "Baca per posisi, terus tarik benang merahnya di bagian akhir."
            : "Ketuk kartu yang berkedip. Kartu terbalik itu wajar — maknanya tetap ada."}
        </p>
      </div>

      <div className="mt-10">
        <SpreadLayout
          spread={spread}
          slots={slots}
          onSlotClick={flipSlot}
          cardSize={cardSize}
        />
      </div>

      {/* ---------- hasil ---------- */}
      {allRevealed && (
        <div className="mx-auto mt-14 max-w-2xl">
          <ol className="space-y-5">
            {picks.map((p, i) => {
              const pos = spread.positions[i];
              const meaning = p.reversed ? p.card.reversed : p.card.upright;
              return (
                <li
                  key={i}
                  className="rounded-2xl border border-edge/60 bg-night-2/60 p-6"
                >
                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <span className="text-xs tracking-[0.25em] text-gold uppercase">
                      {pos.label}
                    </span>
                    <h3 className="font-display text-xl text-cream">
                      {p.card.name}
                    </h3>
                    <span
                      className={cn(
                        "rounded-full border px-2 py-0.5 text-[11px]",
                        p.reversed
                          ? "border-muted/50 text-muted"
                          : "border-gold/50 text-gold-2",
                      )}
                    >
                      {p.reversed ? "terbalik" : "tegak"}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-muted/80 italic">{pos.hint}</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {p.card.keywords.map((k) => (
                      <span
                        key={k}
                        className="rounded-full border border-edge px-2.5 py-0.5 text-xs text-gold-2"
                      >
                        {k}
                      </span>
                    ))}
                  </div>
                  <p className="mt-3 leading-relaxed text-cream/90">
                    {meaning}
                  </p>
                </li>
              );
            })}
          </ol>

          <div className="mt-6 rounded-2xl border border-gold/40 bg-gold/5 p-6">
            <h3 className="font-display text-xl text-gold-2">Ringkasan</h3>
            <p className="mt-2 leading-relaxed text-cream/90">
              {ringkasanText(spread, picks, question.trim())}
            </p>
          </div>

          <details className="mt-4 rounded-2xl border border-edge/60 p-5 text-sm text-muted">
            <summary className="cursor-pointer text-cream">
              Kartu terbalik artinya apa sih?
            </summary>
            <p className="mt-3 leading-relaxed">
              Sebagian kartu keluar terkebalik dari orientasi normal — itu
              normal sekali (sekitar 1 dari 3 kartu). Artinya energi kartunya
              lagi terhalang, internal, atau perlu dipelankan. Makna versi
              terbaliknya udah disediain di tiap kartu di atas.
            </p>
          </details>
          <details className="mt-2 rounded-2xl border border-edge/60 p-5 text-sm text-muted">
            <summary className="cursor-pointer text-cream">
              Cara membaca beberapa kartu sekaligus
            </summary>
            <p className="mt-3 leading-relaxed">
              Jangan dibaca satu-satu sampai hafalan — coba cari satu kata yang
              muncul di lebih dari satu kartu, lalu hubungkan dengan pertanyaan
              kamu. Itu biasanya pesan paling kuat dari bacaan ini.
            </p>
          </details>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={reset}
              className="rounded-full bg-gold px-6 py-2.5 text-sm font-semibold text-night transition-colors hover:bg-gold-2"
            >
              Bacaan baru
            </button>
            <Link
              href="/history"
              className="rounded-full border border-edge px-6 py-2.5 text-sm text-cream transition-colors hover:border-gold hover:text-gold-2"
            >
              Lihat riwayat
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
