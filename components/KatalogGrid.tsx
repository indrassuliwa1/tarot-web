"use client";

import { useMemo, useState } from "react";
import type { Suit, TarotCard } from "@/data/cards";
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
      <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex flex-wrap gap-x-5 gap-y-2">
          {FILTERS.map((f) => (
            <button
              key={f.key}
              type="button"
              onClick={() => setFilter(f.key)}
              className={cn(
                "border-b pb-1 text-sm transition-colors",
                filter === f.key
                  ? "border-oxblood text-oxblood"
                  : "border-transparent text-ink-2 hover:text-ink",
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
          className="w-full border-b border-line bg-transparent px-1 py-2 text-ink italic placeholder:text-ink-2/40 focus:border-oxblood focus:outline-none sm:w-64"
        />
      </div>

      <p className="mt-5 text-xs text-ink-2" aria-live="polite">
        {filtered.length} kartu
      </p>

      {/* grid */}
      {filtered.length === 0 ? (
        <p className="mt-16 text-center font-display text-2xl text-ink-2">
          Gak ada kartu yang cocok. Coba kata lain?
        </p>
      ) : (
        <ul className="mt-6 grid grid-cols-3 gap-x-4 gap-y-7 sm:grid-cols-4 md:grid-cols-6">
          {filtered.map((card) => (
            <li key={card.id}>
              <button
                type="button"
                onClick={() => setSelected(card)}
                className="group block w-full text-left"
                aria-label={`Lihat makna kartu ${card.name}`}
              >
                <div className="overflow-hidden rounded-[6px] border border-ink/70 bg-paper-2 shadow-[0_3px_10px_rgba(33,26,19,0.15)] transition-transform duration-200 group-hover:-translate-y-1.5 group-hover:shadow-[0_10px_22px_rgba(33,26,19,0.28)] group-focus-visible:-translate-y-1.5">
                  <CardArt card={card} />
                </div>
                <p className="mt-2 truncate text-center font-display text-[0.95rem] text-ink-2 group-hover:text-oxblood">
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
          className="fixed inset-0 z-50 flex items-end justify-center bg-ink/40 backdrop-blur-[2px] sm:items-center"
          onClick={() => setSelected(null)}
          onKeyDown={(e) => e.key === "Escape" && setSelected(null)}
        >
          <div
            className="m-4 flex w-full max-w-2xl gap-7 rounded-lg border border-ink bg-paper p-6 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mx-auto w-44 shrink-0 self-start overflow-hidden rounded-[5px] border border-ink sm:w-52">
              <CardArt card={selected} />
            </div>
            <div className="min-w-0">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="label-caps text-brass">
                    {selected.arcana === "major"
                      ? "Major Arcana"
                      : "Minor Arcana"}
                  </p>
                  <h2 className="mt-1 font-display text-4xl leading-none text-ink">
                    {selected.name}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  aria-label="Tutup"
                  className="rounded-full border border-line px-2.5 py-0.5 text-sm text-ink-2 hover:border-oxblood hover:text-oxblood"
                >
                  &times;
                </button>
              </div>

              <div className="mt-5">
                <p className="label-caps text-oxblood">Tegak</p>
                <p className="mt-1.5 leading-[1.75] text-ink">
                  {selected.upright}
                </p>
              </div>
              <div className="mt-5">
                <p className="label-caps text-ink-2">Terbalik</p>
                <p className="mt-1.5 leading-[1.75] text-ink-2">
                  {selected.reversed}
                </p>
              </div>
              <p className="mt-5 text-sm italic text-ink-2">
                {selected.keywords.join(" · ")}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
