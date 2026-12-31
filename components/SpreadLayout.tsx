import type { TarotCard as TarotCardData } from "@/data/cards";
import type { Spread } from "@/data/spreads";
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
  /** panjang slots = jumlah posisi; index = nomor posisi */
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
      className={cn(
        "mt-2 text-center text-[11px] leading-tight",
        isNext ? "text-gold-2" : "text-muted",
        "w-24 mx-auto",
      )}
      title={pos.hint}
    >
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

  return (
    <>
      {/* ---------- layout desktop (semua spread) ---------- */}
      <div
        className={cn("relative mx-auto w-full max-w-[880px]", !isCeltic && "block")}
        style={{ height: heightFor(spread) }}
      >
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
                      "ring-2 ring-gold/80 ring-offset-4 ring-offset-transparent rounded-[10px]",
                  )}
                />
              </div>
              {!pos.crossed && <SlotLabel pos={pos} isNext={slot.next} />}
            </div>
          );
        })}
      </div>

      {/* ---------- versi mobile khusus celtic (deret vertikal) ---------- */}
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
                    slot.next && "ring-2 ring-gold/80 rounded-[10px]",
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
