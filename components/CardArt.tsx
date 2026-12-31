import type { TarotCard } from "@/data/cards";

const GOLD = "#c8a557";
const GOLD_2 = "#e9d3a0";
const CREAM = "#f2e9d8";
const EDGE = "#463b63";

const ROMAN = [
  "0", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X",
  "XI", "XII", "XIII", "XIV", "XV", "XVI", "XVII", "XVIII", "XIX", "XX", "XXI",
];

function splitName(name: string): string[] {
  if (name.length <= 13) return [name];
  const words = name.split(" ");
  let best = [name];
  let bestDiff = Infinity;
  for (let i = 1; i < words.length; i++) {
    const a = words.slice(0, i).join(" ");
    const b = words.slice(i).join(" ");
    const diff = Math.abs(a.length - b.length);
    if (diff < bestDiff) {
      bestDiff = diff;
      best = [a, b];
    }
  }
  return best;
}

/* ---------- glyph suit (minor) ----------
   digambar dalam kotak ±18 unit; strokeWidth dikoreksi agar
   ketebalan visual tetap konsisten di segala ukuran. */

function SuitGlyph({
  suit,
  scale = 1,
}: {
  suit: NonNullable<TarotCard["suit"]>;
  scale?: number;
}) {
  const w = 1.35 / scale;
  return (
    <g
      transform={`scale(${scale})`}
      stroke={GOLD}
      strokeWidth={w}
      fill="none"
      strokeLinecap="round"
    >
      {suit === "wands" && (
        <>
          <line x1={-2} y1={-14} x2={2} y2={14} />
          <path d="M -1 -4 Q -9 -7 -11 -14" />
          <path d="M 0 -8 Q 8 -11 10 -18" />
          <circle cx={-1.4} cy={-15} r={1.6} fill={GOLD} stroke="none" />
        </>
      )}
      {suit === "cups" && (
        <>
          <path d="M -9 -10 L 9 -10 Q 8 2 0 2 Q -8 2 -9 -10 Z" />
          <line x1={0} y1={2} x2={0} y2={10} />
          <line x1={-6} y1={11} x2={6} y2={11} />
          <circle cx={0} cy={-4.5} r={1.8} fill={GOLD} stroke="none" />
        </>
      )}
      {suit === "swords" && (
        <>
          <path d="M 0 -16 L 2 -4 L 0 8 L -2 -4 Z" fill={GOLD} stroke="none" />
          <line x1={-7} y1={8} x2={7} y2={8} />
          <line x1={0} y1={8} x2={0} y2={14} />
          <circle cx={0} cy={-16} r={1.6} fill={GOLD} stroke="none" />
        </>
      )}
      {suit === "pentacles" && (
        <>
          <circle cx={0} cy={0} r={12} />
          <polygon
            points="0,-8.5 2.4,-2.6 8.6,-2.6 3.6,1.2 5.4,7.4 0,3.7 -5.4,7.4 -3.6,1.2 -8.6,-2.6 -2.4,-2.6"
            strokeWidth={w * 0.8}
          />
        </>
      )}
    </g>
  );
}

/* ---------- glyph major arcana (22 simbol unik) ---------- */

