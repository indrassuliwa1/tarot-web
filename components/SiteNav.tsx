import Link from "next/link";

export function SiteNav() {
  return (
    <header className="sticky top-0 z-40 border-b border-edge/60 bg-night/80 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
        <Link href="/" className="font-display text-2xl font-semibold tracking-wide text-cream">
          Tarot<span className="text-gold">mistik</span>
        </Link>
        <div className="flex items-center gap-4 text-sm text-muted sm:gap-8">
          <Link href="/reading?spread=three" className="transition-colors hover:text-cream">
            Baca Tarot
          </Link>
          <Link href="/katalog" className="transition-colors hover:text-cream">
            Katalog
          </Link>
          <Link href="/history" className="transition-colors hover:text-cream">
            Riwayat
          </Link>
        </div>
      </nav>
    </header>
  );
}
