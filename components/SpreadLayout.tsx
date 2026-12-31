import type { Spread } from "@/data/spreads";
import type { TarotCard as TarotCardData } from "@/data/cards";
import { cn } from "@/lib/cn";
import { TarotCard } from "@/components/TarotCard";

export type LayoutSlot = {
  card?: TarotCardData;
  reversed?: boolean;
  revealed: boolean;
  next: boolean;
};

type SpreadLayoutProps = {
  spread: Spread;
  slots: LayoutSlot[];
  onSlotClick?: (position: number) => void;
  cardSize?: number;
};

function heightFor(spread: Spread): string {
  switch (spread.id) {
    case "quick":
      return "min(64vw, 300px)";
    case "three":
      return "min(52vw, 240px)";
    case "star":
      return "min(92vw, 500px)";
    case "celtic":
      return "min(110vw, 600px)";
  }
}

function SlotLabel({
  pos,
  isNext,
}: {
  pos: Spread["positions"][number];
  isNext: boolean;
}) {
  return (
    <p
      title={pos.hint}
      className={cn(
        "mx-auto mt-2 w-24 text-center text-[11px] leading-tight",
        isNext ? "text-oxblood" : "text-ink-2",
      )}
    >
      {isNext && <span className="mr-0.5 text-oxblood">◆ </span>}
      {pos.label}
    </p>
  );
}

export function SpreadLayout({
  spread,
  slots,
  onSlotClick,
  cardSize = 84,
}: SpreadLayoutProps) {
  const isCeltic = spread.id === "celtic";
  const hasAnyNext = slots.some((s) => s.next);

  return (
    <>
      {/* ---------- meja + kartu (desktop, semua spread) ---------- */}
      <div
        className="stage-frame relative mx-auto w-full max-w-[880px] rounded-[3px] px-4"
        style={{ height: heightFor(spread) }}
      >
        {[0, 1, 2, 3].map((c) => (
          <span
            key={c}
            aria-hidden="true"
            className="stage-corner"
            style={[
              { left: 4, top: 4 },
              { right: 4, top: 4 },
              { left: 4, bottom: 4 },
              { right: 4, bottom: 4 },
            ][c] as React.CSSProperties}
          />
        ))}
        {spread.positions.map((pos, i) => {
          const slot = slots[i] ?? { revealed: false, next: false };
          return (
            <div
              key={i}
              className="absolute"
              style={{
                left: `${pos.x + (pos.crossed ? 8 : 0)}%`,
                top: `${pos.y}%`,
                transform: "translate(-50%, -50%)",
                zIndex: pos.crossed ? 2 : 1,
              }}
            >
              <div style={pos.crossed ? { transform: "rotate(90deg)" } : undefined}>
                <TarotCard
                  width={cardSize}
                  card={slot.card}
                  reversed={slot.reversed}
                  revealed={slot.revealed}
                  onClick={slot.next && onSlotClick ? () => onSlotClick(i) : undefined}
                  ariaLabel={pos.label}
                  className={cn(
                    slot.next &&
                      hasAnyNext &&
                      "rounded-[6px] ring-2 ring-oxblood/70 ring-offset-3 ring-offset-paper-3/0",
                  )}
                />
              </div>
              {!pos.crossed && <SlotLabel pos={pos} isNext={slot.next} />}
            </div>
          );
        })}
      </div>

      {/* ---------- versi mobile khusus celtic ---------- */}
      {isCeltic && (
        <div className="mt-4 grid grid-cols-2 gap-3 md:hidden">
          {spread.positions.map((pos, i) => {
            const slot = slots[i] ?? { revealed: false, next: false };
            return (
              <div key={i} className="flex flex-col items-center">
                <TarotCard
                  width={72}
                  card={slot.card}
                  reversed={slot.reversed}
                  revealed={slot.revealed}
                  onClick={slot.next && onSlotClick ? () => onSlotClick(i) : undefined}
                  ariaLabel={pos.label}
                  className={cn(
                    slot.next && "rounded-[6px] ring-2 ring-oxblood/70",
                  )}
                />
                <SlotLabel pos={pos} isNext={slot.next} />
              </div>
            );
          })}
        </div>
      )}
    </>
  );
}