function MajorGlyph({ id }: { id: string }) {
  const s = { stroke: GOLD, strokeWidth: 1.8, fill: "none" as const, strokeLinecap: "round" as const };
  const f = { fill: GOLD, stroke: "none" as const };

  switch (id) {
    case "the-fool":
      return (
        <g {...s}>
          <path d="M 0 -18 C 15 -18 18 -4 10 3 C 2 10 -11 7 -13 -3 C -15 -13 -5 -17 0 -12" />
          <circle cx={15} cy={13} r={4.5} />
          <line x1={-18} y1={17} x2={18} y2={17} />
        </g>
      );
    case "the-magician":
      return (
        <g {...s}>
          <path d="M -12 -8 C -12 -15 -3 -15 0 -8 C 3 -1 12 -1 12 -8 C 12 -15 3 -15 0 -8 C -3 -1 -12 -1 -12 -8 Z" />
          <line x1={0} y1={2} x2={0} y2={18} />
          <circle cx={0} cy={-16} r={1.8} {...f} />
        </g>
      );
    case "the-high-priestess":
      return (
        <g {...s}>
          <line x1={-14} y1={-16} x2={-14} y2={16} />
          <line x1={14} y1={-16} x2={14} y2={16} />
          <path d="M 2 -11 A 11 11 0 1 0 2 11 A 8.5 8.5 0 1 1 2 -11 Z" fill={GOLD} stroke="none" />
        </g>
      );
    case "the-empress":
      return (
        <g {...s}>
          <circle cx={0} cy={-9} r={7} />
          <line x1={0} y1={-2} x2={0} y2={14} />
          <line x1={-5} y1={9} x2={5} y2={9} />
          <path d="M 0 14 Q 8 12 10 6" />
        </g>
      );
    case "the-emperor":
      return (
        <g {...s}>
          <rect x={-12} y={-12} width={24} height={24} />
          <rect x={-5.5} y={-5.5} width={11} height={11} transform="rotate(45)" />
          <line x1={-17} y1={16} x2={17} y2={16} />
        </g>
      );
    case "the-hierophant":
      return (
        <g {...s}>
          <circle cx={0} cy={-9} r={6.5} />
          <line x1={0} y1={-2.5} x2={0} y2={16} />
          <line x1={-8} y1={3} x2={8} y2={3} />
          <line x1={3} y1={10} x2={8} y2={10} />
        </g>
      );
    case "the-lovers":
      return (
        <g {...s}>
          <circle cx={-6.5} cy={2} r={9.5} />
          <circle cx={6.5} cy={2} r={9.5} />
          <path d="M 0 -12 L 2.5 -7.5 L 7 -5 L 2.5 -2.5 L 0 2 L -2.5 -2.5 L -7 -5 L -2.5 -7.5 Z" {...f} />
        </g>
      );
    case "the-chariot":
      return (
        <g {...s}>
          <path d="M -16 0 Q 0 -15 16 0" />
          <circle cx={-10} cy={10} r={6.5} />
          <circle cx={10} cy={10} r={6.5} />
          <line x1={0} y1={1} x2={0} y2={5} />
        </g>
      );
    case "strength":
      return (
        <g {...s}>
          <path d="M -6 -12 C -6 -17 1 -17 1 -12 C 1 -7 8 -7 8 -12 C 8 -17 1 -17 1 -12 C 1 -7 -6 -7 -6 -12 Z" />
          <circle cx={0} cy={7} r={8} />
          <line x1={0} y1={-4} x2={0} y2={-2} />
          <line x1={-10} y1={2} x2={-8.4} y2={4} />
          <line x1={10} y1={2} x2={8.4} y2={4} />
        </g>
      );
    case "the-hermit":
      return (
        <g {...s}>
          <path d="M 0 -16 L 10 -10 L 10 8 L 0 14 L -10 8 L -10 -10 Z" />
          <path d="M 0 -4 Q 4 0 0 5 Q -4 0 0 -4 Z" fill={GOLD_2} stroke="none" />
          <circle cx={0} cy={-18.5} r={2} />
        </g>
      );
    case "wheel-of-fortune":
      return (
        <g {...s}>
          <circle cx={0} cy={0} r={16} />
          <circle cx={0} cy={0} r={3.5} />
          {Array.from({ length: 8 }).map((_, i) => {
            const a = (i * Math.PI) / 4;
            return (
              <line
                key={i}
                x1={Math.cos(a) * 3.5}
                y1={Math.sin(a) * 3.5}
                x2={Math.cos(a) * 16}
                y2={Math.sin(a) * 16}
              />
            );
          })}
        </g>
      );
    case "justice":
      return (
        <g {...s}>
          <line x1={-16} y1={-8} x2={16} y2={-8} />
          <line x1={0} y1={-8} x2={0} y2={14} />
          <line x1={-8} y1={14} x2={8} y2={14} />
          <line x1={-16} y1={-8} x2={-16} y2={-3} />
          <line x1={16} y1={-8} x2={16} y2={-3} />
          <path d="M -20 -3 A 4 4 0 0 0 -12 -3" />
          <path d="M 12 -3 A 4 4 0 0 0 20 -3" />
        </g>
      );
    case "the-hanged-man":
      return (
        <g {...s}>
          <path d="M 0 -16 L -14 10 L 14 10 Z" />
          <line x1={0} y1={-16} x2={0} y2={2} />
          <circle cx={0} cy={6.5} r={4.5} />
        </g>
      );
    case "death":
      return (
        <g {...s}>
          <path d="M -16 12 Q 2 -16 17 -4" />
          <line x1={-4} y1={1} x2={8} y2={16} />
          <circle cx={-9} cy={-5} r={3.2} />
          <circle cx={-9} cy={-5} r={1} {...f} />
        </g>
      );
    case "temperance":
      return (
        <g {...s}>
          <path d="M -15 0 L -7 0 L -8.5 4 L -13.5 4 Z" />
          <path d="M 7 0 L 15 0 L 13.5 4 L 8.5 4 Z" />
          <path d="M -11 -9 Q 0 -15 11 -9" strokeDasharray="3 3" />
          <path d="M -9 3 Q 0 9 9 3" strokeDasharray="3 3" />
        </g>
      );
    case "the-devil":
      return (
        <g {...s}>
          <circle cx={0} cy={0} r={15} />
          <polygon
            points="0,10 -2.4,3.1 -9.5,3.1 -3.7,-1.2 -5.9,-8.1 0,-3.8 5.9,-8.1 3.7,-1.2 9.5,3.1 2.4,3.1"
            strokeWidth={1.4}
          />
        </g>
      );
    case "the-tower":
      return (
        <g {...s}>
          <rect x={-6} y={-14} width={12} height={30} />
          <polyline points="17,-18 6,-7 12,-7 -1,8" strokeWidth={2.2} />
          <line x1={-10} y1={-14} x2={10} y2={-14} />
        </g>
      );
    case "the-star":
      return (
        <g {...s}>
          <path d="M 0 -16 L 3.4 -3.4 L 16 0 L 3.4 3.4 L 0 16 L -3.4 3.4 L -16 0 L -3.4 -3.4 Z" />
          <circle cx={0} cy={0} r={3} {...f} />
          <circle cx={-13} cy={-11} r={1.4} {...f} />
          <circle cx={13} cy={-11} r={1.4} {...f} />
          <circle cx={0} cy={19} r={1.4} {...f} />
        </g>
      );
    case "the-moon":
      return (
        <g>
          <path d="M 6 -14 A 13 13 0 1 0 12 6 A 10 10 0 1 1 6 -14 Z" fill={GOLD} />
          <path d="M -8 12 q 1.6 2.4 0 4 q -1.6 -1.6 0 -4 Z" fill={GOLD} opacity="0.8" />
          <path d="M 0 15 q 1.6 2.4 0 4 q -1.6 -1.6 0 -4 Z" fill={GOLD} opacity="0.8" />
          <path d="M 8 12 q 1.6 2.4 0 4 q -1.6 -1.6 0 -4 Z" fill={GOLD} opacity="0.8" />
        </g>
      );
    case "the-sun":
      return (
        <g {...s}>
          <circle cx={0} cy={0} r={9.5} />
          {Array.from({ length: 12 }).map((_, i) => {
            const a = (i * Math.PI) / 6;
            const r1 = 12;
            const r2 = i % 2 === 0 ? 18 : 15;
            return (
              <line
                key={i}
                x1={Math.cos(a) * r1}
                y1={Math.sin(a) * r1}
                x2={Math.cos(a) * r2}
                y2={Math.sin(a) * r2}
              />
            );
          })}
        </g>
      );
    case "judgement":
      return (
        <g {...s}>
          <path d="M -16 10 Q 0 -18 16 10" />
          <line x1={-16} y1={10} x2={-10} y2={6} />
          <line x1={16} y1={10} x2={10} y2={6} />
          <line x1={0} y1={-6} x2={0} y2={14} />
        </g>
      );
    case "the-world":
      return (
        <g {...s}>
          <ellipse cx={0} cy={0} rx={13} ry={17} />
          <ellipse cx={0} cy={0} rx={10} ry={14} strokeDasharray="3 3" />
          <path d="M 0 -4 L 1.8 -0.6 L 5.6 -0.6 L 2.6 1.9 L 3.8 5.6 L 0 3.4 L -3.8 5.6 L -2.6 1.9 L -5.6 -0.6 L -1.8 -0.6 Z" {...f} />
          <circle cx={0} cy={-17} r={1.6} {...f} />
          <circle cx={13} cy={0} r={1.6} {...f} />
          <circle cx={-13} cy={0} r={1.6} {...f} />
          <circle cx={0} cy={17} r={1.6} {...f} />
        </g>
      );
    default:
      return <circle cx={0} cy={0} r={12} {...s} />;
  }
}

