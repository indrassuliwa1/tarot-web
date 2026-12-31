import Link from "next/link";

export function SiteNav() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper/90 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3.5">
        <Link
          href="/"
          className="font-display text-[1.35rem] leading-none text-ink hover:text-oxblood"
        >
          Tarotmistik
        </Link>
        <div className="flex items-center gap-5 text-sm text-ink-2 sm:gap-8">
          <Link href="/reading?spread=three" className="transition-colors hover:text-oxblood">
            Baca Tarot
          </Link>
          <Link href="/katalog" className="transition-colors hover:text-oxblood">
            Katalog
          </Link>
          <Link href="/history" className="transition-colors hover:text-oxblood">
            Riwayat
          </Link>
        </div>
      </nav>
    </header>
  );
}
