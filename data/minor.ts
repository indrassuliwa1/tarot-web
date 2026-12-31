import type { Suit, TarotCard } from "./cards";

export const SUITS: Record<
  Suit,
  { name: string; element: string; vibe: string }
> = {
  wands: {
    name: "Tongkat",
    element: "api",
    vibe: "gairah, aksi, dan kreativitas",
  },
  cups: {
    name: "Cangkir",
    element: "air",
    vibe: "emosi, hubungan, dan intuisi",
  },
  swords: {
    name: "Pedang",
    element: "udara",
    vibe: "pikiran, konflik, dan kebenaran",
  },
  pentacles: {
    name: "Koin",
    element: "tanah",
    vibe: "kerja, uang, dan materi",
  },
};

const NUMBER_NAMES: Record<number, string> = {
  1: "As",
  2: "Dua",
  3: "Tiga",
  4: "Empat",
  5: "Lima",
  6: "Enam",
  7: "Tujuh",
  8: "Delapan",
  9: "Sembilan",
  10: "Sepuluh",
  11: "Bujang",
  12: "Bidadari",
  13: "Ksatria",
  14: "Ratu",
};

/** kartu istana (11–14) pakai nama sendiri, bukan angka */
const COURT_NAMES: Record<number, string> = {
  11: "Bujang",
  12: "Bidadari",
  13: "Ksatria",
  14: "Ratu",
};

type MinorSpec = {
  suit: Suit;
  cards: {
    number: number;
    keywords: string[];
    upright: string;
    reversed: string;
  }[];
};

