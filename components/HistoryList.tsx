"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import type { Reading } from "@/lib/history";
import { clearReadings, deleteReading, loadReadings } from "@/lib/history";
import { CARD_BY_ID } from "@/data/cards";
import { SPREAD_BY_ID } from "@/data/spreads";
import { CardArt } from "@/components/CardArt";
import { cn } from "@/lib/cn";

function formatTanggal(iso: string): string {
  try {
    return new Intl.DateTimeFormat("id-ID", {
      dateStyle: "full",
      timeStyle: "short",
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

export function HistoryList() {
  const [readings, setReadings] = useState<Reading[] | null>(null);
  const [openId, setOpenId] = useState<string | null>(null);
  const [confirmClear, setConfirmClear] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setReadings(loadReadings()), 0);
    return () => clearTimeout(t);
  }, []);

  const sorted = useMemo(() => readings ?? [], [readings]);

  function hapus(id: string) {
    deleteReading(id);
    setReadings(loadReadings());
  }

  function hapusSemua() {
    clearReadings();
    setReadings([]);
    setConfirmClear(false);
  }

  if (readings === null) {
    return (
      <p className="py-20 text-center text-muted">Memuat riwayat...</p>
    );
  }

  if (sorted.length === 0) {
    return (
      <div className="py-20 text-center">
        <p className="font-display text-2xl text-cream">
          Riwayat kamu masih kosong
        </p>
        <p className="mx-auto mt-3 max-w-sm text-muted">
          Setiap bacaan yang kamu selesaikan bakal nyimpan otomatis di sini — di
          perangkat kamu sendiri.
        </p>
        <Link
          href="/reading?spread=three"
          className="mt-6 inline-block rounded-full bg-gold px-6 py-2.5 text-sm font-semibold text-night transition-colors hover:bg-gold-2"
        >
          Coba bacaan pertama
        </Link>
      </div>
    );
  }

  return (
    <div className="py-10">
      <div className="flex items-center justify-between gap-4">
        <p className="text-sm text-muted">
          {sorted.length} bacaan tersimpan di perangkat ini
        </p>
        <button
          type="button"
          onClick={() => setConfirmClear(true)}
          className="text-xs text-muted underline-offset-4 hover:text-cream hover:underline"
        >
          hapus semua
        </button>
      </div>

      {confirmClear && (
        <div className="mt-4 rounded-xl border border-gold/40 bg-gold/5 p-4 text-sm">
          <p className="text-cream">
            Yakin mau hapus semua riwayat? Gak bisa di-undo, lho.
          </p>
          <div className="mt-3 flex gap-3">
            <button
              type="button"
              onClick={hapusSemua}
              className="rounded-full bg-gold px-4 py-1.5 text-xs font-semibold text-night"
            >
              Ya, hapus semua
            </button>
            <button
              type="button"
              onClick={() => setConfirmClear(false)}
              className="rounded-full border border-edge px-4 py-1.5 text-xs text-muted hover:text-cream"
            >
              Batal
            </button>
          </div>
        </div>
      )}

      <ul className="mt-6 space-y-4">
        {sorted.map((r) => {
          const spread = SPREAD_BY_ID[r.spreadId as keyof typeof SPREAD_BY_ID];
          const isOpen = openId === r.id;
          return (
            <li
              key={r.id}
              className="rounded-2xl border border-edge/60 bg-night-2/60"
            >
              <button
                type="button"
                onClick={() => setOpenId(isOpen ? null : r.id)}
                aria-expanded={isOpen}
                className="flex w-full flex-wrap items-center justify-between gap-3 p-5 text-left"
              >
                <div>
                  <p className="font-display text-xl text-cream">
                    {spread?.name ?? r.spreadId}
                    {r.question && (
                      <span className="ml-2 text-sm font-normal text-muted italic">
                        &ldquo;{r.question}&rdquo;
                      </span>
                    )}
                  </p>
                  <p className="mt-1 text-xs text-muted">
                    {formatTanggal(r.date)}
                  </p>
                </div>
                <span className="text-xs text-gold">
                  {isOpen ? "tutup" : "lihat detail"}
                </span>
              </button>

              {isOpen && (
                <div className="border-t border-edge/60 p-5">
                  <ol className="space-y-4">
                    {r.picks.map((p, i) => {
                      const card = CARD_BY_ID.get(p.cardId);
                      const pos = spread?.positions[p.position];
                      if (!card) return null;
                      return (
                        <li key={i} className="flex gap-4">
                          <div className="w-16 shrink-0 overflow-hidden rounded-md border border-edge/60">
                            <CardArt card={card} />
                          </div>
                          <div className="min-w-0">
                            <p className="text-xs tracking-[0.25em] text-gold uppercase">
                              {pos?.label ?? `Posisi ${p.position + 1}`}
                            </p>
                            <p className="font-display text-lg text-cream">
                              {card.name}
                              {p.reversed && (
                                <span
                                  className={cn(
                                    "ml-2 rounded-full border border-muted/50 px-2 py-0.5 align-middle text-[11px] text-muted",
                                  )}
                                >
                                  terbalik
                                </span>
                              )}
                            </p>
                            <p className="mt-1 line-clamp-2 text-sm text-muted">
                              {p.reversed ? card.reversed : card.upright}
                            </p>
                          </div>
                        </li>
                      );
                    })}
                  </ol>
                  <button
                    type="button"
                    onClick={() => hapus(r.id)}
                    className="mt-5 text-xs text-muted underline-offset-4 hover:text-cream hover:underline"
                  >
                    hapus bacaan ini
                  </button>
                </div>
              )}
            </li>
          );
        })}
      </ul>

      <p className="mt-8 text-center text-xs text-muted/70">
        Data cuma tersimpan di browser perangkat ini — bersih-bersih browser
        berarti riwayat ikut terhapus.
      </p>
    </div>
  );
}
