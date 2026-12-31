import { TAROT_CARDS, type TarotCard } from "@/data/cards";

/** Hash string → uint32 (FNV-1a). */
export function hashString(str: string): number {
  let h = 0x811c9dc5;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return h >>> 0;
}

/** PRG deterministik (mulberry32). Hasil yang sama untuk seed yang sama. */
export function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Tanggal hari ini dalam format "YYYY-MM-DD" (zona lokal). */
export function todayKey(d: Date = new Date()): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

export type DrawnCard = {
  card: TarotCard;
  reversed: boolean;
};

/** Kartu harian: sama untuk semua orang di tanggal yang sama, beda tiap hari. */
export function dailyDraw(dateKey: string = todayKey()): DrawnCard {
  const rng = mulberry32(hashString(`tarotmistik-${dateKey}`));
  const card = TAROT_CARDS[Math.floor(rng() * TAROT_CARDS.length)];
  return { card, reversed: rng() < 0.35 };
}

/** Shuffle deck dengan seed — urutan sama untuk seed yang sama. */
export function shuffledDeck(seed: number): TarotCard[] {
  const rng = mulberry32(seed);
  const deck = [...TAROT_CARDS];
  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [deck[i], deck[j]] = [deck[j], deck[i]];
  }
  return deck;
}

/** Orientasi (reversed atau tidak) untuk n kartu, deterministik dari seed. */
export function orientations(seed: number, count: number): boolean[] {
  const rng = mulberry32(seed ^ 0x9e3779b9);
  return Array.from({ length: count }, () => rng() < 0.35);
}
