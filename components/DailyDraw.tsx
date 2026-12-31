"use client";

import { useEffect, useState } from "react";
import type { DrawnCard } from "@/lib/draw";
import { dailyDraw } from "@/lib/draw";
import { TarotCard } from "@/components/TarotCard";

export function DailyDraw() {
  const [draw, setDraw] = useState<DrawnCard | null>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    // delay microtask supaya dirender setelah mount (hindari mismatch tanggal SSR)
    const t = setTimeout(() => setDraw(dailyDraw()), 0);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="flex flex-col items-center gap-6">
      <p className="text-xs tracking-[0.3em] text-muted uppercase">
        Kartu hari ini
      </p>

      <div className="relative">
        <div className="absolute -inset-6 -z-10 rounded-full bg-gold/10 blur-2xl" />
        {/* kartu dirender setelah mount (hindari mismatch tanggal SSR) */}
        <TarotCard
          width={176}
          card={draw?.card}
          reversed={draw?.reversed}
          revealed={revealed}
          ariaLabel="Kartu harian"
        />
      </div>

      {!revealed ? (
        <button
          type="button"
          onClick={() => setRevealed(true)}
          disabled={!draw}
          className="rounded-full border border-gold/70 px-6 py-2.5 text-sm font-medium text-gold-2 transition-colors hover:bg-gold hover:text-night disabled:opacity-40"
        >
          Buka kartu harian
        </button>
      ) : (
        draw && (
          <div className="w-full max-w-sm text-center">
            <h3 className="font-display text-2xl text-cream">
              {draw.card.name}
              {draw.reversed && (
                <span className="ml-2 text-sm align-middle text-muted">
                  terbalik
                </span>
              )}
            </h3>
            <div className="mt-2 flex flex-wrap justify-center gap-2">
              {draw.card.keywords.map((k) => (
                <span
                  key={k}
                  className="rounded-full border border-edge px-3 py-1 text-xs text-gold-2"
                >
                  {k}
                </span>
              ))}
            </div>
            <p className="mt-4 leading-relaxed text-muted">
              {draw.reversed ? draw.card.reversed : draw.card.upright}
            </p>
            <p className="mt-4 text-xs text-muted/70">
              Kartu harian sama untuk semua orang hari ini â€” besok ganti lagi.
            </p>
          </div>
        )
      )}
    </div>
  );
}
