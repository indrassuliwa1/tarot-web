export type SpreadPosition = {
  label: string;
  hint: string;
  /** posisi layout dalam persen dari kontainer spread */
  x: number;
  y: number;
  /** kartu terletak melintang (diputar 90°) — khusus Celtic Cross */
  crossed?: boolean;
};

export type Spread = {
  id: "quick" | "three" | "star" | "celtic";
  name: string;
  desc: string;
  positions: SpreadPosition[];
};

export const SPREADS: Spread[] = [
  {
    id: "quick",
    name: "Jawaban Cepat",
    desc: "Satu kartu, satu jawaban jujur. Pas buat pertanyaan hari ini.",
    positions: [
      {
        label: "Kartu kamu",
        hint: "Fokus pada satu pertanyaan, biarkan kartu ini bicara.",
        x: 50,
        y: 50,
      },
    ],
  },
  {
    id: "three",
    name: "Lalu – Kini – Nanti",
    desc: "Tiga kartu untuk melihat alur cerita dari masa lalu ke depan.",
    positions: [
      { label: "Lalu", hint: "Apa yang sudah terjadi dan membentuk situasi ini.", x: 20, y: 50 },
      { label: "Kini", hint: "Energi yang sedang kamu bawa sekarang.", x: 50, y: 50 },
      { label: "Nanti", hint: "Ke mana arah ini membawa kalau jalan terus.", x: 80, y: 50 },
    ],
  },
  {
    id: "star",
    name: "Bintang Lima",
    desc: "Lima kartu: diri, tantangan, bantuan, fondasi, dan arah.",
    positions: [
      { label: "Arah", hint: "Ke mana langkah kamu membawa.", x: 50, y: 16 },
      { label: "Tantangan", hint: "Hambatan yang perlu dilalui.", x: 85, y: 45 },
      { label: "Fondasi", hint: "Apa yang menopang kamu saat ini.", x: 68, y: 84 },
      { label: "Bantuan", hint: "Sumber kekuatan yang bisa kamu pakai.", x: 32, y: 84 },
      { label: "Diri", hint: "Kondisi kamu di titik ini.", x: 15, y: 45 },
    ],
  },
  {
    id: "celtic",
    name: "Celtic Cross",
    desc: "Sepuluh kartu untuk pertanyaan besar. Ambil waktu, jangan buru-buru.",
    positions: [
      { label: "Situasi", hint: "Inti dari persoalan kamu sekarang.", x: 36, y: 48 },
      { label: "Penyeberang", hint: "Apa yang melintang dan menguji situasi ini.", x: 36, y: 48, crossed: true },
      { label: "Akar", hint: "Dasar yang jauh di bawah, kadang tak disadari.", x: 36, y: 88 },
      { label: "Baru Lalu", hint: "Yang baru saja lewat dan masih terasa.", x: 18, y: 48 },
      { label: "Mahkota", hint: "Pikiran atau tujuan di atas kepala kamu.", x: 36, y: 12 },
      { label: "Depan", hint: "Yang datang berikutnya di jalur ini.", x: 54, y: 48 },
      { label: "Diri", hint: "Sikap dan peran kamu dalam persoalan ini.", x: 70, y: 88 },
      { label: "Lingkungan", hint: "Orang dan suasana di sekitar kamu.", x: 82, y: 88 },
      { label: "Harapan/Takut", hint: "Yang kamu harapkan atau takutkan sekaligus.", x: 94, y: 88 },
      { label: "Hasil", hint: "Ke mana semua ini berujung.", x: 82, y: 12 },
    ],
  },
];

export const SPREAD_BY_ID: Record<Spread["id"], Spread> = Object.fromEntries(
  SPREADS.map((s) => [s.id, s]),
) as Record<Spread["id"], Spread>;
