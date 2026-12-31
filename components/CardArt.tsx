import type { TarotCard } from "@/data/cards";

/**
 * Sisi depan kartu: ilustrasi Rider-Waite-Smith (Pamela Colman Smith, 1909,
 * domain publik) dari /cards/{id}.webp, dikelilingi bingkai ganda tinta.
 */
export function CardArt({ card }: { card: TarotCard }) {
  return (
    <img
      className="card-front-img"
      src={`/cards/${card.id}.webp`}
      alt={`Kartu ${card.name}`}
      loading="lazy"
      draggable={false}
      width={420}
      height={714}
    />
  );
}

/** Punggung kartu — desain séance: bulan terukir di kertas lactea. */
export function CardBack() {
  return (
    <svg
      className="card-back-svg"
      viewBox="0 0 100 170"
      role="img"
      aria-label="Punggung kartu"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <pattern id="back-lattice" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <path d="M 0 0 H 10 M 0 0 V 10" stroke="#211a13" strokeWidth="0.35" opacity="0.16" fill="none" />
        </pattern>
      </defs>

      <rect width="100" height="170" fill="#ece2cc" />
      <rect width="100" height="170" fill="url(#back-lattice)" />

      {/* bingkai ganda */}
      <rect x="4" y="4" width="92" height="162" fill="none" stroke="#211a13" strokeWidth="1.6" />
      <rect x="7.5" y="7.5" width="85" height="155" fill="none" stroke="#211a13" strokeWidth="0.5" />

      {/* sudut permata */}
      {[
        [7.5, 7.5],
        [92.5, 7.5],
        [7.5, 162.5],
        [92.5, 162.5],
      ].map(([cx, cy], i) => (
        <rect
          key={i}
          x={cx - 1.7}
          y={cy - 1.7}
          width={3.4}
          height={3.4}
          transform={`rotate(45 ${cx} ${cy})`}
          fill="#6d2a26"
        />
      ))}

      {/* bulan sabit terukir dgn sinar tinta */}
      <g transform="translate(50 85)">
        <g stroke="#211a13" strokeWidth="0.9" opacity="0.7">
          {Array.from({ length: 12 }).map((_, i) => {
            const a = (i * Math.PI) / 6;
            return (
              <line
                key={i}
                x1={Math.cos(a) * 24}
                y1={Math.sin(a) * 24}
                x2={Math.cos(a) * (i % 2 ? 29 : 32)}
                y2={Math.sin(a) * (i % 2 ? 29 : 32)}
              />
            );
          })}
        </g>
        <path
          d="M 8 -22 A 26 26 0 1 0 22 14 A 20 20 0 1 1 8 -22 Z"
          fill="#211a13"
          fillOpacity="0.85"
        />
        <circle cx="-22" cy="-24" r="1.6" fill="#6d2a26" />
        <circle cx="26" cy="-18" r="1.2" fill="#211a13" />
        <circle cx="-18" cy="28" r="1.2" fill="#211a13" />
        <circle cx="22" cy="26" r="1.6" fill="#6d2a26" />
      </g>

      {/* ornamen atas-bawah: garis + titik */}
      <g stroke="#211a13" opacity="0.8">
        <line x1="34" y1="22" x2="66" y2="22" strokeWidth="0.5" />
        <circle cx="50" cy="22" r="1.6" fill="#6d2a26" stroke="none" />
        <line x1="34" y1="148" x2="66" y2="148" strokeWidth="0.5" />
        <circle cx="50" cy="148" r="1.6" fill="#6d2a26" stroke="none" />
      </g>

      {/* karangan titik di perbatasan */}
      {[
        [50, 12], [50, 158],
      ].map(([cx, cy], i) => (
        <path
          key={i}
          d={`M ${cx - 6} ${cy} q 6 -5 12 0 q -6 5 -12 0 Z`}
          fill="none"
          stroke="#4c4130"
          strokeWidth="0.6"
        />
      ))}
    </svg>
  );
}
