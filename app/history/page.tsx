import type { Metadata } from "next";
import { SiteNav } from "@/components/SiteNav";
import { SiteFooter } from "@/components/SiteFooter";
import { HistoryList } from "@/components/HistoryList";

export const metadata: Metadata = {
  title: "Riwayat Bacaan — Tarotmistik",
  description: "Semua bacaan tarot yang pernah kamu selesaikan, tersimpan di perangkat kamu.",
};

export default function HistoryPage() {
  return (
    <>
      <SiteNav />
      <main className="mx-auto w-full max-w-3xl flex-1 px-5">
        <div className="pt-12 text-center">
          <p className="label-caps text-brass">Jejak bacaan kamu</p>
          <h1 className="mt-4 font-display text-4xl text-ink sm:text-5xl">
            Riwayat
          </h1>
        </div>
        <HistoryList />
      </main>
      <SiteFooter />
    </>
  );
}