/* ---------- tata letak pip angka 1–10 (unit relatif tengah) ---------- */

const PIPS: Record<number, Array<[number, number]>> = {
  1: [[0, 0]],
  2: [[0, -13], [0, 13]],
  3: [[0, -15], [-10, 8], [10, 8]],
  4: [[-10, -13], [10, -13], [-10, 13], [10, 13]],
  5: [[-10, -13], [10, -13], [0, 0], [-10, 13], [10, 13]],
  6: [[-10, -15], [-10, 0], [-10, 15], [10, -15], [10, 0], [10, 15]],
  7: [[-10, -16], [-10, -2], [-10, 12], [10, -16], [10, -2], [10, 12], [0, -2]],
  8: [[-10, -17], [-10, -6], [-10, 5], [-10, 16], [10, -17], [10, -6], [10, 5], [10, 16]],
  9: [[-10, -17], [-10, -6], [-10, 5], [-10, 16], [10, -17], [10, -6], [10, 5], [10, 16], [0, 0]],
  10: [[-10, -17], [-10, -6], [-10, 5], [-10, 16], [10, -17], [10, -6], [10, 5], [10, 16], [0, -13], [0, 13]],
};

function pipScaleFor(number: number): number {
  if (number <= 3) return 0.58;
  if (number >= 9) return 0.4;
  return 0.47;
}

