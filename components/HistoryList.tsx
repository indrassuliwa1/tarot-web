"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import type { Reading } from "@/lib/history";
import { clearReadings, deleteReading, loadReadings } from "@/lib/history";
import { CARD_BY_ID } from "@/data/cards";
import { SPREAD_BY_ID } from "@/data/spreads";
import { CardArt } from "@/components/CardArt";


function formatTanggal(iso: string): string {
  try {
    return new Intl.DateTimeFormat("id-ID", {
      dateStyle: "long",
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
    return <p className="py-20 text-center text-ink-2">Memuat riwayat...</p>;
  }

  if (sorted.length === 0) {
    return (
      <div className="py-20 text-center">
        <p className="font-display text-3xl text-ink">Riwayat kamu kosong</p>
        <p className="mx-auto mt-3 max-w-sm leading-relaxed text-ink-2">
          Setiap bacaan yang selesai bakal nyimpan otomatis di sini — di
          perangkat kamu sendiri.
        </p>
        <Link href="/reading?spread=three" className="ts-button mt-7">
          Coba bacaan pertama
        </Link>
      </div>
    );
  }

  return (
    <div className="py-10">
      <div className="flex items-baseline justify-between gap-4">
        <p className="text-sm text-ink-2">
          {sorted.length} bacaan tersimpan di perangkat ini
        </p>
        <button
          type="button"
          onClick={() => setConfirmClear(true)}
          className="text-xs text-ink-2 underline underline-offset-4 hover:text-oxblood"
        >
          hapus semua
        </button>
      </div>

      {confirmClear && (
        <div className="mt-4 rounded-md border border-oxblood/50 bg-oxblood/[0.06] p-4 text-sm">
          <p className="text-ink">
            Yakin mau hapus semua riwayat? Gak bisa di-undo, lho.
          </p>
          <div className="mt-3 flex gap-3">
            <button
              type="button"
              onClick={hapusSemua}
              className="rounded-sm bg-ink px-4 py-1.5 text-xs text-paper"
            >
              Ya, hapus semua
            </button>
            <button
              type="button"
              onClick={() => setConfirmClear(false)}
              className="rounded-sm border border-line px-4 py-1.5 text-xs text-ink-2 hover:text-ink"
            >
              Batal
            </button>
          </div>
        </div>
      )}

      <ul>
        {sorted.map((r) => {
          const spread = SPREAD_BY_ID[r.spreadId as keyof typeof SPREAD_BY_ID];
          const isOpen = openId === r.id;
          return (
            <li key={r.id} className="border-b border-line">
              <button
                type="button"
                onClick={() => setOpenId(isOpen ? null : r.id)}
                aria-expanded={isOpen}
                className="flex w-full flex-wrap items-baseline justify-between gap-3 py-6 text-left"
              >
                <div>
                  <p className="font-display text-2xl text-ink">
                    {spread?.name ?? r.spreadId}
                    {r.question && (
                      <span className="ml-3 font-body text-base font-normal italic text-ink-2">
                        &ldquo;{r.question}&rdquo;
                      </span>
                    )}
                  </p>
                  <p className="mt-1 text-xs tracking-wide text-ink-2">
                    {formatTanggal(r.date)}
                  </p>
                </div>
                <span className="text-xs text-oxblood underline underline-offset-4">
                  {isOpen ? "tutup" : "lihat detail"}
                </span>
              </button>

              {isOpen && (
                <div className="pb-7">
                  <ol className="space-y-5">
                    {r.picks.map((p, i) => {
                      const card = CARD_BY_ID.get(p.cardId);
                      const pos = spread?.positions[p.position];
                      if (!card) return null;
                      return (
                        <li key={i} className="flex gap-4">
                          <div className="w-16 shrink-0 overflow-hidden rounded-[4px] border border-ink/70">
                            <CardArt card={card} />
                          </div>
                          <div className="min-w-0">
                            <p className="label-caps text-brass">
                              {pos?.label ?? `Posisi ${p.position + 1}`}
                            </p>
                            <p className="mt-0.5 font-display text-xl text-ink">
                              {card.name}
                              {p.reversed && (
                                <span className="ml-2 align-middle text-xs tracking-widest text-ink-2 uppercase">
                                  · terbalik
                                </span>
                              )}
                            </p>
                            <p className="mt-1 text-sm leading-relaxed text-ink-2 line-clamp-2">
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
                    className="mt-6 text-xs text-ink-2 underline underline-offset-4 hover:text-oxblood"
                  >
                    hapus bacaan ini
                  </button>
                </div>
              )}
            </li>
          );
        })}
      </ul>

      <p className="mt-8 text-center text-xs text-ink-2/70">
        Data cuma tersimpan di browser perangkat ini — bersih-bersih browser
        berarti riwayat ikut terhapus.
      </p>
    </div>
  );
}
