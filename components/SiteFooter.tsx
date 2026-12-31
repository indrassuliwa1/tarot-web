export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-line py-10">
      <div className="mx-auto grid max-w-6xl gap-6 px-5 text-sm text-ink-2 sm:grid-cols-3">
        <p className="font-display text-xl text-ink">Tarotmistik</p>
        <p className="max-w-md leading-relaxed">
          Tarot di sini alat untuk merenung dan bersenang-senang — bukan
          kepastian masa depan. Keputusan tetap ada di tangan kamu.
        </p>
        <p className="sm:text-right leading-relaxed">
          Ilustrasi kartu: Rider-Waite-Smith by{" "}
          <span className="text-ink">Pamela Colman Smith</span> (1909), domain
          publik.
        </p>
      </div>
    </footer>
  );
}
