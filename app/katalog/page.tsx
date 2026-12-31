import type { Metadata } from "next";
import { SiteNav } from "@/components/SiteNav";
import { SiteFooter } from "@/components/SiteFooter";
import { KatalogGrid } from "@/components/KatalogGrid";

export const metadata: Metadata = {
  title: "Katalog 78 Kartu — Tarotmistik",
  description:
    "Jelajahi semua kartu tarot: 22 Major Arcana dan 56 Minor Arcana, lengkap dengan makna tegak dan terbalik.",
};

export default function KatalogPage() {
  return (
    <>
      <SiteNav />
      <main className="mx-auto w-full max-w-6xl flex-1 px-5">
        <div className="pt-12 text-center">
          <p className="text-xs tracking-[0.3em] text-muted uppercase">
            Kenalan sama deck-nya
          </p>
          <h1 className="mt-4 font-display text-4xl font-semibold text-cream sm:text-5xl">
            Katalog 78 Kartu
          </h1>
          <p className="mx-auto mt-4 max-w-lg text-muted">
            Ketuk kartu mana pun buat baca maknanya. Filter per suit kalau mau
            fokus ke satu wilayah hidup.
          </p>
        </div>
        <KatalogGrid />
      </main>
      <SiteFooter />
    </>
  );
}
