import { MINOR_ARCANA } from "./minor";

export type Suit = "wands" | "cups" | "swords" | "pentacles";

export type Arcana = "major" | "minor";

export type TarotCard = {
  /** id unik, contoh: "the-moon", "cups-7" */
  id: string;
  /** nama kartu dalam bahasa Indonesia */
  name: string;
  arcana: Arcana;
  /** hanya untuk minor arcana */
  suit?: Suit;
  /** nomor kartu: major 0–21, minor 1–14 */
  number: number;
  keywords: string[];
  /** makna dalam orientasi normal, bahasa santai */
  upright: string;
  /** makna dalam orientasi terbalik */
  reversed: string;
};

/**
 * 22 kartu Major Arcana — tulang punggung deck.
 * Copy ditulis gaya "teman yang lagi ngobrol", bukan bahasa dewa-dewi.
 */
export const MAJOR_ARCANA: TarotCard[] = [
  {
    id: "the-fool",
    name: "Sang Bodoh",
    arcana: "major",
    number: 0,
    keywords: ["awal baru", "keberanian", "spontan"],
    upright:
      "Hari yang pas buat melangkah tanpa mikir kelamaan. Sesuatu yang baru lagi nungguin kamu — geser aja dulu, jalanan bakal kebentuk sambil jalan.",
    reversed:
      "Cek dulu nih: kamu lagi gegabah, atau justru takut banget buat mulai? Keduanya sama-sama bikin melenceng. Ambil jalan tengah: siapin dikit, terus melangkah.",
  },
  {
    id: "the-magician",
    name: "Sang Penyihir",
    arcana: "major",
    number: 1,
    keywords: ["aksi", "potensi", "fokus"],
    upright:
      "Semua alat yang kamu butuhin udah ada di tangan kamu sekarang. Tinggal eksekusi — jangan cuma nyusun rencana, gerakin!",
    reversed:
      "Niatnya bagus, tapi energinya nyasar ke mana-mana. Pastikan kamu jalanin apa yang kamu ucapkan, bukan cuma jago ngomong doang.",
  },
  {
    id: "the-high-priestess",
    name: "Pendeta Wanita Agung",
    arcana: "major",
    number: 2,
    keywords: ["intuisi", "misteri", "batin"],
    upright:
      "Jawabannya bukan di luar sana, tapi di feeling kamu. Tarik napas, dengerin suara batin — kamu lebih tau dari yang kamu kira.",
    reversed:
      "Kamu kebanyakan dengerin orang lain sampai suara kamu sendiri keburu kebisingi. Sedikit waktu sepi itu bukan hal buruk, lho.",
  },
  {
    id: "the-empress",
    name: "Sang Maharani",
    arcana: "major",
    number: 3,
    keywords: ["kelimpahan", "kreativitas", "perawatan"],
    upright:
      "Masa subur buat ide, proyek, dan hubungan. Rawat apa yang udah kamu mulai — dan boleh banget nyayangin diri sendiri dulu.",
    reversed:
      "Perhatian ke diri sendiri kurang, ya? Kamu gak bisa ngeteh dari teko yang kosong. Isi dulu diri kamu, baru bagi ke orang lain.",
  },
  {
    id: "the-emperor",
    name: "Sang Maharaja",
    arcana: "major",
    number: 4,
    keywords: ["struktur", "disiplin", "stabilitas"],
    upright:
      "Waktunya jadi versi dewasa dari diri kamu: bikin aturan, jaga batasan, pegang kendali. Struktur itu bikin aman, bukan bikin boring.",
    reversed:
      "Kontrol berlebihan malah jadi masalah — mau mode diktator, atau malah gak mau komitmen sama sekali. Coba fleksibel dikit.",
  },
  {
    id: "the-hierophant",
    name: "Sang Guru",
    arcana: "major",
    number: 5,
    keywords: ["tradisi", "belajar", "pedoman"],
    upright:
      "Kadang jawaban lama masih relevan. Belajar dari orang yang udah lebih dulu jalan, atau ikutin cara yang udah terbukti berhasil.",
    reversed:
      "Aturan lama mulai kepanjangan di badan kamu. Gak semua tradisi wajib diikuti — boleh kok nanya, \"kenapa sih harus?\"",
  },
  {
    id: "the-lovers",
    name: "Sang Kekasih",
    arcana: "major",
    number: 6,
    keywords: ["cinta", "pilihan", "harmoni"],
    upright:
      "Soal hati, ada yang berjalan sesuai harapan. Tapi kartu ini juga soal pilihan: pilih yang bikin kamu utuh, bukan cuma yang nyaman.",
    reversed:
      "Ada ketidaksesuaian antara nilai kamu dan arah yang lagi diambil. Jangan pilih asal cepat selesai — utamakan yang sejalan sama hati kamu.",
  },
  {
    id: "the-chariot",
    name: "Kereta Perang",
    arcana: "major",
    number: 7,
    keywords: ["tekad", "kemenangan", "kemajuan"],
    upright:
      "Momentumnya dapet! Pegang stangnya, fokus ke garis finish. Kamu menang justru karena gak nyeleh-in kendali.",
    reversed:
      "Kamu mau kejar dua arah sekaligus, akhirnya nyangkut di tengah. Pilih satu dulu — terlalu agresif malah semuanya berantakan.",
  },
  {
    id: "strength",
    name: "Kekuatan",
    arcana: "major",
    number: 8,
    keywords: ["keberanian lembut", "kesabaran", "daya tahan"],
    upright:
      "Kekuatan sejati bukan soal ngeram, tapi soal sabar dan penuh kasih. Kamu lebih kuat dari yang keliatan di luar.",
    reversed:
      "Ragu-ragu di dalam diri lagi kalah-kalahan. Kamu gak perlu maksa diri — rawat dulu energinya, terus coba lagi pelan-pelan.",
  },
  {
    id: "the-hermit",
    name: "Sang Pertapa",
    arcana: "major",
    number: 9,
    keywords: ["refleksi", "soliter", "pencarian makna"],
    upright:
      "Narik diri sejenak itu bukan menghindar. Kamu butuh ruang buat mikir jernih — jawaban terbaik sering muncul pas lagi sepi.",
    reversed:
      "Sepi kepanjangan bisa jadi isolasi. Buka dikit pintunya — ada orang yang nungguin kamu cerita kok.",
  },
  {
    id: "wheel-of-fortune",
    name: "Roda Keberuntungan",
    arcana: "major",
    number: 10,
    keywords: ["perubahan", "siklus", "titik balik"],
    upright:
      "Rodanya muter ke arah yang bagus buat kamu. Perubahan datang — nyambut aja, karena arahnya lagi ke atas.",
    reversed:
      "Rodanya lagi lewat bagian yang berat. Ini bukan berarti kamu gagal — ini cuma siklus. Tahan dulu, bagian turun ini bagian dari naiknya.",
  },
  {
    id: "justice",
    name: "Keadilan",
    arcana: "major",
    number: 11,
    keywords: ["keadilan", "kebenaran", "keseimbangan"],
    upright:
      "Apa yang kamu tanam, itu yang kamu panen — termasuk tanggung jawabnya. Mulai dari jujur sama diri sendiri dulu.",
    reversed:
      "Ada yang gak adil dan kamu ngerasain. Atau... justru kamu lagi ngindarin tanggung jawab? Hadapin pake kepala dingin.",
  },
  {
    id: "the-hanged-man",
    name: "Manusia Tergantung",
    arcana: "major",
    number: 12,
    keywords: ["perspektif baru", "jeda", "penyerahan"],
    upright:
      "Ternyata mandek juga bagian dari proses. Coba lihat situasi dari sudut yang beda — ada yang kelewat kalau kamu buru-buru.",
    reversed:
      "Jeda kepanjangan bisa jadi alasan buat gak pernah move on. Kemungkinan kamu udah tau jawabannya, cuma nunggu momen yang nyaman.",
  },
  {
    id: "death",
    name: "Kematian",
    arcana: "major",
    number: 13,
    keywords: ["akhir", "transformasi", "melepas"],
    upright:
      "Tenang, ini bukan soal kematian fisik — tapi sesuatu memang udah waktunya selesai. Lepasin, karena yang baru gak bisa masuk kalau pintunya masih dipepet.",
    reversed:
      "Kamu masih megang-megang sesuatu yang udah selesai. Takut kehilangan itu wajar, tapi ditahan-tahan cuma nunda sakitnya.",
  },
  {
    id: "temperance",
    name: "Kesederhanaan",
    arcana: "major",
    number: 14,
    keywords: ["keseimbangan", "moderasi", "kesabaran"],
    upright:
      "Gak usah all-in, gak usah stop juga — di tengah itu sweet spot-nya. Nge-campur dua hal yang beda bisa jadi resep yang pas.",
    reversed:
      "Ada yang berlebihan hidup kamu: kerja, jajan, scroll, apa pun itu. Reset kecil ke ritme yang lebih sehat bakal ngebantu banget.",
  },
  {
    id: "the-devil",
    name: "Sang Iblis",
    arcana: "major",
    number: 15,
    keywords: ["keterikatan", "godaan", "pola lama"],
    upright:
      "Ada yang nempel ke kamu berlebihan: kebiasaan, orang, atau rasa aman palsu. Kartu ini nanyain satu hal: apa sih yang lagi nahan kamu bebas?",
    reversed:
      "Rantainya mulai lepas. Kamu udah sadar pola yang selama ini nahan kamu — dan langkah buat lepas ada di tangan kamu sendiri.",
  },
  {
    id: "the-tower",
    name: "Menara",
    arcana: "major",
    number: 16,
    keywords: ["guncangan", "kejutan", "fondasi palsu"],
    upright:
      "Struktur yang udah rapuh bakal roboh — sakit sih, tapi justru ngebebasin. Sesuatu yang runtuh berarti memang layak runtuh.",
    reversed:
      "Kamu dapat gempa kecil yang masih bisa kamu atur. Lebih baik bongkar pelan-pelan sekarang daripada nunggu robohnya mendadak.",
  },
  {
    id: "the-star",
    name: "Bintang",
    arcana: "major",
    number: 17,
    keywords: ["harapan", "pemulihan", "inspirasi"],
    upright:
      "Malam masih gelap, tapi bintangnya keliatan. Luka kamu mulai sembuh, semangat balik pelan-pelan. Ini tanda baik — percaya aja dulu.",
    reversed:
      "Harapan lagi tipis-tipis, ya? Gak apa-apa buat gak optimis terus. Cukup satu langkah kecil hari ini, sisanya menyusul.",
  },
  {
    id: "the-moon",
    name: "Bulan",
    arcana: "major",
    number: 18,
    keywords: ["ilusi", "intuisi", "ketidakpastian"],
    upright:
      "Semuanya gak selurus kelihatannya — termasuk pikiran kamu di jam 2 pagi. Jangan buru-buru nyimpulin, tapi dengerin juga intuisi kamu.",
    reversed:
      "Kabutnya mulai tipis. Kebingungan yang tadi serem sekarang mulai keliatan bentuknya. Kamu lagi keluar dari keadaan yang nge-duceung-in.",
  },
  {
    id: "the-sun",
    name: "Matahari",
    arcana: "major",
    number: 19,
    keywords: ["sukacita", "kesuksesan", "kejelasan"],
    upright:
      "Yeay, kartu paling terang di deck! Hal yang lagi kamu kerjakan lagi jalan sesuai arahnya — nikmatin, ini masa panen kebahagiaan.",
    reversed:
      "Matahari masih ada, cuma ketutup awan tipis. Optimismemu kena lelah aja. Istirahat sebentar, terus jalan lagi — jangan berhenti.",
  },
  {
    id: "judgement",
    name: "Penghakiman",
    arcana: "major",
    number: 20,
    keywords: ["kebangkitan", "evaluasi", "panggilan"],
    upright:
      "Ada panggilan buat naik level. Evaluasi apa yang udah lewat tanpa menghakimi diri berlebihan — terus jawab panggilannya.",
    reversed:
      "Self-judgment kamu lagi terlalu kasar. Kamu nimbang diri sendiri pake timbangan orang lain — taruh turun aja, gak penting itu.",
  },
  {
    id: "the-world",
    name: "Dunia",
    arcana: "major",
    number: 21,
    keywords: ["penyelesaian", "keutuhan", "pencapaian"],
    upright:
      "Satu bab selesai, dan selesai dengan bagus. Rayain dulu sebelum buka bab baru — kamu pantes dapet itu.",
    reversed:
      "Hampir selesai, tapi ada satu bagian kecil yang bolong. Gak usah ganti seluruh rencana — tutup yang kurang itu, lalu jalan lagi.",
  },
];

/** Deck lengkap: Major + Minor Arcana. */
export const TAROT_CARDS: TarotCard[] = [
  ...MAJOR_ARCANA,
  ...MINOR_ARCANA,
];

export const CARD_BY_ID: Map<string, TarotCard> = new Map(
  TAROT_CARDS.map((c) => [c.id, c]),
);
