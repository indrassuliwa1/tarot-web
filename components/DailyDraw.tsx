"use client";

import { useEffect, useState } from "react";
import type { DrawnCard } from "@/lib/draw";
import { dailyDraw } from "@/lib/draw";
import { TarotCard } from "@/components/TarotCard";

export function DailyDraw() {
  const [draw, setDraw] = useState<DrawnCard | null>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    // render setelah mount (hindari mismatch tanggal SSR)
    const t = setTimeout(() => setDraw(dailyDraw()), 0);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="flex h-full flex-col items-center gap-7">
      <TarotCard
        width={186}
        card={draw?.card}
        reversed={draw?.reversed}
        revealed={revealed}
        ariaLabel="Kartu harian"
      />

      {!revealed ? (
        <button
          type="button"
          onClick={() => setRevealed(true)}
          disabled={!draw}
          className="ts-button disabled:opacity-40"
        >
          Buka kartu harian
        </button>
      ) : (
        draw && (
          <div className="text-left">
            <p className="label-caps text-brass">
              {draw.reversed ? "Terbalik" : "Tegak"}
            </p>
            <h3 className="mt-1 font-display text-3xl text-ink">
              {draw.card.name}
            </h3>
            <p className="mt-2 text-sm italic text-ink-2">
              {draw.card.keywords.join(" · ")}
            </p>
            <p className="mt-4 leading-[1.7] text-ink-2">
              {draw.reversed ? draw.card.reversed : draw.card.upright}
            </p>
            <p className="mt-4 text-xs text-ink-2/70">
              Kartu harian sama untuk semua orang hari ini — besok ganti lagi.
            </p>
          </div>
        )
      )}
    </div>
  );
}
