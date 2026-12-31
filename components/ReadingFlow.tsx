"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import type { TarotCard as TarotCardData } from "@/data/cards";
import { SPREAD_BY_ID, SPREADS, type Spread } from "@/data/spreads";
import { orientations, shuffledDeck } from "@/lib/draw";
import { newId, saveReading } from "@/lib/history";
import { cn } from "@/lib/cn";
import { SpreadLayout, type LayoutSlot } from "@/components/SpreadLayout";
import { CardBack, CardArt } from "@/components/CardArt";
import { ShuffleStage } from "@/components/ShuffleStage";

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
  const keys = picks.map((p) => p.card.keywords[0]).join(", ");
  if (!question) {
    return `Rangkaian posisinya: ${chain}. Dengan kata kunci: ${keys}. Tarik benang merahnya — kalau rangkaian ini terasa nyambung dengan keadaan kamu, itu jalannya.`;
  }
  return `Soal \u201C${question}\u201D: posisi berurut dari ${chain}. Kata kuncinya: ${keys}. Kalau rangkaian ini terasa nyambung dengan pertanyaan kamu, berarti kartunya lagi bicara.`;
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

  // shuffle → tampilkan fan
  useEffect(() => {
    if (phase === "shuffle") {
      timerRef.current = setTimeout(() => setPhase("fan"), 2100);
      return () => {
        if (timerRef.current) clearTimeout(timerRef.current);
      };
    }
  }, [phase]);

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
    const next = [...revealed, position];
    setRevealed(next);
    if (next.length === total) {
      // beri jeda biar flip kartu terakhir kelihatan dulu
      timerRef.current = setTimeout(() => setPhase("result"), 450);
    }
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
        <p className="label-caps text-oxblood">Pembacaan tarot</p>
        <h1 className="mt-4 font-display text-5xl leading-[1.02] text-ink sm:text-6xl">
          {spread.name}
        </h1>
        <p className="mx-auto mt-4 max-w-md leading-[1.75] text-ink-2">
          {spread.desc} Ingin tahu posisi tiap kartu? Arahkan kursor ke slotnya
          nanti.
        </p>

        <div className="mt-10 text-left">
          <label htmlFor="pertanyaan" className="label-caps text-brass">
            Pertanyaan kamu · opsional
          </label>
          <input
            id="pertanyaan"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            maxLength={120}
            placeholder="Contoh: apakah arah kerja saya sekarang sudah oke?"
            className="mt-2 w-full border-b border-line bg-transparent px-1 py-2.5 font-body text-lg text-ink italic placeholder:text-ink-2/40 focus:border-oxblood focus:outline-none"
          />
        </div>

        <div className="mt-8">
          <p className="text-sm text-ink-2">Pilih sebarannya:</p>
          <div className="mt-3 flex flex-wrap justify-center gap-2">
            {SPREADS.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setSpreadId(s.id)}
                className={cn(
                  "rounded-full border px-4 py-1.5 text-sm transition-colors",
                  s.id === spreadId
                    ? "border-oxblood bg-oxblood/10 text-oxblood"
                    : "border-line text-ink-2 hover:border-oxblood/50 hover:text-ink",
                )}
              >
                {s.name} · {s.positions.length}
              </button>
            ))}
          </div>
        </div>

        <button type="button" onClick={start} className="ts-button mt-10">
          Kocok & mulai petik
        </button>
      </div>
    );
  }

  /* ================= shuffle ================= */
  if (phase === "shuffle") {
    return <ShuffleStage onAbort={reset} onDone={() => setPhase("fan")} />;
  }

  /* ================= fan (petik) ================= */
  if (phase === "fan") {
    const remaining = total - picks.length;
    return (
      <div className="mx-auto max-w-4xl py-10">
        <div className="text-center">
          <p className="label-caps text-brass">{spread.name}</p>
          <h2 className="mt-2 font-display text-4xl text-ink">
            Petik {remaining > 0 ? remaining : 0} kartu lagi
          </h2>
          <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-ink-2">
            Jangan mikir lama — pilih yang rasanya &ldquo;dipanggil&rdquo;.
            Nggak ada pilihan yang salah.
          </p>
        </div>

        {/* progress slot */}
        <div className="mt-8">
          <SpreadLayout spread={spread} slots={slots} cardSize={cardSize} />
        </div>

        {/* kipas kartu di atas meja séance */}
        <div className="stage-frame relative mx-auto mt-12 h-[300px] w-full max-w-2xl rounded-[3px]">
          {[0, 1, 2, 3].map((c) => (
            <span
              key={c}
              aria-hidden="true"
              className="stage-corner"
              style={[
                { left: 4, top: 4 },
                { right: 4, top: 4 },
                { left: 4, bottom: 4 },
                { right: 4, bottom: 4 },
              ][c] as React.CSSProperties}
            />
          ))}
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
                className="absolute left-1/2 top-1/2 cursor-pointer rounded-[6px] transition-shadow focus-visible:ring-2 focus-visible:ring-oxblood hover:ring-2 hover:ring-oxblood/60"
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
            className="text-xs text-ink-2 underline underline-offset-4 hover:text-oxblood"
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
        <p className="label-caps text-brass">{spread.name}</p>
        <h2 className="mt-2 font-display text-4xl text-ink sm:text-5xl">
          {allRevealed ? "Bacaan kamu" : "Buka kartunya satu-satu"}
        </h2>
        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-ink-2">
          {allRevealed
            ? "Baca per posisi, terus tarik benang merahnya di bagian akhir."
            : "Ketuk kartu yang bertanda ◆. Kartu terbalik itu wajar — maknanya tetap ada."}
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
        <div className="mx-auto mt-14 max-w-3xl">
          <div className="stage-frame rounded-[3px] px-7 py-9 sm:px-10">
            {[0, 1, 2, 3].map((c) => (
              <span
                key={c}
                aria-hidden="true"
                className="stage-corner"
                style={[
                  { left: 4, top: 4 },
                  { right: 4, top: 4 },
                  { left: 4, bottom: 4 },
                  { right: 4, bottom: 4 },
                ][c] as React.CSSProperties}
              />
            ))}

            <p className="label-caps text-brass">
              {spread.name} · {picks.length} kartu
            </p>
            <h3 className="mt-2 font-display text-4xl leading-tight text-ink">
              {question.trim() ? (
                <>
                  Pertanyaan:{" "}
                  <span className="italic text-oxblood">
                    &ldquo;{question.trim()}&rdquo;
                  </span>
                </>
              ) : (
                <span className="sr-only">Bacaan kamu</span>
              )}
            </h3>

            <ol className="mt-8">
              {picks.map((p, i) => {
                const pos = spread.positions[i];
                const meaning = p.reversed ? p.card.reversed : p.card.upright;
                return (
                  <li
                    key={i}
                    className={`flex gap-6 py-7 ${i > 0 ? "border-t border-line" : ""}`}
                  >
                    {/* kartu mini */}
                    <div className="w-20 shrink-0 sm:w-24">
                      <div className="overflow-hidden rounded-[4px] border border-ink/80">
                        <CardArt card={p.card} />
                      </div>
                      <p className="mt-1.5 text-center text-[10px] tracking-widest text-ink-2 uppercase">
                        {p.reversed ? "terbalik" : "tegak"}
                      </p>
                    </div>
                    {/* makna */}
                    <div className="min-w-0">
                      <p className="label-caps text-brass">{pos.label}</p>
                      <h4 className="mt-1 font-display text-2xl text-ink">
                        {p.card.name}
                      </h4>
                      <p className="mt-1 text-sm italic text-ink-2">
                        {p.card.keywords.join(" · ")}
                      </p>
                      <p className="mt-3 leading-[1.8] text-ink">{meaning}</p>
                      <p className="mt-2 text-xs leading-relaxed text-ink-2">
                        <span className="font-semibold text-ink-2">
                          Posisi ini:
                        </span>{" "}
                        {pos.hint}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>

          {/* ringkasan + tips baca */}
          <div className="mt-8 grid gap-6 md:grid-cols-[1.3fr_1fr]">
            <div className="stage-frame rounded-[3px] p-7">
              <h3 className="font-display text-3xl text-oxblood">Ringkasan</h3>
              <p className="dropcap mt-4 leading-[1.85] text-ink">
                {ringkasanText(spread, picks, question.trim())}
              </p>
            </div>
            <div className="self-start rounded-[3px] border border-line bg-paper-2/70 p-6">
              <p className="label-caps text-brass">Cara membaca</p>
              <p className="mt-3 text-sm leading-[1.8] text-ink-2">
                Cari satu kata yang muncul di lebih dari satu kartu, hubungkan
                dengan pertanyaan. Kartu terbalik = energinya terhalang atau
                ke dalam.
              </p>
            </div>
          </div>

          <div className="mt-9 flex flex-wrap justify-center gap-4">
            <button type="button" onClick={reset} className="ts-button">
              Bacaan baru
            </button>
            <Link
              href="/history"
              className="inline-block px-6 py-3 text-sm text-ink-2 underline decoration-line underline-offset-4 transition-colors hover:text-oxblood"
            >
              Lihat riwayat
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
