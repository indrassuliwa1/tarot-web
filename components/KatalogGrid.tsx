"use client";

import { useMemo, useState } from "react";
import type { Arcana, Suit, TarotCard } from "@/data/cards";
import { TAROT_CARDS } from "@/data/cards";
import { CardArt } from "@/components/CardArt";
import { cn } from "@/lib/cn";

type FilterKey = "all" | "major" | Suit;

const FILTERS: { key: FilterKey; label: string }[] = [
  { key: "all", label: "Semua" },
  { key: "major", label: "Major Arcana" },
  { key: "wands", label: "Tongkat" },
  { key: "cups", label: "Cangkir" },
  { key: "swords", label: "Pedang" },
  { key: "pentacles", label: "Koin" },
];

export function KatalogGrid() {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<FilterKey>("all");
  const [selected, setSelected] = useState<TarotCard | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return TAROT_CARDS.filter((c) => {
      const passFilter =
        filter === "all" ||
        (filter === "major" ? c.arcana === "major" : c.suit === filter);
      const passQuery =
        q === "" ||
        c.name.toLowerCase().includes(q) ||
        c.keywords.some((k) => k.toLowerCase().includes(q));
      return passFilter && passQuery;
    });
  }, [query, filter]);

  return (
    <div className="py-10">
      {/* kontrol */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2">
          {FILTERS.map((f) => (
            <button
              key={f.key}
              type="button"
              onClick={() => setFilter(f.key)}
              className={cn(
                "rounded-full border px-4 py-1.5 text-sm transition-colors",
                filter === f.key
                  ? "border-gold bg-gold/10 text-gold-2"
                  : "border-edge text-muted hover:border-gold/50 hover:text-cream",
              )}
            >
              {f.label}
            </button>
          ))}
        </div>
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Cari kartu atau kata kunci..."
          aria-label="Cari kartu"
          className="w-full rounded-xl border border-edge bg-night-2/70 px-4 py-2.5 text-sm text-cream placeholder:text-muted/50 focus:border-gold focus:outline-none sm:w-64"
        />
      </div>

      <p className="mt-4 text-xs text-muted" aria-live="polite">
        {filtered.length} kartu
      </p>

      {/* grid */}
      {filtered.length === 0 ? (
        <p className="mt-16 text-center text-muted">
          Gak ada kartu yang cocok. Coba kata lain?
        </p>
      ) : (
        <ul className="mt-6 grid grid-cols-3 gap-4 sm:grid-cols-4 md:grid-cols-6 md:gap-5">
          {filtered.map((card) => (
            <li key={card.id}>
              <button
                type="button"
                onClick={() => setSelected(card)}
                className="group block w-full text-left"
                aria-label={`Lihat makna kartu ${card.name}`}
              >
                <div className="overflow-hidden rounded-[10px] border border-edge/60 shadow-[0_6px_24px_rgba(0,0,0,0.45)] transition-transform duration-200 group-hover:-translate-y-1 group-hover:border-gold/50 group-focus-visible:border-gold">
                  <CardArt card={card} />
                </div>
                <p className="mt-2 truncate text-center text-xs text-muted group-hover:text-cream">
                  {card.name}
                </p>
              </button>
            </li>
          ))}
        </ul>
      )}

      {/* modal detail */}
      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Makna kartu ${selected.name}`}
          className="fixed inset-0 z-50 flex items-end justify-center bg-night/80 backdrop-blur-sm sm:items-center"
          onClick={() => setSelected(null)}
          onKeyDown={(e) => e.key === "Escape" && setSelected(null)}
        >
          <div
            className="m-4 flex w-full max-w-lg flex-col gap-6 rounded-2xl border border-edge bg-night-2 p-6 shadow-2xl sm:flex-row sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mx-auto w-40 shrink-0 overflow-hidden rounded-[10px] border border-edge sm:w-44">
              <CardArt card={selected} />
            </div>
            <div className="min-w-0">
              <div className="flex items-start justify-between gap-3">
                <h2 className="font-display text-3xl text-cream">
                  {selected.name}
                </h2>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  aria-label="Tutup"
                  className="rounded-full border border-edge px-2.5 py-0.5 text-sm text-muted hover:border-gold hover:text-gold-2"
                >
                  &times;
                </button>
              </div>
              <p className="mt-1 text-xs tracking-widest text-muted uppercase">
                {selected.arcana === "major"
                  ? "Major Arcana"
                  : `Minor Arcana · ${selected.number}`}
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {selected.keywords.map((k) => (
                  <span
                    key={k}
                    className="rounded-full border border-edge px-2.5 py-0.5 text-xs text-gold-2"
                  >
                    {k}
                  </span>
                ))}
              </div>
              <div className="mt-4">
                <p className="text-xs font-semibold tracking-widest text-gold uppercase">
                  Tegak
                </p>
                <p className="mt-1 text-sm leading-relaxed text-cream/90">
                  {selected.upright}
                </p>
              </div>
              <div className="mt-4">
                <p className="text-xs font-semibold tracking-widest text-muted uppercase">
                  Terbalik
                </p>
                <p className="mt-1 text-sm leading-relaxed text-cream/70">
                  {selected.reversed}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
