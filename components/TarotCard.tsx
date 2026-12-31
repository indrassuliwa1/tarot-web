"use client";

import type { TarotCard } from "@/data/cards";
import { cn } from "@/lib/cn";
import { CardArt, CardBack } from "./CardArt";

type TarotCardProps = {
  /** kartu yang ditampilkan di sisi depan; undefined = punggung permanen */
  card?: TarotCard;
  /** orientasi terbalik */
  reversed?: boolean;
  /** apakah sisi depan sedang terbuka */
  revealed?: boolean;
  onClick?: () => void;
  className?: string;
  /** lebar dalam px — kontrol ukuran kartu */
  width?: number;
  /** label posisi untuk aksesibilitas */
  label?: string;
  ariaLabel?: string;
};

export function TarotCard({
  card,
  reversed = false,
  revealed = false,
  onClick,
  className,
  width,
  ariaLabel,
}: TarotCardProps) {
  return (
    <div
      className={cn("tarot-card", onClick && "cursor-pointer", className)}
      style={width !== undefined ? { width, maxWidth: "100%" } : undefined}
      onClick={onClick}
      role={onClick ? "button" : undefined}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={
        onClick
          ? (e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onClick();
              }
            }
          : undefined
      }
      aria-label={ariaLabel}
    >
      <div className={cn("tarot-inner", revealed && "is-flipped")}>
        <div className="tarot-face" aria-hidden={revealed || undefined}>
          <CardBack />
        </div>
        <div
          className={cn(
            "tarot-face tarot-face-front",
            reversed && "is-reversed",
          )}
          aria-hidden={!revealed || undefined}
        >
          {card && <CardArt card={card} />}
        </div>
      </div>
    </div>
  );
}
