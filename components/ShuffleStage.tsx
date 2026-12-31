"use client";

import { useEffect, useState } from "react";
import { CardBack } from "@/components/CardArt";

const STEPS = [
  "Memecah deck jadi dua tumpukan...",
  "Mengocok riffle 78 kartu...",
  "Memotong deck sekali lagi...",
  "Kartu-kartu mengambil posisi...",
  "Deck siap. Kartu sudah menunggu.",
];

const STEP_MS = 700;

/**
 * Panggung kocok: deck riffle + narasi langkah berganti satu per satu.
 * Durasi total = STEPS.length * STEP_MS.
 */
export function ShuffleStage({
  onDone,
  onAbort,
}: {
  onDone: () => void;
  onAbort: () => void;
}) {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = [];
    STEPS.forEach((_, i) => {
      timers.push(setTimeout(() => setStep(i), i * STEP_MS));
    });
    timers.push(setTimeout(onDone, STEPS.length * STEP_MS + 250));
    return () => timers.forEach(clearTimeout);
  }, [onDone]);

  return (
    <div className="flex flex-col items-center justify-center gap-10 py-24">
      {/* deck riffle */}
      <div className="deck-wrap relative">
        <div className="deck-glow absolute -inset-10 rounded-full bg-oxblood/15 blur-2xl" />
        <div className="relative">
          {[0, 1, 2, 3, 4, 5, 6].map((i) => (
            <div
              key={i}
              className="deck-card absolute"
              style={
                {
                  "--i": i,
                  "--ty": `${i * 3}px`,
                  "--rot": `${(i - 3) * 2.4}deg`,
                  left: "50%",
                  top: 0,
                  marginLeft: -48,
                  zIndex: 10 - i,
                } as React.CSSProperties
              }
            >
              <div className="tarot-card" style={{ width: 96 }}>
                <div className="absolute inset-0">
                  <CardBack />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* narasi: satu kalimat aktif, slide halus */}
      <div
        className="flex h-8 items-center justify-center overflow-hidden"
        aria-live="polite"
      >
        <p
          key={step}
          className="deck-step font-display text-2xl text-ink"
        >
          {STEPS[step]}
        </p>
      </div>

      {/* progress titik */}
      <div className="flex gap-2" aria-hidden="true">
        {STEPS.map((_, i) => (
          <span
            key={i}
            className="h-1.5 w-1.5 rotate-45 transition-colors duration-300"
            style={{ background: i <= step ? "#6d2a26" : "#c9ba9d" }}
          />
        ))}
      </div>

      <button
        type="button"
        onClick={onAbort}
        className="text-xs text-ink-2 underline underline-offset-4 hover:text-oxblood"
      >
        batalkan
      </button>
    </div>
  );
}