function CourtEmblem({ number }: { number: number }) {
  const s = { stroke: GOLD_2, strokeWidth: 1.5, fill: "none" as const, strokeLinecap: "round" as const };
  if (number === 11) return <rect x={-3} y={-3} width={6} height={6} transform="rotate(45)" {...s} />;
  if (number === 12)
    return (
      <g {...s}>
        <path d="M -7 2 Q 0 -6 7 2" />
        <line x1={-7} y1={2} x2={7} y2={2} />
      </g>
    );
  if (number === 13)
    return (
      <g {...s}>
        <path d="M -7 3 L 0 -4 L 7 3" />
      </g>
    );
  return (
    <g {...s}>
      <path d="M -8 3 L -8 -3 L -4 0 L 0 -4 L 4 0 L 8 -3 L 8 3 Z" />
    </g>
  );
}

/* ---------- panel art utama ---------- */

export function CardArt({ card }: { card: TarotCard }) {
  const nameLines = splitName(card.name);
  const isMajor = card.arcana === "major";
  const isCourt = card.arcana === "minor" && (card.number ?? 0) > 10;

  return (
    <svg
      className="tarot-art"
      viewBox="0 0 100 170"
      role="img"
      aria-label={`Kartu ${card.name}`}
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <linearGradient id={`bg-${card.id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1b1533" />
          <stop offset="100%" stopColor="#100d20" />
        </linearGradient>
      </defs>

      <rect width="100" height="170" fill={`url(#bg-${card.id})`} />
      <rect x="1" y="1" width="98" height="168" rx="8" fill="none" stroke={EDGE} strokeWidth="0.8" opacity="0.7" />
      <rect x="5" y="5" width="90" height="160" rx="5" fill="none" stroke={GOLD} strokeWidth="1.1" />
      <rect x="8.5" y="8.5" width="83" height="153" rx="3" fill="none" stroke={GOLD} strokeWidth="0.4" opacity="0.45" />

      {[
        [8.5, 8.5],
        [91.5, 8.5],
        [8.5, 161.5],
        [91.5, 161.5],
      ].map(([cx, cy], i) => (
        <rect
          key={i}
          x={cx - 1.6}
          y={cy - 1.6}
          width={3.2}
          height={3.2}
          transform={`rotate(45 ${cx} ${cy})`}
          fill={GOLD}
          opacity="0.9"
        />
      ))}

      {isMajor ? (
        <text
          x="50"
          y="23"
          textAnchor="middle"
          fontSize="9"
          letterSpacing="3"
          fill={GOLD_2}
          style={{ fontFamily: "var(--font-display), serif" }}
        >
          {ROMAN[card.number] ?? card.number}
        </text>
      ) : (
        <g transform="translate(50 17)">
          <SuitGlyph suit={card.suit!} scale={0.5} />
        </g>
      )}

      {isMajor ? (
        <g transform="translate(50 82)">
          <MajorGlyph id={card.id} />
        </g>
      ) : isCourt ? (
        <g transform="translate(50 76)">
          <SuitGlyph suit={card.suit!} scale={1.05} />
          <g transform="translate(0 27)">
            <CourtEmblem number={card.number!} />
          </g>
        </g>
      ) : (
        <g transform="translate(50 80)">
          {PIPS[card.number ?? 1].map(([dx, dy], i) => (
            <g key={i} transform={`translate(${dx} ${dy})`}>
              <SuitGlyph suit={card.suit!} scale={pipScaleFor(card.number ?? 1)} />
            </g>
          ))}
        </g>
      )}

      <line x1="31" y1="136" x2="69" y2="136" stroke={GOLD} strokeWidth="0.5" opacity="0.55" />
      {nameLines.map((line, i) => (
        <text
          key={i}
          x="50"
          y={149 + i * 10}
          textAnchor="middle"
          fontSize="7.6"
          letterSpacing="0.6"
          fill={CREAM}
          style={{ fontFamily: "var(--font-display), serif" }}
        >
          {line}
        </text>
      ))}
    </svg>
  );
}

/* ---------- punggung kartu ---------- */

export function CardBack() {
  return (
    <svg
      className="tarot-art"
      viewBox="0 0 100 170"
      role="img"
      aria-label="Punggung kartu tarot"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <linearGradient id="back-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#211a3e" />
          <stop offset="100%" stopColor="#120f26" />
        </linearGradient>
        <pattern id="back-lattice" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <path d="M 0 0 H 14 M 0 0 V 14" stroke="#3b3160" strokeWidth="0.7" fill="none" />
        </pattern>
      </defs>
      <rect width="100" height="170" fill="url(#back-bg)" />
      <rect width="100" height="170" fill="url(#back-lattice)" />
      <rect x="5" y="5" width="90" height="160" rx="5" fill="none" stroke={GOLD} strokeWidth="1.1" />
      <rect x="8.5" y="8.5" width="83" height="153" rx="3" fill="none" stroke={GOLD} strokeWidth="0.4" opacity="0.45" />

      <g transform="translate(50 85)">
        <path d="M 0 -30 L 7 -7 L 30 0 L 7 7 L 0 30 L -7 7 L -30 0 L -7 -7 Z" fill="none" stroke={GOLD} strokeWidth="1.4" />
        <path d="M 0 -18 L 4.2 -4.2 L 18 0 L 4.2 4.2 L 0 18 L -4.2 4.2 L -18 0 L -4.2 -4.2 Z" fill={GOLD} opacity="0.9" />
        <circle cx="0" cy="0" r="4" fill="#120f26" />
      </g>

      <path d="M 54 26 A 9 9 0 1 0 58 38 A 7 7 0 1 1 54 26 Z" fill={GOLD} opacity="0.85" transform="translate(-4 4)" />
      <path d="M 46 136 A 9 9 0 1 1 42 148 A 7 7 0 1 0 46 136 Z" fill={GOLD} opacity="0.85" transform="translate(4 -4)" />

      {[[20, 30], [80, 30], [20, 140], [80, 140]].map(([cx, cy], i) => (
        <circle key={i} cx={cx} cy={cy} r={1.8} fill={GOLD_2} opacity="0.8" />
      ))}
      {[[14, 85], [86, 85]].map(([cx, cy], i) => (
        <rect key={i} x={cx - 1.6} y={cy - 1.6} width={3.2} height={3.2} transform={`rotate(45 ${cx} ${cy})`} fill={GOLD} opacity="0.8" />
      ))}
    </svg>
  );
}