const SPECS: MinorSpec[] = [
  {
    suit: "wands",
    cards: [
      {
        number: 1,
        keywords: ["percikan", "inspirasi", "awal"],
        upright:
          "Ada percikan api baru di diri kamu — ide atau gairah yang baru nyala. Gak perlu langsung besar, yang penting jaga nyala dulu.",
        reversed:
          "Sumbunya keburu basah — ide ada tapi mood-nya gak ngikut. Tunda dikit boleh, tapi jangan sampai padam, ya.",
      },
      {
        number: 2,
        keywords: ["perencanaan", "pilihan", "pandangan jauh"],
        upright:
          "Kamu lagi berdiri di persimpangan dan udah mulai bikin peta. Bagus — tapi ingat, peta yang paling bagus pun tetap harus dijalanin.",
        reversed:
          "Takut keluar dari zona nyaman bikin rencananya gak jadi-jadi. Kadang jawabannya sederhana: coba dulu yang kecil.",
      },
      {
        number: 3,
        keywords: ["perluasan", "kemajuan", "ekspektasi"],
        upright:
          "Kapal kamu udah berlayar — proyek atau rencana lagi bergerak maju. Lihat hasil awalnya, terus tingkatkan pelan-pelan.",
        reversed:
          "Rencana keluar gak sesuai ekspektasi. Bukan gagal, cuma butuh penyesuaian arah — cek ulang jalan yang lagi diambil.",
      },
      {
        number: 4,
        keywords: ["perayaan", "kebersamaan", "kestabilan senang"],
        upright:
          "Ada alasan buat seneng bareng: kabar baik, keberhasilan kecil, atau reuni yang hangat. Nikmatin momennya, gak usah buru-buru.",
        reversed:
          "Kamu ngerayain terlalu dini, atau justru melewatkan momen bahagia karena sibuk mikirin besok. Duduk dulu, rayain yang udah selesai.",
      },
      {
        number: 5,
        keywords: ["kompetisi", "friksi", "kegaduhan"],
        upright:
          "Suasana lagi ramai dan agak rame: beda pendapat, saingan, atau debat kecil. Selama fokusnya ke solusi, ini bisa jadi bahan bakar.",
        reversed:
          "Gaduh yang gak produktif — mau nghindarin konflik, atau malah nambahin bensin? Tarik diri sebentar bisa jadi strategi, bukan kalah.",
      },
      {
        number: 6,
        keywords: ["pengakuan", "kemenangan", "dukungan"],
        upright:
          "Kerja keras kamu mulai keliatan sama orang. Ada pujian, dukungan, atau peran baru — terima dengan kepala tegak.",
        reversed:
          "Layaknya kamu kekurangan pengakuan, atau takut ambil piring pujian yang ditawarin. Kamu boleh berbangga, lho.",
      },
      {
        number: 7,
        keywords: ["mempertahankan", "bertahan", "posisi"],
        upright:
          "Kamu lagi di posisi bagus dan harus jaga itu. Nggih, ini butuh usaha — tapi kamu udah buktiin bisa di lapangan.",
        reversed:
          "Lelah bantu perang terus-menerus? Kadang mundur selangkah itu strategis, bukan nyerah. Cek lagi: layakkah buatan yang lagi dipertahankan?",
      },
      {
        number: 8,
        keywords: ["kecepatan", " momentum", "kabar"],
        upright:
          "Segalanya bergerak cepat: berita datang, perjalanan muncul, progres ngebut. Pegang erat, tapi jangan sampai lepas kendali.",
        reversed:
          "Ada penundaan dan kabar yang molor. Jangan maksa pace-nya — paksa terus malah capek sendiri. Atur ulang ritme.",
      },
      {
        number: 9,
        keywords: ["ketahanan", "hampir sampai", "waspadai"],
        upright:
          "Kamu di mil terakhir — capek itu normal. Gak usah ganti strategi sekarang, tinggal tahan dikit lagi sampai garis finish.",
        reversed:
          "Batas kamu udah mentok. Tetap jalan itu pilihan, tapi cek dulu: gak mungkin sebagian beban bisa diturunin dulu, kan?",
      },
      {
        number: 10,
        keywords: ["beban berlebih", "tanggung jawab", "batas"],
        upright:
          "Kamu bawa terlalu banyak beban sekaligus — dan ngerasa wajib bisa semuanya. Sebelum roboh, pelajari: mana yang bisa dibagikan?",
        reversed:
          "Kamu mulai naro turun beberapa beban dan merasakan bedanya. Lanjutkan: gak semua tanggung jawab itu milik kamu.",
      },
      {
        number: 11,
        keywords: ["semangat", "petualangan", "kejujuran"],
        upright:
          "Energi kamu panas dan jujur — cocok buat coba hal baru atau ngomongin perasaan tanpa dibungkus-bungkus.",
        reversed:
          "Impulsif banget hari ini. Sebelum 'kirim' keputusan penting, baca ulang sekali lagi — panas itu cepat dingin, keputusan gak.",
      },
      {
        number: 12,
        keywords: ["gairah", "keberanian", "magnetis"],
        upright:
          "Kehadiran kamu lagi menarik perhatian. Gairah kamu nyambung — pakai buat mendekati orang, ide, atau panggung yang kamu tuju.",
        reversed:
          "Percaya diri turun, atau kamu malah jadi terlalu agresif. Gak perlu berubah jadi orang lain — cuma butuh atur volume-nya.",
      },
      {
        number: 13,
        keywords: ["fokus", "ambisi", "energi terarah"],
        upright:
          "Kamu kenceng arah dan gak gampang digeser. Ini waktunya ngebut dengan disiplin — tapi ingat, jalan sehat lebih penting daripada cepat.",
        reversed:
          "Ambisi jadi terlalu panas — mulai menggosok orang di sekitar, atau justru menggosok diri kamu sendiri. Turun gasnya sedikit.",
      },
      {
        number: 14,
        keywords: ["kehangatan", "kepercayaan diri", "karisma"],
        upright:
          "Kamu lagi punya panggung dan hangat ke sekitar. Orang percaya sama visi kamu — bagus banget buat memimpin atau mengajak kolaborasi.",
        reversed:
          "Api di dalam kamu lagi surut. Gak semua hari harus jadi hari terbaik — cukup jaga bara kecil tetap nyala sampai esok.",
      },
    ],
  },
  {
    suit: "cups",
    cards: [
      {
        number: 1,
        keywords: ["hati baru", "kasih", "awalan emosional"],
        upright:
          "Hati kamu lagi penuh — bisa jadi cinta baru, persahabatan yang hangat, atau pemafian yang lama ditunggu. Buka aja pintunya.",
        reversed:
          "Ada rasa yang belum kepour keluar — kamu tahan, takut, atau bingung. Mulai dari satu kalimat jujur ke diri sendiri dulu.",
      },
      {
        number: 2,
        keywords: ["koneksi", "kedekatan", "saling"],
        upright:
          "Dua hati lagi senada — bisa pasangan, sahabat, atau mitra. Hubungan ini kasih dan terima dua arah, dan itu kenikmatannya.",
        reversed:
          "Ada ketidakseimbangan: satu pihak kasih lebih, satu terima lebih. Bicara dulu sebelum menarik kesimpulan siapa yang salah.",
      },
      {
        number: 3,
        keywords: ["persahabatan", "perayaan", "komunitas"],
        upright:
          "Sisi sosial kamu lagi tumbuh: teman, komunitas, atau kabar senang yang bawa senyum. Ini pukulan rasa yang kamu butuhin.",
        reversed:
          "Ada drama kecil di lingkar pertemanan, atau kamu malah narik diri dari mereka. Pilih lingkar yang bikin kamu adem, bukan yang bikin berisik.",
      },
      {
        number: 4,
        keywords: ["apatis", "jenuh", "refleksi"],
        upright:
          "Kamu lagi bosan atau gak peduli sama banyak hal — dan itu tanda kamu butuh jeda, bukan tanda kamu rusak. Lihat sekitar: ada yang nawarin bantuan, lho.",
        reversed:
          "Kamu mulai sadar ada peluang yang tadi lo metoi. Geraknya dikit dulu — rasa penasaran bakal ikut balik sambil jalan.",
      },
      {
        number: 5,
        keywords: ["kehilangan", "dukacita", "menyesal"],
        upright:
          "Ada yang hilang dan wajar buat sedih soal itu. Tapi perhatikan: masih ada gelas yang berdiri utuh — bukan semuanya habis.",
        reversed:
          "Luka lama mulai sembuh, dan kamu mulai terima kalau sebagian hal memang gak balik. Itu kemajuan yang patut dihargai.",
      },
      {
        number: 6,
        keywords: ["nostalgia", "masa kecil", "kemurnian"],
        upright:
          "Kamu kangen masa yang lebih sederhana — dan itu bisa jadi obat. Kontak ulang orang lama atau kembali ke hobi yang dulu bikin bahagia.",
        reversed:
          "Kangen kepanjangan bisa jadi cara menghindari masa kini. Nikmatin kenangannya, tapi tanam kaki di hari ini, ya.",
      },
      {
        number: 7,
        keywords: ["fantasi", "pilihan banyak", "ilusi"],
        upright:
          "Kepala kamu penuh opsi — bagus, tapi hati-hati: gak semua yang keliatan indah itu nyata. Cek mana yang bisa dijalankan, bukan cuma menarik.",
        reversed:
          "Kabut mulai tebeng: kamu mulai lihat mana harapan dan mana realita. Pilih satu yang paling dekat dengan diri kamu, terus seriusi.",
      },
      {
        number: 8,
        keywords: ["meninggalkan", "pencarian makna", "pergi"],
        upright:
          "Ada yang perlu kamu tinggalin biar bisa cari yang lebih dalam — bisa kerja, relasi, atau pola pikir. Perpindahan ini wajar dan sehat.",
        reversed:
          "Kamu nunda perpindahan yang seharusnya sudah terjadi. Takut rugi itu manusiawi, tapi ada yang lebih mahal: nunda kebahagiaan.",
      },
      {
        number: 9,
        keywords: ["kepuasan", "harapan terpenuhi", "kesehatan hati"],
        upright:
          "Hati kamu dapat apa yang dicarinya — kadang bentuknya kecil, tapi rasanya pas. Nikmati kemewahan yang simple ini.",
        reversed:
          "Kamu dapat yang kamu mau, tapi kok kurang? Mungkin daftar keinginannya perlu ditulis ulang — yang mana yang bener-bener penting?",
      },
      {
        number: 10,
        keywords: ["kebahagiaan", "keluarga", "harmoni"],
        upright:
          "Kebersamaan lagi di puncak: keluarga, rumah, atau lingkar dekat yang hangat. Ini semacam 'akhir bahagia' — simpan baik-baik.",
        reversed:
          "Ideal keluarga atau rumah kamu gak sesuai kenyataan sekarang. Bicara pelan-pelan sama orang dekat — harmoni itu dibangun, bukan ditemukan.",
      },
      {
        number: 11,
        keywords: ["romantis", "impulsif", "idealis"],
        upright:
          "Hati kamu berani jatuh — ke orang, ide, atau mimpi. Cinta yang tulus itu bukan kelemahan; asal tetap sadar di jalan raya.",
        reversed:
          "Emosi lagi ngendarai keputusan. Sebelum bertindak demi rasa, tanyakan: ini cinta, atau cuma butuh di-minat?",
      },
      {
        number: 12,
        keywords: ["empati", "kreatif", "intuitif"],
        upright:
          "Kamu peka banget sama suasana hati orang lain — gunakan buat menjaga hubungan, atau salurkan ke karya yang menyentuh.",
        reversed:
          "Terlalu banyak nyerap rasa orang sampai milik kamu kebawa larut. Buat batas: gak semua beban itu kamu yang harus angkat.",
      },
      {
        number: 13,
        keywords: ["idealisme", "romansa", "kepekaan"],
        upright:
          "Kamu berani mengambil kepemimpinan hati — ngajak, menggandeng, atau memulai percakapan yang selama ini ditunda.",
        reversed:
          "Gelora tinggi tapi arah gak jelas. Sebelum manggih-manggih keputusan besar, cek dulu: emosi atau fakta yang lagi pegang kemudi?",
      },
      {
        number: 14,
        keywords: ["kebijaksanaan hati", "perawatan", "penerimaan"],
        upright:
          "Kedalaman hati kamu jadi pelabuhan bagi orang lain. Beri perhatian tanpa menggurui — itu kekuatan langka, lho.",
        reversed:
          "Kamu terlalu banyak merawat orang lain sampai lupa diri sendiri. Perawatan yang sehat dimulai dari dalam, bukan dari pujian orang.",
      },
    ],
  },
  {
    suit: "swords",
    cards: [
      {
        number: 1,
        keywords: ["kejelasan", "kebenaran", "terobosan pikiran"],
        upright:
          "Kamu akhirnya paham sesuatu yang tadinya rumit — dan kejelasan itu seperti pisau tajam: begitu dapet, semuanya kepotong rapi.",
        reversed:
          "Kebanyakan analisis malah bikin bingung. Sederhanakan masalahnya: apa satu hal yang paling penting hari ini? Mulai dari situ.",
      },
      {
        number: 2,
        keywords: ["jalan buntu", "pilihan tertunda", "keseimbangan"],
        upright:
          "Kamu tutup mata dari keputusan yang harusnya diambil. Jeda boleh, tapi masalah gak hilang kalau diem-diemin — buka satu mata aja cukup.",
        reversed:
          "Kamu mulai berani melihat yang selama ini dihindari. Sekarang datanya ada, langkah kecil pertama bisa dimulai.",
      },
      {
        number: 3,
        keywords: ["luka", "kecewa", "kebenaran perih"],
        upright:
          "Ada kekecewaan yang perih — dan gak perlu kamu buru-buru 'oke-oke-in'. Sedih dulu, jangan dipalsukan. Luka yang dirawat bakal sembuh.",
        reversed:
          "Fase pemulihan sedang berjalan. Kamu mulai bisa bicara soal luka itu tanpa remuk ulang — itu tanda bagus, lho.",
      },
      {
        number: 4,
        keywords: ["istirahat", "pemulihan", "diam sejenak"],
        upright:
          "Otak kamu minta mode pesawat. Istirahat ini bukan kemalasan — ini perawatan sebelum kembali berpikir jernih.",
        reversed:
          "Kamu udah cukup lama bersembunyi di ruang aman. Sedikit gerakan — satu pesan, satu langkah — bakal ngebantu balik ke dunia.",
      },
      {
        number: 5,
        keywords: ["konflik", "menang rugi", "harga diri"],
        upright:
          "Pertengkaran atau kompetisi ini mungkin kamu menang — tapi cek juga: apakah harganya sepadan? Kadang damai lebih mahal nilainya.",
        reversed:
          "Kamu mulai sadar gak semua debat perlu dimenangkan. Melepas ego dikit itu bukan kalah — itu dewasa.",
      },
      {
        number: 6,
        keywords: ["perpindahan", "meninggalkan masalah", "perjalanan tenang"],
        upright:
          "Kamu lagi meninggalkan perairan yang berat menuju tempat yang lebih tenang. Air masih agak bergolak, tapi arahnya udah benar.",
        reversed:
          "Masalah lama kebawa lagi ke tempat baru. Sebelum pindah tempat, bongkar dulu: mungkin yang harus dipindah bukan lokasinya.",
      },
      {
        number: 7,
        keywords: ["strategi", "siasat", "info kurang"],
        upright:
          "Ada yang gak dikatain semua orang — dan kamu harus jeli memilah mana fakta, mana bisik-bisik. Main cerdas, bukan main kotor.",
        reversed:
          "Kamu ngerasa ada yang gak jujur — atau justru diri sendiri yang bengkok ke diri sendiri? Kejujuran paling murah: sama diri sendiri.",
      },
      {
        number: 8,
        keywords: ["pikiran terbelenggu", "batasan diri", "takut"],
        upright:
          "Sebagian besar belenggu kamu itu buatan sendiri — pikiran, bukan kenyataan. Lihat lagi: rantainya longgar, kamu bisa melangkah kapan aja.",
        reversed:
          "Satu per satu belenggunya lepas. Kamu mulai bisa bernapas dan melihat ruang yang selama ini gak kamu sadari ada.",
      },
      {
        number: 9,
        keywords: ["cemas", "beban pikiran", "malam berat"],
        upright:
          "Pikiran kamu jalan sendiri di jam malam — dan hampir semua yang ditakutin itu gak terjadi. Tulis turun kepalanya, terus tidur, ya.",
        reversed:
          "Kegelisahan mulai mereda karena kamu berani ngomongin apa yang selama ini dipendam. Itu langkah besar, meski gak keliatan.",
      },
      {
        number: 10,
        keywords: ["akhir berat", "kehabisan", "fajar di belakang"],
        upright:
          "Sesuatu bener-bener selesai — dan selesai di titik paling berat. Tapi lihat: di horizon itu ada fajar. Rebuild kamu dimulai dari sini.",
        reversed:
          "Kamu perlahan bangkit dari titik terendah. Luka itu tetap jadi pelajaran, tapi gak lagi jadi tempat tinggal. Bagus, lanjut.",
      },
      {
        number: 11,
        keywords: ["rasa ingin tahu", "berani bicara", "energi mental"],
        upright:
          "Pikiran kamu tajam dan gak malu nanya. Hari yang pas buat ngajak diskusi, belajar hal baru, atau ngomong jujur yang udah dipendam.",
        reversed:
          "Ngomongnya cepat, dengernya gak. Coba kebalik hari ini: denger dulu 2 menit, baru jawab — kamu bakal kaget lihat bedanya.",
      },
      {
        number: 12,
        keywords: ["peka", "adil", "diplomatis"],
        upright:
          "Kamu lihat dua sisi dengan jernih — posisi kamu perfect buat jadi penengah atau ambil keputusan yang adil buat semua.",
        reversed:
          "Banyak mikir sampai ngerasa kepedihan semua orang. Kamu gak harus membenarkan semua pihak — ada yang layak kamu taruh di tepi.",
      },
      {
        number: 13,
        keywords: ["ambisi mental", "tegas", "berkeringat"],
        upright:
          "Kamu lagi ngejar target pake strategi dan disiplin — itung-itungan dapet, eksekusi juga dapet. Pertahankan ritme ini.",
        reversed:
          "Tegas kepanjangan jadi kasar. Kamu bisa tetap firm tanpa harus ngecilin orang di sekitar — coba pilih kata yang lebih lembut.",
      },
      {
        number: 14,
        keywords: ["kejernihan", "pengalaman", "batasan sehat"],
        upright:
          "Kamu bisa bilang 'tidak' tanpa merasa bersalah — itu kemampuan langka. Pengalaman kamu jadi bekal buat keputusan besar.",
        reversed:
          "Kepala kamu kebanyakan beban keputusan kecil. Delegasikan, sederhanakan, atau tunda — gak semua harus kamu pikirin sekarang.",
      },
    ],
  },
  {
    suit: "pentacles",
    cards: [
      {
        number: 1,
        keywords: ["peluang baru", "uang", "fondasi"],
        upright:
          "Ada peluang nyata datang: pekerjaan, penghasilan tambahan, atau investasi kecil di diri sendiri. Ini peluang yang bisa dipegang, bukan cuma mimpi.",
        reversed:
          "Peluang ada, tapi kok ngerasa gak layak atau takut gagal? Mulai dari langkah paling kecil yang bisa diambil hari ini.",
      },
      {
        number: 2,
        keywords: ["jongkok bola", "fleksibilitas", "prioritas"],
        upright:
          "Kamu jongkok bola antara banyak hal — kerja, uang, waktu. Selama tetap juggling pelan-pelan, ini bisa jalan. Tulis jadwalnya biar gak jatuh.",
        reversed:
          "Terlalu banyak bola di udara sekarang. Pilih dua yang paling penting, sisanya boleh ditunda — dunia gak runtuh kok.",
      },
      {
        number: 3,
        keywords: ["kolaborasi", "kerajinan", "keahlian"],
        upright:
          "Kerja tim kamu dapet hasil bagus — keahlian kamu diakui, dan kombinasi sama orang lain jadi kunci. Lanjutkan kolaborasi ini.",
        reversed:
          "Ada friksi soal 'siapa ngerja apa' atau kualitas kerja. Bicara langsung, dengan data, tanpa menyindir — proyek bisa balik ke jalur.",
      },
      {
        number: 4,
        keywords: ["aman", "menghemat", "menjaga"],
        upright:
          "Kamu lagi fase hemat dan jaga apa yang udah ada — itu kebijaksanaan, bukan pelit. Fondasi kamu lagi mengeras, dan itu bagus.",
        reversed:
          "Megang-megang terlalu kenceng bisa bikin peluang lewat. Cek dulu: mana yang bener perlu dijaga, mana cuma ketakutan untuk lepas?",
      },
      {
        number: 5,
        keywords: ["susah", "kurang", "butuh bantuan"],
        upright:
          "Fase ini berat, terutama soal uang atau energi. Tapi tolong: minta bantuan itu bukan gagal — pintu bantuannya lebih dekat dari yang kamu kira.",
        reversed:
          "Hambatan mulai longgar — kamu menemukan bantuan atau cara baru yang sebelumnya gak keliatan. Terima dengan rasa syukur, terus lanjut.",
      },
      {
        number: 6,
        keywords: ["bantuan", "berbagi", "keseimbangan memberi"],
        upright:
          "Ada yang bantu kamu — atau kamu yang dibuat kesempatan buat bantu. Dua-duanya sama bagusnya. Terima dan beri dengan lapang.",
        reversed:
          "Bantuan yang datang ada syaratnya, atau kamu jadi terlalu tergantung. Cek ketentuan dengan kepala dingin sebelum tanda tangan.",
      },
      {
        number: 7,
        keywords: ["proses panjang", "sabar menunggu", "evaluasi"],
        upright:
          "Yang kamu tanam lagi tumbuh di bawah tanah — gak keliatan, tapi hidup. Gak usah gali tiap hari buat ngecek; tunggu waktu panennya.",
        reversed:
          "Kamu gak sabar dan pengin ganti strategi lagi. Sebelum ganti, cek dulu: ini masalah strategi, atau cuma masalah kesabaran?",
      },
      {
        number: 8,
        keywords: ["latihan", "fokus mendetail", "keahlian naik"],
        upright:
          "Kamu lagi grinding — dan ini membentuk keahlian nyata. Gak glamor, tapi inilah yang nantinya bedain kamu dari yang lain.",
        reversed:
          "Grinding-nya gak sehat: perfeccionis berlebihan atau gak selesai-selesai. Bagusin 80% lalu kirim — sisa 20% bisa dibenerin sambil jalan.",
      },
      {
        number: 9,
        keywords: ["kemandirian", "hasil panen", "kenikmatan nyata"],
        upright:
          "Kamu menikmati hasil dari usaha panjang — kemandirian yang beneran kerasa. Ini momen buat sadar: kamu udah jauh dari titik awal.",
        reversed:
          "Rasa aman kamu gantung ke satu hal saja (gaji, orang, rencana). Bikin cadangan kecil — bukan karena pesimis, tapi karena dewasa.",
      },
      {
        number: 10,
        keywords: ["warisan", "kestabilan jangka panjang", "keluarga"],
        upright:
          "Sesuatu yang kamu bangun sekarang bakal awet dan menular ke orang dekat — kebiasaan baik, aset, atau rumah. Ini fondasi generasi.",
        reversed:
          "Ada pola lama (keluarga atau kebiasaan) yang pengin kamu ubah. Mulai dari link pertama yang bisa kamu ganti — kamu bisa putus rantainya.",
      },
      {
        number: 11,
        keywords: ["murah hati", "praktis", "proses seru"],
        upright:
          "Kamu mau belajar hal baru yang nyata manfaatnya — kursus, alat, keterampilan. Mulai aja; dunia materi itu disukai oleh yang berani praktek.",
        reversed:
          "Rencana belajar atau belanja kamu cuma tersimpan di keranjang. Evaluasi: ini kebutuhan, atau cuma pembelian mood?",
      },
      {
        number: 12,
        keywords: ["ramah", "praktis", "sabar bertahap"],
        upright:
          "Kamu bagus bikin orang nyaman — dan hal-hal baik datang dari kedekatan itu. Kerja bareng orang yang beda gaya bakal nambah hasil kamu.",
        reversed:
          "Kamu terlalu banyak menyesuaikan diri sampai rencana sendiri gak jalan. Tetap ramah, tapi hari ini tempatkan rencanamu di meja utama.",
      },
      {
        number: 13,
        keywords: ["tekun", "kemajuan lambat pasti", "kerja bakti"],
        upright:
          "Kamu lagi menanjak dengan usaha nyata — lambat, tapi pasti naik. Gak usah bandingin kecepatan sama orang lain; jalan kamu punya rutenya sendiri.",
        reversed:
          "Kamu maksa jalan sambil bawa beban terlalu banyak. Turunkan sedikit muatannya — bukan menyerah, cuma jalan lebih cerdas.",
      },
      {
        number: 14,
        keywords: ["kelimpahan", "perawatan praktis", "keamanan"],
        upright:
          "Kamu punya kemampuan bikin apa yang kamu sentuh jadi hidup dan produktif — rumah, kerja, atau keuangan. Rawat dengan ritme yang konsisten.",
        reversed:
          "Kamu terlalu fokus ke aman-aman sampai gak menikmati hasilnya. Kelimpahan yang gak dinikmati sama saja dengan rak yang berdebu.",
      },
    ],
  },
];

function buildMinorArcana(): TarotCard[] {
  const out: TarotCard[] = [];
  for (const spec of SPECS) {
    for (const c of spec.cards) {
      const label =
        c.number <= 10
          ? `${NUMBER_NAMES[c.number]} ${SUITS[spec.suit].name}`
          : `${COURT_NAMES[c.number]} ${SUITS[spec.suit].name}`;
      out.push({
        id: `${spec.suit}-${c.number}`,
        name: label,
        arcana: "minor",
        suit: spec.suit,
        number: c.number,
        keywords: c.keywords,
        upright: c.upright,
        reversed: c.reversed,
      });
    }
  }
  return out;
}

export const MINOR_ARCANA: TarotCard[] = buildMinorArcana();
