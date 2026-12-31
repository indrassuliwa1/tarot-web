import { mulberry32 } from "@/lib/draw";

type Star = {
  x: number;
  y: number;
  size: number;
  delay: number;
  dur: number;
};

/** Posisi bintang deterministik (aman untuk SSR — gak ada hydration mismatch). */
const STARS: Star[] = (() => {
  const rng = mulberry32(20261231);
  return Array.from({ length: 70 }, () => ({
    x: rng() * 100,
    y: rng() * 100,
    size: 1 + rng() * 1.8,
    delay: rng() * 6,
    dur: 3 + rng() * 5,
  }));
})();

export function StarField() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      {STARS.map((star, i) => (
        <span
          key={i}
          className="star"
          style={
            {
              left: `${star.x}%`,
              top: `${star.y}%`,
              width: star.size,
              height: star.size,
              animationDelay: `${star.delay}s`,
              "--twinkle-dur": `${star.dur}s`,
            } as React.CSSProperties
          }
        />
      ))}

      {/* bulan sabit */}
      <div className="float-soft absolute right-[8%] top-[10%]">
        <svg width="56" height="56" viewBox="0 0 56 56" aria-hidden="true">
          <path
            d="M 30 6 A 22 22 0 1 0 50 30 A 17 17 0 1 1 30 6 Z"
            fill="none"
            stroke="#c8a557"
            strokeWidth="1.2"
            opacity="0.55"
          />
        </svg>
      </div>

      {/* kabut lembut di bawah */}
      <div
        className="absolute inset-x-0 bottom-0 h-64"
        style={{
          background:
            "linear-gradient(to top, rgba(13,11,22,0.9), transparent)",
        }}
      />
    </div>
  );
}
