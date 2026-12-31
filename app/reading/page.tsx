import { Suspense } from "react";
import type { Metadata } from "next";
import { SiteNav } from "@/components/SiteNav";
import { SiteFooter } from "@/components/SiteFooter";
import { ReadingFlow } from "@/components/ReadingFlow";

export const metadata: Metadata = {
  title: "Baca Tarot — Tarotmistik",
  description:
    "Kocok, petik, dan buka kartu tarot. Pilih Jawaban Cepat, 3 kartu, Bintang Lima, atau Celtic Cross.",
};

export default function ReadingPage() {
  return (
    <>
      <SiteNav />
      <main className="flex-1 px-5">
        <Suspense fallback={null}>
          <ReadingFlow />
        </Suspense>
      </main>
      <SiteFooter />
    </>
  );
}
