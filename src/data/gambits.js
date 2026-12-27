// Ensiklopedia Lengkap Gambit Putih & Hitam + Konter Grandmaster + Penjelasan Pemula
// Setiap baris variasi diverifikasi dengan chess.js agar 100% legal.

export const PIECE_NAMES_ID = {
  p: 'Pion',
  n: 'Kuda',
  b: 'Gajah',
  r: 'Benteng',
  q: 'Menteri',
  k: 'Raja',
};

export const PIECE_VALUES = {
  p: 1,
  n: 3,
  b: 3,
  r: 5,
  q: 9,
  k: 0,
};

export const PHASE_FORMULAS = {
  opening: {
    id: 'opening',
    name: 'Fase 1: Pembukaan (Opening)',
    badge: 'MAIN AWAL',
    gambitPlayer: [
      'Kejar tempo: keluarkan Kuda & Gajah secepat mungkin, jangan gerak perwira sama 2 kali.',
      'Buka lajur & diagonal menuju Raja lawan sebelum lawan sempat rokade.',
      'Hindari tukar Menteri terlalu cepat karena daya serang gambitmu akan hilang.',
    ],
    defender: [
      'Jangan serakah! Boleh makan pion gambit, tapi jangan korbankan perkembangan perwira.',
      'Rumus GM: kembalikan 1 pion di momen tepat demi rokade aman & tukar Menteri.',
      'Kuasai pusat dan cepat lindungi Raja dengan rokade pendek/panjang.',
    ],
  },
  middlegame: {
    id: 'middlegame',
    name: 'Fase 2: Permainan Tengah (Middlegame)',
    badge: 'TENGAH',
    gambitPlayer: [
      'Ubah keunggulan waktu jadi ancaman nyata: serang Raja, rebut materi balik, atau rusak struktur pion lawan.',
      'Cari taktik beruntun: garpu (fork), paku (pin), tusuk sate (skewer), dan serangan terbuka.',
      'Arahkan Benteng ke lajur terbuka dan manfaatkan petak lemah di dekat Raja lawan.',
    ],
    defender: [
      'Konsolidasi: hubungkan kedua Benteng dan tutup diagonal berbahaya lawan.',
      'Sederhanakan posisi (simplifikasi): ajak tukar perwira penyerang agar keunggulan 1 pionmu makin terasa.',
      'Lakukan serangan balik di pusat (dorongan d5/c5 atau d4/e4) agar tidak terkurung pasif.',
    ],
  },
  endgame: {
    id: 'endgame',
    name: 'Fase 3: Permainan Akhir (Endgame)',
    badge: 'MAIN AKHIR',
    gambitPlayer: [
      'Jika masih kurang pion, aktifkan Raja & Benteng secepat mungkin (jangan pasif!).',
      'Cari peluang remis lewat Gajah berlawanan warna atau tukar habis pion lawan.',
      'Pada gambit posisional (seperti Benko), terus tekan pion lemah lawan di lajur terbuka.',
    ],
    defender: [
      'Aktifkan Raja ke pusat papan — di endgame, Raja adalah perwira penyerang yang kuat!',
      'Ciptakan Pion Bebas (Passed Pawn) dari mayoritas pionmu lalu dorong menuju promosi.',
      'Gunakan Prinsip Dua Kelemahan: ikat Raja lawan menjaga pion bebas, lalu serang sisi papan satunya.',
    ],
  },
};

export const GAMBITS = [
  // =========================================================================
  // GAMBIT PUTIH (7 GAMBIT UTAMA)
  // =========================================================================
  {
    id: 'queens-gambit',
    name: "Queen's Gambit",
    indonesianName: 'Gambit Menteri',
    side: 'w',
    difficulty: 'Pemula',
    style: 'Posisional & Solid',
    eco: 'D06',
    triggerMoves: ['d4', 'd5', 'c4'],
    summary:
      'Gambit paling terkenal dan paling sehat di catur. Putih menawarkan pion sayap c4 demi menghancurkan benteng pion d5 Hitam dan menguasai pusat papan.',
    coreIdea:
      'Secara teknis bukan pengorbanan murni karena Putih hampir selalu bisa merebut pion c4 kembali. Tujuannya adalah mendominasi pusat dengan e4 dan memberi ruang bebas bagi perwira Putih.',
    bestCounterName: "Queen's Gambit Declined (2...e6) & Slav Defense (2...c6)",
    counterSummary:
      'Hitam tidak perlu memakan pion c4. Cukup jaga kokoh pion pusat d5 dengan e6 atau c6, kembangkan perwira dengan tenang, lalu balas pusat dengan ...c5.',
    phases: {
      opening: 'Putih menekan pusat d5 dengan c4 dan Nc3; Hitam menjaga d5 secara solid dan bersiap rokade.',
      middlegame: 'Pertarungan pusat c4-d5, minoritas serangan di sayap menteri (b4-b5), serta perebutan lajur c.',
      endgame: 'Struktur pion sangat menentukan: hindari pion lemah terisolasi dan aktifkan Benteng di lajur c/d.',
    },
    lines: [
      {
        id: 'qg-declined',
        name: "Konter GM 1: Queen's Gambit Declined (Solid)",
        counterStyle: 'Sangat Solid',
        moves: [
          {
            san: 'd4',
            title: 'Kuasai Pusat dengan Pion Menteri',
            explanation:
              'Putih langsung menempati petak pusat d4, mengontrol e5 dan c5, sekaligus membuka jalur bagi Gajah petak gelap c1 dan Menteri.',
            tag: 'development',
            arrows: [{ from: 'd4', to: 'e5', color: 'gold' }, { from: 'd4', to: 'c5', color: 'gold' }],
          },
          {
            san: 'd5',
            title: 'Hitam Menyeimbangkan Pusat',
            explanation:
              'Hitam mencegah Putih membangun pusat raksasa e4+d4 dengan ikut menempati petak pusat d5 secara kokoh.',
            tag: 'defense',
            arrows: [{ from: 'd5', to: 'e4', color: 'blue' }],
          },
          {
            san: 'c4',
            title: "Queen's Gambit Dimulai!",
            explanation:
              'Inilah Gambit Menteri! Putih menawarkan pion sayap c4 untuk menggoda pion pusat d5 Hitam agar mau berpindah. Jika Hitam makan, Putih akan menguasai seluruh pusat.',
            tag: 'gambit',
            arrows: [{ from: 'c4', to: 'd5', color: 'gold' }],
          },
          {
            san: 'e6',
            title: 'Konter GM: Menolak Gambit (QGD)',
            explanation:
              'Hitam menolak umpan c4 dan menjaga pion pusat d5 secara kokoh. Kalau Putih makan d5, Hitam tinggal balas exd5 supaya tetap punya pion kuat di tengah papan.',
            tag: 'counter',
            arrows: [{ from: 'e6', to: 'd5', color: 'green' }],
          },
          {
            san: 'Nc3',
            title: 'Menambah Tekanan ke Pusat d5',
            explanation:
              'Kuda berkembang ke petak terbaiknya untuk menambah tekanan pada d5 dan ikut mengontrol petak penting e4.',
            tag: 'development',
            arrows: [{ from: 'c3', to: 'd5', color: 'gold' }],
          },
          {
            san: 'Nf6',
            title: 'Menjaga d5 & Mengembangkan Kuda',
            explanation:
              'Kuda Hitam keluar membantu menjaga d5, mengontrol e4, dan membuka jalan agar Hitam bisa segera rokade pendek.',
            tag: 'development',
            arrows: [{ from: 'f6', to: 'd5', color: 'green' }],
          },
          {
            san: 'Bg5',
            title: 'Paku (Pin) terhadap Kuda f6',
            explanation:
              'Gajah Putih mengunci (pin) Kuda f6 ke Menteri d8. Karena Kuda f6 adalah penjaga d5, paku ini secara tidak langsung kembali menekan pion pusat d5 Hitam.',
            tag: 'attack',
            arrows: [{ from: 'g5', to: 'd8', color: 'red' }],
          },
          {
            san: 'Be7',
            title: 'Melepas Paku & Siap Rokade',
            explanation:
              'Langkah Grandmaster yang tenang: Gajah menutup paku terhadap Menteri sehingga Kuda f6 bebas bergerak lagi, sekaligus menyiapkan rokade pendek O-O pada langkah berikutnya.',
            tag: 'counter',
            arrows: [{ from: 'e7', to: 'g5', color: 'green' }],
          },
          {
            san: 'e3',
            title: 'Memperkuat Pusat & Membuka Gajah f1',
            explanation:
              'Putih mengamankan pion d4 secara kokoh dan membuka diagonal bagi Gajah petak terang f1 untuk segera keluar dan rokade.',
            tag: 'development',
          },
          {
            san: 'O-O',
            title: 'Rokade Aman — Struktur Kokoh',
            explanation:
              'Raja Hitam sudah aman di balik perisai pion. Selanjutnya Hitam akan memukul balik pusat Putih lewat ...c5 atau ...Nbd7. Kedua pihak masuk ke middlegame seimbang!',
            tag: 'defense',
          },
        ],
      },
      {
        id: 'qg-slav',
        name: 'Konter GM 2: Slav Defense (2...c6)',
        counterStyle: 'Aktif & Kokoh',
        moves: [
          { san: 'd4', title: 'Pion Pusat d4', explanation: 'Putih menguasai pusat dengan pion Menteri.', tag: 'development' },
          { san: 'd5', title: 'Tantang Pusat', explanation: 'Hitam langsung mengimbangi pusat di d5.', tag: 'defense' },
          { san: 'c4', title: "Queen's Gambit", explanation: 'Putih menawarkan pion c4 untuk menghancurkan pion pusat d5.', tag: 'gambit' },
          {
            san: 'c6',
            title: 'Konter GM: Slav Defense',
            explanation:
              'Keunggulan c6 dibanding e6 adalah Hitam menjaga d5 TANPA mengurung Gajah petak terang c8! Gajah c8 nanti bisa keluar bebas ke f5 atau g4.',
            tag: 'counter',
            arrows: [{ from: 'c6', to: 'd5', color: 'green' }, { from: 'c8', to: 'f5', color: 'blue' }],
          },
          {
            san: 'Nf3',
            title: 'Perkembangan Alami & Jaga d4',
            explanation: 'Putih mengembangkan Kuda ke f3 untuk mengontrol e5 dan menjaga d4.',
            tag: 'development',
          },
          {
            san: 'Nf6',
            title: 'Kuda ke Pusat',
            explanation: 'Hitam mengembangkan Kuda f6, mengontrol e4 dan memperkuat d5.',
            tag: 'development',
          },
          {
            san: 'Nc3',
            title: 'Tekanan ke d5',
            explanation: 'Putih menambah tekanan di d5 dan bersiap membangun pusat kuat.',
            tag: 'development',
          },
          {
            san: 'dxc4',
            title: 'Menerima Pion di Waktu Tepat',
            explanation:
              'Sekarang Hitam memakan c4 untuk menyedot perhatian Putih, lalu segera mengembangkan Gajah c8 ke f5 sebelum menutup dengan ...e6.',
            tag: 'counter',
          },
          {
            san: 'a4',
            title: 'Mencegah Hitam Menjaga Pion dengan ...b5',
            explanation:
              'Langkah penting Putih! Mencegah Hitam mendorong ...b5 untuk mempertahankan pion c4, sehingga Putih pasti akan merebut pion c4 kembali.',
            tag: 'attack',
            arrows: [{ from: 'a4', to: 'b5', color: 'red' }],
          },
          {
            san: 'Bf5',
            title: 'Gajah Bebas Keluar Sebelum ...e6!',
            explanation:
              'Inilah inti Slav Defense: Gajah c8 aktif menguasai diagonal panjang dan mengontrol petak e4 sebelum Hitam menutup dengan ...e6.',
            tag: 'counter',
            arrows: [{ from: 'f5', to: 'b1', color: 'green' }],
          },
        ],
      },
      {
        id: 'qg-accepted',
        name: 'Konter GM 3: Queen\'s Gambit Accepted (2...dxc4)',
        counterStyle: 'Dinamis & Cepat',
        moves: [
          { san: 'd4', title: 'Pion Pusat d4', explanation: 'Putih membuka jalur dan mengambil pusat.', tag: 'development' },
          { san: 'd5', title: 'Menahan Pusat', explanation: 'Hitam mengimbangi di d5.', tag: 'defense' },
          { san: 'c4', title: "Queen's Gambit", explanation: 'Putih menawarkan pion c4.', tag: 'gambit' },
          {
            san: 'dxc4',
            title: 'Menerima Gambit Sementara',
            explanation:
              'Hitam makan pion c4, tapi Rumus GM-nya: JANGAN mencoba mempertahankan pion ini secara paksa (seperti ...b5?)! Gunakan tempo untuk mengembangkan perwira & serang balik pusat.',
            tag: 'counter',
          },
          {
            san: 'Nf3',
            title: 'Mencegah ...e5 & Berkembang',
            explanation:
              'Putih mengembangkan Kuda sambil mencegah Hitam membalas cepat dengan ...e5. Pion c4 tidak bisa lari dan akan diambil kembali oleh Gajah f1.',
            tag: 'development',
          },
          {
            san: 'Nf6',
            title: 'Kuda Berkembang & Kontrol e4',
            explanation: 'Hitam fokus perkembangan perwira cepat alih-alih serakah menjaga c4.',
            tag: 'development',
          },
          {
            san: 'e3',
            title: 'Membuka Gajah untuk Merebut c4',
            explanation: 'Putih membuka jalan Gajah f1 untuk memakan balik pion c4 dengan tempo perkembangan.',
            tag: 'development',
            arrows: [{ from: 'f1', to: 'c4', color: 'gold' }],
          },
          {
            san: 'e6',
            title: 'Membuka Gajah & Bersiap ...c5',
            explanation:
              'Hitam membiarkan Putih mengambil c4 kembali, lalu bersiap menghantam pusat d4 Putih dengan dorongan ...c5.',
            tag: 'counter',
            arrows: [{ from: 'c7', to: 'c5', color: 'green' }],
          },
          {
            san: 'Bxc4',
            title: 'Merebut Pion Kembali dengan Perkembangan',
            explanation: 'Putih merebut kembali pion c4 sambil mengembangkan Gajah dan siap rokade pendek.',
            tag: 'development',
          },
          {
            san: 'c5',
            title: 'Serangan Balik ke Pusat d4!',
            explanation:
              'Tepat sasaran! Hitam langsung menantang pion pusat d4 Putih, menciptakan permainan terbuka yang aktif untuk kedua pihak.',
            tag: 'counter',
            arrows: [{ from: 'c5', to: 'd4', color: 'green' }],
          },
        ],
      },
    ],
  },

  {
    id: 'kings-gambit',
    name: "King's Gambit",
    indonesianName: 'Gambit Raja',
    side: 'w',
    difficulty: 'Menengah',
    style: 'Agresif & Romantis',
    eco: 'C30',
    triggerMoves: ['e4', 'e5', 'f4'],
    summary:
      'Gambit legendaris era romantik catur. Putih mengorbankan pion f4 demi mengalihkan pion pusat e5 Hitam, membuka lajur f untuk Benteng, dan menyerang titik lemah f7.',
    coreIdea:
      'Memancing pion e5 keluar dari pusat agar Putih bisa langsung membangun pusat d4 + e4 serta rokade pendek dengan Benteng langsung membidik f7.',
    bestCounterName: 'Falkbeer Countergambit (2...d5!) & Modern Defense (2...exf4 3.Nf3 d5!)',
    counterSummary:
      'Cara paling dingin ala Grandmaster menghadapi Gambit Raja adalah memukul balik pusat dengan ...d5! Ini merusak rencana serangan Putih dan mengeksploitasi diagonal Raja Putih yang lemah.',
    phases: {
      opening: 'Putih membuka lajur f dan menargetkan f7; Hitam memukul balik pusat dengan ...d5 agar Raja tidak terserang.',
      middlegame: 'Taktik super tajam di sekitar Raja! Putih mengandalkan lajur f terbuka, Hitam memanfaatkan diagonal e1-h4 yang terbuka karena pion f Putih sudah maju.',
      endgame: 'Jika Hitam berhasil memadamkan serangan dengan unggul pion atau struktur lebih utuh, Hitam unggul di endgame.',
    },
    lines: [
      {
        id: 'kg-falkbeer',
        name: 'Konter GM 1: Falkbeer Countergambit (2...d5!)',
        counterStyle: 'Balas Serang Pusat',
        moves: [
          { san: 'e4', title: 'Pion Raja ke Pusat', explanation: 'Putih menguasai pusat e4 dan membuka jalur Gajah f1 dan Menteri.', tag: 'development' },
          { san: 'e5', title: 'Hitam Membalas Pusat', explanation: 'Hitam ikut menempati pusat di e5.', tag: 'defense' },
          {
            san: 'f4',
            title: "King's Gambit (Gambit Raja)!",
            explanation:
              'Putih mengorbankan pion f4 untuk menyingkirkan pion pusat e5 dan membuka lajur f. Risiko Putih: diagonal e1-h4 dekat Rajanya menjadi sedikit terbuka.',
            tag: 'gambit',
            arrows: [{ from: 'f4', to: 'e5', color: 'gold' }],
          },
          {
            san: 'd5',
            title: 'Konter GM: Falkbeer Countergambit!',
            explanation:
              'Alih-alih ikut permainan Putih, Hitam langsung balik menyerang pusat dengan d5! Ini membuka jalan perwira Hitam seketika dan menghukum langkah f4 yang membuat Raja Putih sedikit terbuka.',
            tag: 'counter',
            arrows: [{ from: 'd5', to: 'e4', color: 'green' }],
          },
          {
            san: 'exd5',
            title: 'Putih Memakan Pion d5',
            explanation:
              'Putih terpaksa makan d5 (karena makan e5 malah bikin ...Qh4+ berbahaya!). Kini Hitam bisa mendorong ...e4 atau makan balik.',
            tag: 'attack',
          },
          {
            san: 'exf4',
            title: 'Hitam Mengambil Pion f4 dengan Aktif',
            explanation:
              'Variasi modern yang solid: Hitam mengambil pion f4 dan membuka lajur e untuk Benteng serta diagonal bagi Gajah f8/c8.',
            tag: 'counter',
          },
          {
            san: 'Nf3',
            title: 'Mencegah Skak Menteri ...Qh4+',
            explanation:
              'Langkah wajib! Kuda Putih menjaga petak h4 agar Menteri Hitam tidak bisa memberi skak mematikan di h4.',
            tag: 'defense',
            arrows: [{ from: 'f3', to: 'h4', color: 'gold' }],
          },
          {
            san: 'Nf6',
            title: 'Menyerang Balik Pion d5 & Berkembang',
            explanation:
              'Kuda Hitam langsung menekan pion d5 yang terisolasi sambil mempercepat perkembangan menuju rokade aman.',
            tag: 'counter',
            arrows: [{ from: 'f6', to: 'd5', color: 'green' }],
          },
        ],
      },
      {
        id: 'kg-accepted-modern',
        name: 'Konter GM 2: Accepted Modern (2...exf4 3.Nf3 d5)',
        counterStyle: 'Terima Lalu Kembalikan Pion',
        moves: [
          { san: 'e4', title: 'Pion Pusat e4', explanation: 'Putih menguasai pusat.', tag: 'development' },
          { san: 'e5', title: 'Balas Pusat e5', explanation: 'Hitam mengimbangi pusat.', tag: 'defense' },
          { san: 'f4', title: "King's Gambit!", explanation: 'Putih menawarkan pion f4 untuk membuka lajur f.', tag: 'gambit' },
          {
            san: 'exf4',
            title: 'Menerima Gambit Raja',
            explanation: 'Hitam menerima pion f4 dan mengancam potensi skak ...Qh4+ jika Putih lengah.',
            tag: 'counter',
          },
          {
            san: 'Nf3',
            title: 'Kuda Melindungi Petak h4',
            explanation: 'Putih mengembangkan Kuda sambil menutup ancaman skak ...Qh4+.',
            tag: 'defense',
            arrows: [{ from: 'f3', to: 'h4', color: 'gold' }],
          },
          {
            san: 'd5',
            title: 'Konter Modern (3...d5!) — Kunci Anti-Gambit',
            explanation:
              'Daripada serakah menjaga pion f4 dengan ...g5 yang berisiko, Hitam langsung pukul pusat dengan ...d5! Ini membuka jalan semua perwira Hitam dengan sangat cepat.',
            tag: 'counter',
            arrows: [{ from: 'd5', to: 'e4', color: 'green' }],
          },
          {
            san: 'exd5',
            title: 'Putih Membuka Lajur e',
            explanation: 'Putih makan d5 agar pion pusatnya tidak dihabisi.',
            tag: 'attack',
          },
          {
            san: 'Nf6',
            title: 'Merebut Kembali d5 dengan Perkembangan',
            explanation:
              'Hitam bersiap memakan balik d5 dengan Kuda, posisi Raja Hitam sangat aman, dan serangan tajam Gambit Raja Putih berhasil diredam total.',
            tag: 'counter',
          },
        ],
      },
    ],
  },

  {
    id: 'evans-gambit',
    name: 'Evans Gambit',
    indonesianName: 'Gambit Evans',
    side: 'w',
    difficulty: 'Menengah',
    style: 'Agresif & Tempo Tinggi',
    eco: 'C51',
    triggerMoves: ['e4', 'e5', 'Nf3', 'Nc6', 'Bc4', 'Bc5', 'b4'],
    summary:
      'Lahir dari Italian Game. Putih mengorbankan pion b4 untuk mengusir Gajah c5, lalu membangun pusat raksasa c3+d4 dengan tempo super cepat.',
    coreIdea:
      'Setiap langkah Putih datang dengan ancaman! Setelah 4...Bxb4 5.c3, Putih mendapat langkah c3, d4, Qb3, dan Ba3 hampir gratis karena perwira Hitam terus terpaksa mundur.',
    bestCounterName: 'Menerima lalu Mundur ke a5 (4...Bxb4 5.c3 Ba5) atau Tolak (4...Bb6)',
    counterSummary:
      'Jika terima, Hitam harus cepat rokade dan siap mengembalikan pion di momen tepat (jangan serakah makan pion kedua). Jika mau aman dari teori tajam, tolak saja dengan 4...Bb6.',
    phases: {
      opening: 'Putih melaju dengan c3, d4, O-O, dan Ba3 memotong rokade Hitam; Hitam harus hati-hati mundurkan Gajah ke a5/e7 dan cepat rokade.',
      middlegame: 'Putih menyerang sayap raja atau pusat; Hitam berupaya menukar perwira dan bertahan di sayap menteri.',
      endgame: 'Jika Hitam bertahan tanpa kehilangan posisi, pion ekstra di sayap menteri menjadi senjata penentu.',
    },
    lines: [
      {
        id: 'evans-accepted',
        name: 'Jalur Utama: Evans Accepted & Konter 5...Ba5',
        counterStyle: 'Klasik GM',
        moves: [
          { san: 'e4', title: 'Pion Pusat e4', explanation: 'Putih menguasai pusat.', tag: 'development' },
          { san: 'e5', title: 'Balas e5', explanation: 'Hitam menyeimbangkan pusat.', tag: 'defense' },
          { san: 'Nf3', title: 'Kuda Menyerang e5', explanation: 'Mengembangkan Kuda sambil langsung menekan pion e5.', tag: 'development' },
          { san: 'Nc6', title: 'Kuda Menjaga e5', explanation: 'Hitam menjaga e5 sekaligus mengembangkan perwira.', tag: 'defense' },
          { san: 'Bc4', title: 'Italian Game — Bidik f7', explanation: 'Gajah membidik titik paling lemah Hitam di pembukaan: petak f7.', tag: 'attack', arrows: [{ from: 'c4', to: 'f7', color: 'gold' }] },
          { san: 'Bc5', title: 'Giuoco Piano', explanation: 'Hitam ikut mengincar f2 dan bersiap rokade.', tag: 'development' },
          {
            san: 'b4',
            title: 'Evans Gambit! Pengorbanan Sayap',
            explanation:
              'Putih sengaja mengorbankan pion b4 untuk memancing Gajah c5 pergi. Tujuannya agar Putih bisa langsung dorong c3 dan d4 dengan cepat sambil membuka diagonal Gajah ke a3.',
            tag: 'gambit',
            arrows: [{ from: 'b4', to: 'c5', color: 'gold' }],
          },
          {
            san: 'Bxb4',
            title: 'Hitam Menerima Pion b4',
            explanation: 'Hitam mengambil pion gratis, namun harus siap menghadapi badai tempo Putih di pusat.',
            tag: 'counter',
          },
          {
            san: 'c3',
            title: 'Menyerang Gajah & Siapkan d4!',
            explanation:
              'Langkah inti Evans Gambit: mengusir Gajah Hitam sambil mempersiapkan dorongan pusat raksasa d4 dengan dukungan pion c3.',
            tag: 'attack',
            arrows: [{ from: 'c3', to: 'b4', color: 'red' }, { from: 'd2', to: 'd4', color: 'gold' }],
          },
          {
            san: 'Ba5',
            title: 'Konter GM: Mundur ke a5 (Paku c3)',
            explanation:
              'Gajah mundur ke a5 agar tetap aktif dan memaku pion c3 ke Raja Putih (setelah d4 nanti), jauh lebih aktif dibanding mundur pasif.',
            tag: 'counter',
            arrows: [{ from: 'a5', to: 'e1', color: 'green' }],
          },
          {
            san: 'd4',
            title: 'Ledakan Pusat Putih!',
            explanation: 'Putih langsung meledakkan pusat papan saat Raja Hitam masih berada di tengah.',
            tag: 'attack',
            arrows: [{ from: 'd4', to: 'e5', color: 'gold' }],
          },
          {
            san: 'd6',
            title: 'Konter Kokoh Lasker/Solid: Jaga e5 & Buka Gajah',
            explanation:
              'Hitam tidak panik memakan d4 secara sembarangan, melainkan memperkuat e5 dan bersiap rokade serta mengembalikan pion jika diperlukan demi keamanan Raja.',
            tag: 'counter',
          },
        ],
      },
      {
        id: 'evans-declined',
        name: 'Konter Aman Pemula: Evans Declined (4...Bb6)',
        counterStyle: 'Anti-Teori Aman',
        moves: [
          { san: 'e4', title: 'Pion e4', explanation: 'Putih menguasai pusat.', tag: 'development' },
          { san: 'e5', title: 'Pion e5', explanation: 'Hitam membalas di pusat.', tag: 'defense' },
          { san: 'Nf3', title: 'Kuda f3', explanation: 'Menyerang e5.', tag: 'development' },
          { san: 'Nc6', title: 'Kuda c6', explanation: 'Menjaga e5.', tag: 'defense' },
          { san: 'Bc4', title: 'Gajah c4', explanation: 'Membidik f7.', tag: 'attack' },
          { san: 'Bc5', title: 'Gajah c5', explanation: 'Membidik f2.', tag: 'development' },
          { san: 'b4', title: 'Evans Gambit!', explanation: 'Putih menawarkan pion b4 demi tempo di pusat.', tag: 'gambit' },
          {
            san: 'Bb6',
            title: 'Konter GM Praktis: Tolak Gambit (4...Bb6)',
            explanation:
              'Hitam menolak umpan b4 dengan tenang! Hasilnya Putih gagal dapat langkah gratis c3-d4, sementara pion b4 Putih nanti bisa diserang balik dengan ...a5.',
            tag: 'counter',
            arrows: [{ from: 'b6', to: 'f2', color: 'green' }],
          },
          {
            san: 'a4',
            title: 'Putih Mengancam Menjebak Gajah dengan a5',
            explanation: 'Putih memperluas ruang sayap menteri dan mengancam a5.',
            tag: 'attack',
            arrows: [{ from: 'a4', to: 'a5', color: 'red' }],
          },
          {
            san: 'a6',
            title: 'Memberi Petak Kabur a7 untuk Gajah',
            explanation: 'Langkah antisipasi cerdas agar Gajah selalu punya tempat aman di a7 jika didorong a5.',
            tag: 'counter',
            arrows: [{ from: 'b6', to: 'a7', color: 'green' }],
          },
        ],
      },
    ],
  },

  {
    id: 'smith-morra-gambit',
    name: 'Smith-Morra Gambit',
    indonesianName: 'Gambit Smith-Morra',
    side: 'w',
    difficulty: 'Pemula',
    style: 'Taktis & Lajur Terbuka',
    eco: 'B21',
    triggerMoves: ['e4', 'c5', 'd4', 'cxd4', 'c3'],
    summary:
      'Senjata favorit untuk menghancurkan Sicilian Defense! Putih mengorbankan pion c3 agar bisa cepat mengembangkan semua perwira dengan lajur c dan d terbuka lebar.',
    coreIdea:
      'Setelah 3...dxc3 4.Nxc3, Putih tidak perlu repot menghafal teori rumit Sicilian; semua perwira Putih meluncur mulus (Nf3, Bc4, O-O, Qe2, Rd1) membidik titik lemah d6 dan f7.',
    bestCounterName: 'Struktur Scheveningen Solid (d6 + e6 + Nc6) atau Tolak ke Alapin (3...Nf6)',
    counterSummary:
      'Jika diterima, Hitam bangun tembok kokoh d6 + e6 + a6 agar Kuda & Gajah Putih tidak bisa melompat masuk ke d5/b5/f7. Jika mau mematikan gaya gambit, cukup tolak dengan 3...Nf6!',
    phases: {
      opening: 'Putih keluar cepat dengan Nc3, Nf3, Bc4, O-O, Rd1; Hitam bangun tembok d6-e6 dan jangan biarkan pusat meledak sebelum rokade.',
      middlegame: 'Putih mencari pengorbanan taktis di d5, e5, atau f7; Hitam menukar perwira dan menstabilkan petak d5.',
      endgame: 'Jika badai mereda, Hitam unggul 1 pion bersih di sayap menteri.',
    },
    lines: [
      {
        id: 'sm-accepted',
        name: 'Jalur Utama: Accepted & Tembok Konter Hitam',
        counterStyle: 'Terima & Konsolidasi',
        moves: [
          { san: 'e4', title: 'Pion Pusat e4', explanation: 'Putih menguasai pusat.', tag: 'development' },
          { san: 'c5', title: 'Sicilian Defense', explanation: 'Hitam bertarung asimetris mengontrol petak d4 dari sayap.', tag: 'defense' },
          { san: 'd4', title: 'Langsung Membuka Pusat', explanation: 'Putih menantang pion c5 untuk membuka papan.', tag: 'attack' },
          { san: 'cxd4', title: 'Hitam Memakan Pion Pusat', explanation: 'Hitam menukar pion sayapnya dengan pion pusat Putih.', tag: 'counter' },
          {
            san: 'c3',
            title: 'Smith-Morra Gambit!',
            explanation:
              'Putih menawarkan pion c3 agar setelah dimakan, Putih langsung makan balik pakai Kuda (Nxc3). Hasilnya Kuda keluar gratis dan jalur c serta d terbuka lebar untuk Benteng!',
            tag: 'gambit',
            arrows: [{ from: 'c3', to: 'd4', color: 'gold' }],
          },
          {
            san: 'dxc3',
            title: 'Hitam Menerima Pion Gambit',
            explanation: 'Hitam mengambil pion ekstra, siap bertahan solid menghadapi perkembangan cepat Putih.',
            tag: 'counter',
          },
          {
            san: 'Nxc3',
            title: 'Perkembangan Gratis & Lajur Terbuka',
            explanation: 'Putih unggul 1 tempo perkembangan, Kuda langsung menguasai pusat, dan lajur d+c terbuka untuk Benteng.',
            tag: 'development',
            arrows: [{ from: 'c3', to: 'd5', color: 'gold' }],
          },
          {
            san: 'Nc6',
            title: 'Konter Solid: Kontrol d4 & e5',
            explanation: 'Hitam langsung mengembangkan Kuda dan menjaga petak kunci di pusat.',
            tag: 'counter',
          },
          {
            san: 'Nf3',
            title: 'Kuda Kedua Masuk Arena',
            explanation: 'Putih terus mempercepat perkembangan menuju rokade pendek.',
            tag: 'development',
          },
          {
            san: 'd6',
            title: 'Tembok Anti-Serangan (Mencegah e5!)',
            explanation:
              'Langkah krusial! Pion d6 mencegah dorongan e5 Putih yang biasa mengusir Kuda Hitam, sekaligus membuka diagonal Gajah c8.',
            tag: 'counter',
            arrows: [{ from: 'd6', to: 'e5', color: 'green' }],
          },
          {
            san: 'Bc4',
            title: 'Membidik f7',
            explanation: 'Gajah Putih menatap tajam titik lemah f7 dan menyiapkan rokade cepat.',
            tag: 'attack',
            arrows: [{ from: 'c4', to: 'f7', color: 'red' }],
          },
          {
            san: 'e6',
            title: 'Menutup Diagonal Gajah c4 — Pertahanan Kokoh!',
            explanation:
              'Tembok d6+e6 memblokir diagonal mematikan Gajah c4 ke f7 dan mengontrol petak d5! Selanjutnya Hitam main ...Nf6, ...Be7, ...O-O dengan keunggulan 1 pion aman.',
            tag: 'counter',
            arrows: [{ from: 'e6', to: 'd5', color: 'green' }],
          },
        ],
      },
      {
        id: 'sm-declined',
        name: 'Konter Anti-Gambit: Tolak ke Alapin (3...Nf6)',
        counterStyle: 'Mematikan Inisiatif',
        moves: [
          { san: 'e4', title: 'Pion e4', explanation: 'Putih membuka di pusat.', tag: 'development' },
          { san: 'c5', title: 'Sicilian Defense', explanation: 'Hitam mengontrol d4.', tag: 'defense' },
          { san: 'd4', title: 'Tantang c5', explanation: 'Putih membuka pusat.', tag: 'attack' },
          { san: 'cxd4', title: 'Makan d4', explanation: 'Hitam mengambil pion d4.', tag: 'counter' },
          { san: 'c3', title: 'Smith-Morra Gambit', explanation: 'Putih menawarkan pion c3.', tag: 'gambit' },
          {
            san: 'Nf6',
            title: 'Konter GM: Tolak Gambit & Serang e4!',
            explanation:
              'Langkah brilian untuk mematikan gaya main pelaku Smith-Morra! Hitam tidak mau memberi Putih lajur terbuka, malah balik menyerang pion e4 dan masuk ke Alapin Sicilian yang seimbang.',
            tag: 'counter',
            arrows: [{ from: 'f6', to: 'e4', color: 'green' }],
          },
          {
            san: 'e5',
            title: 'Putih Mendorong e5 Mengusir Kuda',
            explanation: 'Putih menyelamatkan pion e4 sekaligus menyerang Kuda f6.',
            tag: 'attack',
          },
          {
            san: 'Nd5',
            title: 'Kuda Hitam Bertengger Nyaman di Pusat!',
            explanation:
              'Kuda Hitam masuk ke pusat d5 dengan sangat kuat. Gambit Putih resmi gagal total karena tidak ada pengorbanan pion yang diterima.',
            tag: 'counter',
          },
        ],
      },
    ],
  },

  {
    id: 'vienna-gambit',
    name: 'Vienna Gambit',
    indonesianName: 'Gambit Wina',
    side: 'w',
    difficulty: 'Pemula',
    style: 'Taktis & Penuh Jebakan',
    eco: 'C29',
    triggerMoves: ['e4', 'e5', 'Nc3', 'Nf6', 'f4'],
    summary:
      'Versi lebih modern dan mematikan dari Gambit Raja. Jika Hitam refleks memakan pion f4, Putih langsung menghukumnya dengan 4.e5! mengusir Kuda f6 kembali ke kandang.',
    coreIdea:
      'Putih menunggu Hitam main 2...Nf6 dulu sebelum mendorong 3.f4, sehingga 3...exf4? menjadi kesalahan besar karena Kuda f6 langsung diserang 4.e5!.',
    bestCounterName: 'Serangan Balik Pusat 3...d5!',
    counterSummary:
      'JANGAN makan pion f4! Rumus wajib GM melawan Vienna Gambit adalah langsung memukul balik pusat dengan 3...d5!. Setelah 4.fxe5 Nxe4, posisi Hitam 100% setara dan aktif.',
    phases: {
      opening: 'Putih menguji apakah Hitam tahu konter 3...d5; jika Hitam salah makan f4, Putih mendominasi ruang.',
      middlegame: 'Pada jalur 3...d5, permainan terbuka penuh taktik di sekitar lajur f dan pusat e4/e5.',
      endgame: 'Kedua sisi biasanya punya struktur pion simetris di jalur utama 3...d5.',
    },
    lines: [
      {
        id: 'vienna-best-counter',
        name: 'Konter GM Terbaik: 3...d5! (Menghindari Jebakan)',
        counterStyle: 'Konter Sempurna GM',
        moves: [
          { san: 'e4', title: 'Pion Pusat e4', explanation: 'Putih mengambil pusat.', tag: 'development' },
          { san: 'e5', title: 'Balas e5', explanation: 'Hitam mengimbangi pusat.', tag: 'defense' },
          {
            san: 'Nc3',
            title: 'Vienna Game',
            explanation: 'Putih mengembangkan Kuda menjaga e4 sambil menyembunyikan rencana dorongan f4.',
            tag: 'development',
          },
          {
            san: 'Nf6',
            title: 'Kuda Menyerang e4',
            explanation: 'Hitam berkembang alami dan menekan pion e4.',
            tag: 'development',
          },
          {
            san: 'f4',
            title: 'Vienna Gambit!',
            explanation:
              'Putih menawarkan pion f4! Jebakannya: jika Hitam memakan 3...exf4?, Putih membalas 4.e5! mengusir Kuda f6 kembali ke g8 dan Putih menang posisi.',
            tag: 'gambit',
            arrows: [{ from: 'f4', to: 'e5', color: 'gold' }, { from: 'e4', to: 'e5', color: 'red' }],
          },
          {
            san: 'd5',
            title: 'Konter Wajib GM: 3...d5!',
            explanation:
              'SATU-SATUNYA konter terbaik ala Grandmaster! Hitam menolak umpan f4 dan langsung menghancurkan pusat Putih dengan d5.',
            tag: 'counter',
            arrows: [{ from: 'd5', to: 'e4', color: 'green' }],
          },
          {
            san: 'fxe5',
            title: 'Putih Memakan e5 & Menyerang Kuda',
            explanation: 'Putih mengambil pion e5 sekaligus mengancam Kuda f6.',
            tag: 'attack',
          },
          {
            san: 'Nxe4',
            title: 'Kuda Hitam Melompat ke Pusat e4!',
            explanation:
              'Kuda tidak mundur, melainkan maju memakan pion e4 dengan posisi dominan dan membuka diagonal Menteri/Gajah Hitam.',
            tag: 'counter',
            arrows: [{ from: 'e4', to: 'c3', color: 'green' }],
          },
          {
            san: 'Nf3',
            title: 'Putih Mengembangkan Kuda & Jaga h4',
            explanation: 'Menjaga petak h4 dari ancaman ...Qh4+ dan menambah kontrol atas d4/e5.',
            tag: 'development',
          },
          {
            san: 'Be7',
            title: 'Perkembangan Solid & Siap Rokade',
            explanation: 'Hitam menetralisir seluruh serangan Vienna Gambit dan siap rokade pendek dengan posisi super nyaman.',
            tag: 'counter',
          },
        ],
      },
      {
        id: 'vienna-trap',
        name: 'Demo Jebakan: Jika Hitam Salah Makan 3...exf4?',
        counterStyle: 'Hukuman Pemula',
        moves: [
          { san: 'e4', title: 'Pion e4', explanation: 'Putih menguasai pusat.', tag: 'development' },
          { san: 'e5', title: 'Pion e5', explanation: 'Hitam membalas.', tag: 'defense' },
          { san: 'Nc3', title: 'Vienna Game', explanation: 'Kuda menjaga e4 dan menyiapkan f4.', tag: 'development' },
          { san: 'Nf6', title: 'Kuda f6', explanation: 'Hitam menyerang e4.', tag: 'development' },
          { san: 'f4', title: 'Vienna Gambit!', explanation: 'Putih pasang umpan pion f4.', tag: 'gambit' },
          {
            san: 'exf4',
            title: 'Kesalahan Pemula! Menerima Umpan',
            explanation:
              'Hitam jatuh ke perangkap Vienna Gambit! Pion e5 hilang sehingga Putih bisa langsung melaju ke e5 mengusir Kuda f6.',
            tag: 'trap',
          },
          {
            san: 'e5',
            title: 'Hukuman GM: 4.e5! Kuda Terusir!',
            explanation:
              'Kuda f6 tidak punya petak maju yang aman (d5, e4, g4, h5 semua dijaga!). Kuda terpaksa pulang malu ke g8 atau Hitam kehilangan banyak tempo.',
            tag: 'brilliant',
            arrows: [{ from: 'e5', to: 'f6', color: 'red' }],
          },
          {
            san: 'Ng8',
            title: 'Kuda Terpaksa Pulang ke Petak Awal',
            explanation: 'Hitam rugi 2 tempo perkembangan penuh. Putih sekarang mendominasi seluruh papan dengan Nf3 dan d4!',
            tag: 'defense',
          },
        ],
      },
    ],
  },

  {
    id: 'danish-gambit',
    name: 'Danish Gambit',
    indonesianName: 'Gambit Denmark',
    side: 'w',
    difficulty: 'Pemula',
    style: 'Super Agresif (Korban 2 Pion)',
    eco: 'C21',
    triggerMoves: ['e4', 'e5', 'd4', 'exd4', 'c3'],
    summary:
      'Salah satu gambit paling liar! Putih siap mengorbankan DUA pion sekaligus (d4 dan b2) agar kedua Gajahnya langsung menembak sayap raja Hitam seperti meriam kembar.',
    coreIdea:
      'Setelah 3...dxc3 4.Bc4 cxb2 5.Bxb2, Putih sudah mengembangkan dua Gajah laser menghadap Raja Hitam padahal Hitam belum mengeluarkan satu perwira pun!',
    bestCounterName: 'Schlechter Defense (5...d5!) — Kembalikan 1 Pion',
    counterSummary:
      'Jangan panik bertahan pasif! Setelah memakan 2 pion, Hitam langsung kembalikan 1 pion dengan 5...d5! untuk memotong diagonal Gajah Putih, menukar Menteri, dan masuk ke endgame lebih unggul.',
    phases: {
      opening: 'Putih incar skakmat cepat di f7/g7; Hitam wajib potong diagonal Gajah dengan ...d5!.',
      middlegame: 'Jika Menteri sudah ditukar lewat jalur Schlechter, serangan Putih langsung padam.',
      endgame: 'Hitam memiliki struktur pion lebih rapi atau keunggulan pion di akhir permainan.',
    },
    lines: [
      {
        id: 'danish-schlechter',
        name: 'Jalur Utama & Konter GM Schlechter (5...d5!)',
        counterStyle: 'Kembalikan 1 Pion & Tukar Menteri',
        moves: [
          { san: 'e4', title: 'Pion e4', explanation: 'Putih membuka pusat.', tag: 'development' },
          { san: 'e5', title: 'Pion e5', explanation: 'Hitam membalas di pusat.', tag: 'defense' },
          { san: 'd4', title: 'Center Game', explanation: 'Putih langsung membuka pusat pada langkah ke-2.', tag: 'attack' },
          { san: 'exd4', title: 'Hitam Memakan d4', explanation: 'Hitam mengambil pion pusat.', tag: 'counter' },
          {
            san: 'c3',
            title: 'Danish Gambit Dimulai!',
            explanation: 'Putih tidak merebut d4, malah menawarkan pion kedua di c3 demi kecepatan perkembangan ekstrem!',
            tag: 'gambit',
            arrows: [{ from: 'c3', to: 'd4', color: 'gold' }],
          },
          { san: 'dxc3', title: 'Hitam Makan Pion Pertama', explanation: 'Hitam menerima pion c3.', tag: 'counter' },
          {
            san: 'Bc4',
            title: 'Menawarkan Pion b2 Juga!',
            explanation: 'Putih membiarkan b2 dimakan agar Gajah petak gelap c1 bisa langsung merebutnya dengan diagonal mematikan ke g7.',
            tag: 'gambit',
            arrows: [{ from: 'c4', to: 'f7', color: 'red' }],
          },
          { san: 'cxb2', title: 'Hitam Makan Pion Kedua', explanation: 'Hitam kini unggul 2 pion, namun harus tahu konter akuratnya!', tag: 'counter' },
          {
            san: 'Bxb2',
            title: 'Dua Gajah Laser Danish Gambit!',
            explanation: 'Lihat kedua Gajah Putih di c4 dan b2: keduanya mengiris langsung ke sayap raja Hitam (f7 dan g7).',
            tag: 'attack',
            arrows: [{ from: 'b2', to: 'g7', color: 'red' }, { from: 'c4', to: 'f7', color: 'red' }],
          },
          {
            san: 'd5',
            title: 'Konter GM Schlechter: 5...d5!! (Kembalikan 1 Pion)',
            explanation:
              'RUMUS EMAS MELAWAN GAMBIT! Hitam mengembalikan 1 pion demi menutup diagonal Gajah c4, membuka Gajah c8, dan mempersiapkan perkembangan cepat!',
            tag: 'brilliant',
            arrows: [{ from: 'd5', to: 'c4', color: 'green' }],
          },
          {
            san: 'Bxd5',
            title: 'Putih Merebut Kembali d5',
            explanation: 'Putih mengambil pion d5 (jika exd5, Hitam main ...Nf6 dengan permainan sangat mudah).',
            tag: 'attack',
          },
          {
            san: 'Nf6',
            title: 'Mengembangkan Kuda & Menyerang Gajah d5',
            explanation:
              'Hitam berkembang sambil mengancam memakan Gajah kuat d5! Bahkan jika Putih main 7.Bxf7+ Kxf7 8.Qxd8, Hitam punya balasan mematikan 8...Bb4+! yang merebut balik Menteri dan unggul di endgame.',
            tag: 'counter',
            arrows: [{ from: 'f6', to: 'd5', color: 'green' }],
          },
        ],
      },
    ],
  },

  {
    id: 'scotch-gambit',
    name: 'Scotch Gambit',
    indonesianName: 'Gambit Skotlandia',
    side: 'w',
    difficulty: 'Pemula',
    style: 'Dinamis & Cepat Rokade',
    eco: 'C44',
    triggerMoves: ['e4', 'e5', 'Nf3', 'Nc6', 'd4', 'exd4', 'Bc4'],
    summary:
      'Alternatif tajam dari Scotch Game. Alih-alih langsung makan balik d4 dengan Kuda, Putih mengembangkan Gajah ke c4 untuk menyerang f7 dan langsung rokade.',
    coreIdea:
      'Putih mengejar perkembangan ultra-cepat (Bc4, O-O, c3 atau e5) untuk menghukum Hitam bila tidak sigap mengembangkan perwiranya.',
    bestCounterName: '4...Nf6 (Balas Serang e4) atau 4...Bc5 (Solid)',
    counterSummary:
      'Hitam punya dua konter top GM: 4...Nf6 langsung menyerang pion e4 (memaksa permainan tajam yang seimbang), atau 4...Bc5 yang kokoh dan mudah dipahami pemula.',
    phases: {
      opening: 'Putih cepat rokade dan mendorong c3/e5; Hitam segera keluarkan Kuda f6 dan Gajah c5/b4.',
      middlegame: 'Pertarungan aktif di lajur e yang terbuka dan serangan ke kedua sayap raja.',
      endgame: 'Materi biasanya kembali seimbang sehingga struktur pion pusat menentukan pemenang.',
    },
    lines: [
      {
        id: 'scotch-nf6',
        name: 'Konter GM 1: 4...Nf6 (Aktif Menyerang e4)',
        counterStyle: 'Aktif & Dinamis',
        moves: [
          { san: 'e4', title: 'Pion e4', explanation: 'Putih menguasai pusat.', tag: 'development' },
          { san: 'e5', title: 'Pion e5', explanation: 'Hitam membalas di pusat.', tag: 'defense' },
          { san: 'Nf3', title: 'Kuda Menyerang e5', explanation: 'Putih berkembang dengan ancaman.', tag: 'development' },
          { san: 'Nc6', title: 'Kuda Menjaga e5', explanation: 'Hitam bertahan sambil berkembang.', tag: 'defense' },
          { san: 'd4', title: 'Scotch Opening', explanation: 'Putih langsung membongkar pusat e5.', tag: 'attack' },
          { san: 'exd4', title: 'Hitam Makan d4', explanation: 'Hitam menerima pertukaran di pusat.', tag: 'counter' },
          {
            san: 'Bc4',
            title: 'Scotch Gambit!',
            explanation:
              'Putih membiarkan pion d4 sementara demi mengembangkan Gajah ke petak agresif c4 (membidik f7) dan siap rokade cepat.',
            tag: 'gambit',
            arrows: [{ from: 'c4', to: 'f7', color: 'gold' }],
          },
          {
            san: 'Nf6',
            title: 'Konter GM: Serang Balik e4!',
            explanation:
              'Alih-alih pasif menjaga pion d4, Hitam langsung mengembangkan Kuda dan menyerang pion e4 Putih!',
            tag: 'counter',
            arrows: [{ from: 'f6', to: 'e4', color: 'green' }],
          },
          {
            san: 'e5',
            title: 'Putih Mendorong e5 Menyerang Kuda',
            explanation: 'Putih merebut ruang dan mengusir Kuda f6.',
            tag: 'attack',
          },
          {
            san: 'd5',
            title: 'Konter Balik Pusat 5...d5!',
            explanation:
              'Balasan indah ala Grandmaster! Alih-alih Kuda lari ketakutan, Hitam justru menyerang balik Gajah c4 Putih di pusat!',
            tag: 'brilliant',
            arrows: [{ from: 'd5', to: 'c4', color: 'green' }],
          },
          {
            san: 'Bb5',
            title: 'Gajah Pindah & Memaku Kuda c6',
            explanation: 'Putih menyelamatkan Gajah sekaligus memaku Kuda c6 ke Raja Hitam.',
            tag: 'attack',
          },
          {
            san: 'Ne4',
            title: 'Kuda Hitam Masuk ke Petak Emas e4',
            explanation: 'Kuda Hitam menetap kokoh di pusat e4; permainan terbuka dan sangat seimbang!',
            tag: 'counter',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // GAMBIT HITAM (7 GAMBIT UTAMA)
  // =========================================================================
  {
    id: 'benko-gambit',
    name: 'Benko Gambit',
    indonesianName: 'Gambit Benko (Volga)',
    side: 'b',
    difficulty: 'Menengah',
    style: 'Posisional Jangka Panjang',
    eco: 'A57',
    triggerMoves: ['d4', 'Nf6', 'c4', 'c5', 'd5', 'b5'],
    summary:
      'Gambit paling sehat secara posisional untuk Hitam! Hitam mengorbankan 1 pion di sayap menteri demi lajur a & b terbuka yang menekan Putih bahkan sampai ke ENDGAME.',
    coreIdea:
      'Berbeda dengan gambit lain yang takut masuk endgame, Benko Gambit justru SENANG menukar Menteri! Gajah g7 + dua Benteng di lajur a & b membuat pion a2/b2 Putih menderita sepanjang game.',
    bestCounterName: 'Menerima Penuh + Rokade Buatan (Kg2) atau Setengah Terima (5.b6)',
    counterSummary:
      'Putih bisa menerima pion lalu menetralisir Gajah f1 dan menyusun rokade buatan (Kf1-g3-Kg2) agar benteng sayap menteri tetap kokoh, atau menolak dengan 5.b6 agar lajur tidak terbuka.',
    phases: {
      opening: 'Hitam korban pion b5-a6 untuk membuka lajur a & b serta mengaktifkan Gajah fianchetto di g7.',
      middlegame: 'Hitam menumpuk Benteng di lajur a/b menekan b2 & a2; Putih berusaha mendorong pusat e4-e5.',
      endgame: 'Pengecualian langka: kompensasi gambit Hitam tetap sangat kuat di endgame karena tekanan permanen di sayap menteri!',
    },
    lines: [
      {
        id: 'benko-main',
        name: 'Jalur Utama GM: Accepted & Rokade Buatan Putih',
        counterStyle: 'Terima & Bertahan Kokoh',
        moves: [
          { san: 'd4', title: 'Pion Pusat d4', explanation: 'Putih menguasai pusat.', tag: 'development' },
          { san: 'Nf6', title: 'Indian Defense', explanation: 'Hitam mengontrol e4 dan d5 secara fleksibel.', tag: 'defense' },
          { san: 'c4', title: 'Putih Mengambil Ruang', explanation: 'Putih menambah kontrol pusat d5.', tag: 'development' },
          { san: 'c5', title: 'Benoni Structure', explanation: 'Hitam langsung menantang pion d4 dari sayap.', tag: 'attack' },
          { san: 'd5', title: 'Putih Maju Mengambil Ruang', explanation: 'Putih menutup pusat dan mengambil keunggulan ruang.', tag: 'attack' },
          {
            san: 'b5',
            title: 'Benko Gambit!!',
            explanation:
              'Hitam sengaja memberi pion b5 untuk menarik pion c4 Putih, lalu membongkar sayap menteri dengan ...a6 agar kedua Benteng Hitam langsung punya 2 jalur terbuka (a dan b) sampai akhir permainan!',
            tag: 'gambit',
            arrows: [{ from: 'b5', to: 'c4', color: 'gold' }],
          },
          {
            san: 'cxb5',
            title: 'Putih Menerima Pion Pertama',
            explanation: 'Putih mengambil pion yang ditawarkan.',
            tag: 'counter',
          },
          {
            san: 'a6',
            title: 'Membuka Lajur a & b!',
            explanation: 'Hitam menawarkan pion kedua (sebenarnya merebut balik a6 dengan Gajah) demi membuka seluruh sayap menteri.',
            tag: 'gambit',
            arrows: [{ from: 'a6', to: 'b5', color: 'gold' }],
          },
          {
            san: 'bxa6',
            title: 'Putih Memakan a6',
            explanation: 'Putih mempertahankan keunggulan 1 pion penuh.',
            tag: 'counter',
          },
          {
            san: 'Bxa6',
            title: 'Gajah Aktif Memotong Rokade Putih!',
            explanation:
              'Lihat Gajah a6: ia langsung mengincar Gajah f1 agar Putih tidak bisa rokade pendek dengan normal!',
            tag: 'attack',
            arrows: [{ from: 'a6', to: 'f1', color: 'red' }],
          },
          {
            san: 'Nc3',
            title: 'Konter GM Putih: Siapkan Pusat e4',
            explanation: 'Putih fokus mengontrol pusat dengan Nc3 lalu e4 untuk menyeimbangkan tekanan sayap menteri.',
            tag: 'counter',
          },
          {
            san: 'd6',
            title: 'Mengamankan Pusat & Buka Jalur Kuda',
            explanation: 'Hitam mencegah dorongan d6 dan menyiapkan ...g6, ...Bg7, ...O-O.',
            tag: 'development',
          },
          {
            san: 'e4',
            title: 'Putih Mengambil Pusat Besar',
            explanation: 'Putih rela menukar Gajah f1 agar mendapatkan pusat raksasa dan bersiap rokade buatan (Kf1-g3-Kg2).',
            tag: 'counter',
          },
          {
            san: 'Bxf1',
            title: 'Menghilangkan Hak Rokade Putih',
            explanation: 'Hitam memaksa Raja Putih bergerak ke f1.',
            tag: 'attack',
          },
          {
            san: 'Kxf1',
            title: 'Rokade Buatan Dimulai (g3 lalu Kg2)',
            explanation:
              'Konter Grandmaster! Raja Putih tidak berbahaya di f1 karena nanti akan masuk aman ke g2 setelah g3, sementara Putih unggul 1 pion bersih.',
            tag: 'counter',
            arrows: [{ from: 'f1', to: 'g2', color: 'green' }],
          },
        ],
      },
    ],
  },

  {
    id: 'budapest-gambit',
    name: 'Budapest Gambit',
    indonesianName: 'Gambit Budapest',
    side: 'b',
    difficulty: 'Pemula',
    style: 'Taktis & Penuh Jebakan',
    eco: 'A52',
    triggerMoves: ['d4', 'Nf6', 'c4', 'e5'],
    summary:
      'Gambit mengejutkan untuk Hitam melawan 1.d4! Hitam mengorbankan pion e5 untuk segera mengaktifkan Kuda ke g4 dan menciptakan ancaman taktis cepat (termasuk jebakan skakmat Kieninger).',
    coreIdea:
      'Jika Putih terlalu serakah mempertahankan pion ekstra e5 dengan langkah jelek, perwira Hitam langsung menyerbu dengan ...Nc6, ...Bb4+, ...Qe7 dan taktik skakmat di d3.',
    bestCounterName: 'Perkembangan Tenang 4.Bf4 atau 4.Nf3 (Siap Kembalikan Pion)',
    counterSummary:
      'Konter GM sangat simpel: terima pion (3.dxe5), kembangkan perwira secara wajar (4.Bf4 atau 4.Nf3), jangan serakah dengan 4.f4?. Kembalikan pion e5 di saat tepat demi keunggulan ruang & pasangan Gajah!',
    phases: {
      opening: 'Hitam menyerang e5 dengan ...Ng4, ...Nc6, ...Bb4+; Putih berkembang rapi (Bf4, Nf3, e3) dan tidak panik.',
      middlegame: 'Putih biasanya unggul struktur pion dan pasangan Gajah setelah pion e5 direbut balik Hitam.',
      endgame: 'Keunggulan struktur sayap menteri dan ruang Putih sangat menguntungkan di endgame.',
    },
    lines: [
      {
        id: 'budapest-gm-counter',
        name: 'Konter GM Terbaik: 4.Bf4 (Adler/Main Line)',
        counterStyle: 'Tenang & Dominan',
        moves: [
          { san: 'd4', title: 'Pion d4', explanation: 'Putih mengambil pusat.', tag: 'development' },
          { san: 'Nf6', title: 'Kuda f6', explanation: 'Hitam mengontrol pusat.', tag: 'defense' },
          { san: 'c4', title: 'Ruang Sayap Menteri', explanation: 'Putih memperkuat dominasi d5.', tag: 'development' },
          {
            san: 'e5',
            title: 'Budapest Gambit!',
            explanation:
              'Hitam langsung mengorbankan pion e5 untuk merusak rencana nyaman Putih di 1.d4 dan menciptakan serangan cepat dengan Kuda ke g4!',
            tag: 'gambit',
            arrows: [{ from: 'e5', to: 'd4', color: 'gold' }],
          },
          {
            san: 'dxe5',
            title: 'Putih Menerima Pion e5',
            explanation: 'Langkah terbaik Putih: terima pionnya, lalu berkembang secara alami.',
            tag: 'counter',
          },
          {
            san: 'Ng4',
            title: 'Kuda Menyerang Balik Pion e5',
            explanation: 'Kuda Hitam aktif mengincar pion e5 sambil membuka jalur bagi Gajah f8 dan Menteri.',
            tag: 'attack',
            arrows: [{ from: 'g4', to: 'e5', color: 'red' }],
          },
          {
            san: 'Bf4',
            title: 'Konter GM: Perkembangan + Jaga e5!',
            explanation:
              'Putih mengembangkan Gajah keluar dari rantai pion sebelum main e3, sambil melindungi e5 secara alami. Catatan: hindari 4.f4? yang melemahkan Raja!',
            tag: 'counter',
            arrows: [{ from: 'f4', to: 'e5', color: 'green' }],
          },
          {
            san: 'Nc6',
            title: 'Menambah Tekanan ke e5',
            explanation: 'Hitam menambah penyerang kedua pada pion e5.',
            tag: 'attack',
            arrows: [{ from: 'c6', to: 'e5', color: 'red' }],
          },
          {
            san: 'Nf3',
            title: 'Menjaga e5 dengan Perkembangan Alami',
            explanation: 'Kuda keluar ke petak idealnya, melindungi e5 sekaligus menyiapkan e3 dan Be2.',
            tag: 'counter',
          },
          {
            san: 'Bb4+',
            title: 'Skak Gajah — Jebakan Kieninger Mengintai!',
            explanation:
              'Hitam memberi skak dan menyiapkan ...Qe7. Hati-hati: jika Putih nanti salah blokir/mundur, ada jebakan skakmat Kuda di d3!',
            tag: 'trap',
            arrows: [{ from: 'b4', to: 'e1', color: 'red' }],
          },
          {
            san: 'Nbd2',
            title: 'Blokir Aman ala GM (Menjaga Struktur)',
            explanation:
              'Putih menutup skak dengan Kuda d2 (menjaga struktur pion tetap rapi, tidak rusak dobel di c3). Putih siap main a3 mengusir Gajah dan unggul nyaman!',
            tag: 'counter',
          },
        ],
      },
    ],
  },

  {
    id: 'stafford-gambit',
    name: 'Stafford Gambit',
    indonesianName: 'Gambit Stafford',
    side: 'b',
    difficulty: 'Pemula',
    style: 'Jebakan Kilat (Online Favorit)',
    eco: 'C42',
    triggerMoves: ['e4', 'e5', 'Nf3', 'Nf6', 'Nxe5', 'Nc6'],
    summary:
      'Gambit super populer di catur online! Hitam mengorbankan 1 pion dari Petrov Defense demi membuka kedua diagonal Gajah dan melancarkan jebakan skakmat kilat ke Raja Putih.',
    coreIdea:
      'Setelah 4.Nxc6 dxc6, Hitam punya pengembangan secepat kilat (...Bc5, ...Ng4, ...Qh4, ...h5) yang sangat mematikan jika Putih serakah mendorong 5.e5? atau lengah di f2.',
    bestCounterName: 'Refutasi GM Dingin: 5.d3! diikuti 6.Be2! (dan c3)',
    counterSummary:
      'Cara Grandmaster membantai Stafford Gambit sangat mudah diingat: 5.d3! (jangan dorong 5.e5?!) lalu 6.Be2! untuk menghentikan ...Ng4 selamanya! Setelah itu rokade dan kamu unggul 1 pion bersih.',
    phases: {
      opening: 'Hitam memasang jebakan ...Bc5 + ...Ng4 + ...Qh4; Putih mematikan semuanya cukup dengan 5.d3! dan 6.Be2!.',
      middlegame: 'Jika Putih menghindari jebakan awal, serangan Hitam macet dan struktur pion ganda Hitam di c6/c7 jadi lemah.',
      endgame: 'Putih menang mudah di endgame berkat keunggulan 1 pion bersih dan struktur pion jauh lebih sehat.',
    },
    lines: [
      {
        id: 'stafford-refutation',
        name: 'Konter Pembasmi GM: 5.d3! & 6.Be2! (Anti-Jebakan)',
        counterStyle: 'Refutasi Akurat GM',
        moves: [
          { san: 'e4', title: 'Pion Pusat e4', explanation: 'Putih membuka di pusat.', tag: 'development' },
          { san: 'e5', title: 'Balas e5', explanation: 'Hitam menyeimbangkan pusat.', tag: 'defense' },
          { san: 'Nf3', title: 'Menyerang e5', explanation: 'Kuda keluar menekan pion e5.', tag: 'development' },
          { san: 'Nf6', title: "Petrov's Defense", explanation: 'Hitam balik menyerang pion e4.', tag: 'defense' },
          { san: 'Nxe5', title: 'Putih Makan e5', explanation: 'Putih mengambil pion e5.', tag: 'attack' },
          {
            san: 'Nc6',
            title: 'Stafford Gambit!!',
            explanation:
              'Hitam tidak mengambil e4 (karena 3...Nxe4? 4.Qe2!), melainkan menawarkan pertukaran Kuda dan mengorbankan pion demi jalur serangan kilat!',
            tag: 'gambit',
            arrows: [{ from: 'c6', to: 'e5', color: 'gold' }],
          },
          {
            san: 'Nxc6',
            title: 'Putih Terima Pertukaran & Unggul 1 Pion',
            explanation: 'Putih memakan Kuda c6 dan merusak struktur pion Hitam.',
            tag: 'counter',
          },
          {
            san: 'dxc6',
            title: 'Membuka Diagonal Kedua Gajah & Lajur d',
            explanation:
              'Inilah yang Hitam inginkan: kedua Gajah serta Menteri Hitam langsung terbuka lebar untuk menyerang Raja Putih!',
            tag: 'attack',
            arrows: [{ from: 'f8', to: 'c5', color: 'red' }, { from: 'c8', to: 'g4', color: 'red' }],
          },
          {
            san: 'd3',
            title: 'Konter GM #1: 5.d3! (JANGAN 5.e5?!)',
            explanation:
              'Langkah krusial! Menjaga pion e4 dengan sangat kokoh dan mencegah ...Ne4 yang berbahaya. Jangan tergoda mendorong 5.e5? karena Hitam akan dapat serangan liar lewat ...Ne4 dan ...Bc5!',
            tag: 'brilliant',
            arrows: [{ from: 'd3', to: 'e4', color: 'green' }],
          },
          {
            san: 'Bc5',
            title: 'Hitam Mulai Mengincar Petak f2',
            explanation: 'Gajah c5 membidik f2 dan Hitam mengancam ...Ng4! yang menyerang f2 dua kali.',
            tag: 'trap',
            arrows: [{ from: 'c5', to: 'f2', color: 'red' }, { from: 'f6', to: 'g4', color: 'red' }],
          },
          {
            san: 'Be2',
            title: 'Konter GM #2: 6.Be2!! (Mematikan ...Ng4)',
            explanation:
              'RUMUS ANTI-STAFFORD! Dengan Be2, Putih menjaga petak g4 sehingga ancaman ...Ng4 langsung mati total! Setelah ini Putih tinggal rokade, c3, dan menang bersih unggul 1 pion!',
            tag: 'brilliant',
            arrows: [{ from: 'e2', to: 'g4', color: 'green' }],
          },
          {
            san: 'h5',
            title: 'Hitam Coba Terus Menyerang Sayap Raja',
            explanation: 'Hitam mendorong h5 untuk memaksa ...Ng4 nanti.',
            tag: 'attack',
          },
          {
            san: 'c3',
            title: 'Menyiapkan d4 — Menutup Gajah c5!',
            explanation:
              'Putih menyiapkan dorongan pusat d4 untuk menghancurkan inisiatif Hitam dan menjaga semua petak penting. Stafford Gambit resmi terpatahkan!',
            tag: 'counter',
            arrows: [{ from: 'd3', to: 'd4', color: 'green' }],
          },
        ],
      },
    ],
  },

  {
    id: 'englund-gambit',
    name: 'Englund Gambit',
    indonesianName: 'Gambit Englund (Engeland Trap)',
    aliases: ['engeland', 'england', 'englund trap', 'jebakan englund'],
    side: 'b',
    difficulty: 'Pemula',
    style: 'Jebakan Skakmat 8 Langkah',
    eco: 'A40',
    triggerMoves: ['d4', 'e5'],
    summary:
      'Gambit langsung pada langkah ke-1 melawan 1.d4! Sangat populer karena jebakan skakmat 8 langkah (4...Qb4+ lalu 6...Bb4! 8...Qc1#), tapi sebenarnya hancur total jika Putih hafal konter GM 6.Nc3!.',
    coreIdea:
      'Memancing Putih bermain pasif setelah 2.dxe5 Nc6 3.Nf3 Qe7 4.Bf4 Qb4+ 5.Bd2 Qxb2. Jika Putih salah menutup pakai 6.Bc3?, Hitam balas 6...Bb4! (PIN!) dan langsung menang Benteng atau Skakmat di c1!',
    bestCounterName: 'Refutasi GM: 5.Bd2! Qxb2 6.Nc3! lalu Rb1',
    counterSummary:
      'Saat Hitam memberi skak 4...Qb4+, tutup dengan 5.Bd2! lalu biarkan b2 dimakan — balas 6.Nc3! (JANGAN 6.Bc3?!). Benteng a1 aman dan Menteri Hitam langsung terpojok oleh Rb1!',
    phases: {
      opening: 'Hitam buru-buru mengeluarkan Menteri mencari jebakan; Putih menghukumnya dengan Bd2! + Nc3! + Rb1.',
      middlegame: 'Menteri Hitam terus dikejar-kejar perwira Putih hingga tertinggal jauh dalam perkembangan.',
      endgame: 'Jika sampai endgame, Putih biasanya sudah unggul materi besar atau menang serangan sebelum endgame.',
    },
    lines: [
      {
        id: 'englund-refutation',
        name: 'Konter Penghancur GM: 5.Bd2! Qxb2 6.Nc3!',
        counterStyle: 'Hukum Jebakan Pemula',
        moves: [
          { san: 'd4', title: 'Pion Pusat d4', explanation: 'Putih menguasai pusat.', tag: 'development' },
          {
            san: 'e5',
            title: 'Englund Gambit!',
            explanation: 'Hitam langsung mengorbankan pion e5 pada langkah ke-1 untuk mengajak main jebakan cepat.',
            tag: 'gambit',
            arrows: [{ from: 'e5', to: 'd4', color: 'gold' }],
          },
          { san: 'dxe5', title: 'Putih Menerima Pion Gratis', explanation: 'Jangan ragu! Makan pion pusat gratis ini.', tag: 'counter' },
          { san: 'Nc6', title: 'Menyerang Pion e5', explanation: 'Hitam mengembangkan Kuda dan menekan e5.', tag: 'attack' },
          { san: 'Nf3', title: 'Putih Menjaga e5', explanation: 'Perkembangan alami sambil mempertahankan pion ekstra.', tag: 'counter' },
          { san: 'Qe7', title: 'Menambah Tekanan ke e5', explanation: 'Menteri Hitam keluar menyerang e5 dan menyiapkan jebakan ...Qb4+.', tag: 'trap' },
          { san: 'Bf4', title: 'Menjaga e5 dengan Gajah', explanation: 'Putih mengembangkan Gajah dan mempertahankan e5.', tag: 'counter' },
          {
            san: 'Qb4+',
            title: 'Jebakan Englund: Garpu Raja, Gajah f4 & Pion b2!',
            explanation:
              'Inilah perangkap yang ditunggu pemain Englund! Menteri memberi skak sambil menyerang Gajah f4 dan pion b2 sekaligus.',
            tag: 'trap',
            arrows: [
              { from: 'b4', to: 'e1', color: 'red' },
              { from: 'b4', to: 'f4', color: 'red' },
              { from: 'b4', to: 'b2', color: 'red' },
            ],
          },
          {
            san: 'Bd2',
            title: 'Konter GM #1: 5.Bd2!! (Tutup Skak & Selamatkan Gajah)',
            explanation:
              'Gajah mundur ke d2 sekaligus menutup skak dan memukul balik Menteri Hitam! Jangan tutup dengan Qd2? karena akan terkena paku ...Bb4!',
            tag: 'brilliant',
            arrows: [{ from: 'd2', to: 'b4', color: 'green' }],
          },
          {
            san: 'Qxb2',
            title: 'Hitam Makan b2 & Mengancam Benteng a1',
            explanation: 'Hitam mengira menang Benteng a1, tapi lihat balasan mematikan Putih!',
            tag: 'attack',
          },
          {
            san: 'Nc3',
            title: 'Konter GM #2: 6.Nc3!! (Menyelamatkan a1 & Menjebak Menteri)',
            explanation:
              'Langkah brilian! Benteng a1 sekarang aman dijaga oleh Menteri d1 dan Gajah d2, sementara Kuda c3 siap mengancam Nb5/Nd5 dan Rb1! Hitam kalah besar secara posisi.',
            tag: 'brilliant',
            arrows: [{ from: 'a1', to: 'b1', color: 'green' }, { from: 'c3', to: 'b5', color: 'gold' }],
          },
          {
            san: 'Bb4',
            title: 'Hitam Mencoba Memaku Kuda c3',
            explanation: 'Hitam berharap memaku Kuda c3 ke Benteng a1.',
            tag: 'trap',
          },
          {
            san: 'Rb1',
            title: 'Benteng Menyerang Menteri — Englund Hancur Total!',
            explanation:
              'Benteng keluar dari ancaman sekaligus mengusir Menteri Hitam! Setelah 7...Qa3 8.Rb3 Qa5 9.a3, Putih unggul telak dalam perkembangan dan ruang.',
            tag: 'brilliant',
            arrows: [{ from: 'b1', to: 'b2', color: 'green' }],
          },
        ],
      },
      {
        id: 'englund-mate-trap',
        name: 'Demo Jebakan Skakmat 8 Langkah (Jika Putih Salah 6.Bc3?)',
        counterStyle: 'Trap Skakmat c1#',
        moves: [
          { san: 'd4', title: 'Pion d4', explanation: 'Putih buka di pusat.', tag: 'development' },
          { san: 'e5', title: 'Englund Gambit!', explanation: 'Hitam melempar umpan pion e5.', tag: 'gambit' },
          { san: 'dxe5', title: 'Putih Makan e5', explanation: 'Putih terima pion.', tag: 'counter' },
          { san: 'Nc6', title: 'Kuda Menyerang e5', explanation: 'Hitam tekan e5.', tag: 'attack' },
          { san: 'Nf3', title: 'Kuda Jaga e5', explanation: 'Putih jaga e5.', tag: 'defense' },
          { san: 'Qe7', title: 'Menteri Incar e5 & b4', explanation: 'Hitam pasang posisi jebakan.', tag: 'trap' },
          { san: 'Bf4', title: 'Gajah Jaga e5', explanation: 'Putih tampak aman menjaga e5.', tag: 'defense' },
          { san: 'Qb4+', title: 'Garpu 3 Target Sekaligus!', explanation: 'Skak ke Raja + serang Gajah f4 + serang pion b2!', tag: 'trap' },
          { san: 'Bd2', title: 'Putih Tutup Skak', explanation: 'Gajah mundur menjaga f4 dan menutup skak.', tag: 'defense' },
          { san: 'Qxb2', title: 'Menteri Sambar b2 & Incar Benteng a1', explanation: 'Sekarang lihat kesalahan yang sering dilakukan pemula Putih!', tag: 'attack' },
          {
            san: 'Bc3',
            title: 'BLUNDER PEMULA: 6.Bc3? (Seharusnya 6.Nc3!)',
            explanation: 'Putih mengira Gajah c3 bisa menjaga Benteng a1 sekaligus mengusir Menteri — padahal masuk jebakan maut!',
            tag: 'trap',
          },
          {
            san: 'Bb4',
            title: 'JEBAKAN ENGLUND: 6...Bb4!! (PIN Gajah c3!)',
            explanation: 'Gajah c3 sekarang TERPAKU ke Raja Putih! Putih tidak bisa makan Menteri b2 lagi!',
            tag: 'brilliant',
            arrows: [{ from: 'b4', to: 'e1', color: 'red' }],
          },
          {
            san: 'Qd2',
            title: 'Putih Coba Menjaga Gajah c3',
            explanation: 'Putih terpaksa keluarkan Menteri untuk membantu Gajah c3.',
            tag: 'defense',
          },
          { san: 'Bxc3', title: 'Hitam Makan Gajah c3!', explanation: 'Menyerang Menteri d2 dan Benteng a1 sekaligus!', tag: 'attack' },
          { san: 'Qxc3', title: 'Putih Terjebak Makan Balik ke c3!', explanation: 'Kelihatannya aman... TAPI lihat baris paling belakang Putih!', tag: 'trap' },
          {
            san: 'Qc1#',
            title: 'SKAKMAT 8 LANGKAH!! (8...Qc1#)',
            explanation: 'Menteri Hitam langsung turun ke c1 dan SKAKMAT! Itulah alasan wajib hafal 6.Nc3! saat melawan Englund Gambit.',
            tag: 'brilliant',
            arrows: [{ from: 'c1', to: 'e1', color: 'red' }],
          },
        ],
      },
    ],
  },

  {
    id: 'schliemann-gambit',
    name: 'Schliemann (Jaenisch) Gambit',
    indonesianName: 'Gambit Schliemann (Ruy Lopez)',
    side: 'b',
    difficulty: 'Menengah',
    style: 'Serangan Balik Tajam',
    eco: 'C63',
    triggerMoves: ['e4', 'e5', 'Nf3', 'Nc6', 'Bb5', 'f5'],
    summary:
      'Cara berani Hitam membalas Ruy Lopez! Alih-alih bertahan pasif, Hitam langsung melempar Gambit Raja terbalik dengan 3...f5 untuk merebut inisiatif.',
    coreIdea:
      'Jika Putih makan 4.exf5, Hitam langsung melaju dengan 4...e4! mengusir Kuda f3 dan memperoleh pusat serta serangan cepat di lajur f.',
    bestCounterName: '4.Nc3! (Berkembang & Menyerang Balik Pusat)',
    counterSummary:
      'Putih tidak perlu terburu-buru makan f5. Mainkan 4.Nc3! yang menjaga e4, menambah tekanan, dan memaksa Hitam mengambil keputusan sulit di pusat sementara Raja Hitam terbuka.',
    phases: {
      opening: 'Hitam memicu kekacauan di sayap raja dengan ...f5; Putih merespons tenang 4.Nc3! lalu d4.',
      middlegame: 'Pertarungan tajam di lajur e dan f; Raja Hitam sering kali harus ekstra hati-hati karena pion f sudah maju.',
      endgame: 'Struktur pion Putih umumnya lebih kokoh jika berhasil menukar perwira penyerang.',
    },
    lines: [
      {
        id: 'schliemann-main',
        name: 'Konter GM Terbaik: 4.Nc3!',
        counterStyle: 'Presisi Grandmaster',
        moves: [
          { san: 'e4', title: 'Pion e4', explanation: 'Putih mengambil pusat.', tag: 'development' },
          { san: 'e5', title: 'Pion e5', explanation: 'Hitam membalas di pusat.', tag: 'defense' },
          { san: 'Nf3', title: 'Menyerang e5', explanation: 'Kuda keluar mengancam e5.', tag: 'development' },
          { san: 'Nc6', title: 'Menjaga e5', explanation: 'Kuda melindungi pion e5.', tag: 'defense' },
          { san: 'Bb5', title: 'Ruy Lopez (Spanish Game)', explanation: 'Pembukaan paling klasik di catur, menekan penjaga pion e5.', tag: 'attack' },
          {
            san: 'f5',
            title: 'Schliemann / Jaenisch Gambit!',
            explanation:
              'Hitam tidak mau bermain pasif! Dengan ...f5, Hitam menantang pusat e4 Putih secara langsung dan membuka lajur f.',
            tag: 'gambit',
            arrows: [{ from: 'f5', to: 'e4', color: 'gold' }],
          },
          {
            san: 'Nc3',
            title: 'Konter GM: 4.Nc3! (Jaga e4 & Siap Serang Balik)',
            explanation:
              'Langkah terkuat melawan Schliemann! Putih menjaga e4 tanpa memberi Hitam dorongan gratis ...e4, sekaligus mempercepat perkembangan.',
            tag: 'counter',
            arrows: [{ from: 'c3', to: 'e4', color: 'green' }],
          },
          {
            san: 'fxe4',
            title: 'Hitam Membuka Lajur f',
            explanation: 'Hitam makan e4 untuk membuka lajur f bagi Benteng.',
            tag: 'attack',
          },
          {
            san: 'Nxe4',
            title: 'Kuda Putih Dominan di Pusat',
            explanation: 'Putih merebut balik dengan Kuda yang sangat aktif di tengah papan.',
            tag: 'counter',
          },
          {
            san: 'd5',
            title: 'Hitam Merebut Ruang Pusat',
            explanation: 'Hitam mengusir Kuda e4 dan mengambil ruang pusat.',
            tag: 'attack',
          },
          {
            san: 'Nxe5',
            title: 'Taktik GM: Memanfaatkan Paku Kuda c6!',
            explanation:
              'Karena Kuda c6 terpaku oleh Gajah b5, Putih bisa makan pion e5! Permainan masuk ke taktik tajam di mana Putih punya inisiatif kuat terhadap Raja Hitam.',
            tag: 'brilliant',
            arrows: [{ from: 'b5', to: 'e8', color: 'green' }, { from: 'e5', to: 'c6', color: 'gold' }],
          },
        ],
      },
    ],
  },

  {
    id: 'marshall-attack',
    name: 'Marshall Attack',
    indonesianName: 'Serangan Marshall (Ruy Lopez)',
    side: 'b',
    difficulty: 'Master',
    style: 'Serangan GM Kelas Dunia',
    eco: 'C89',
    triggerMoves: ['e4', 'e5', 'Nf3', 'Nc6', 'Bb5', 'a6', 'Ba4', 'Nf6', 'O-O', 'Be7', 'Re1', 'b5', 'Bb3', 'O-O', 'c3', 'd5'],
    summary:
      'Gambit legendaris level Kejuaraan Dunia! Setelah semua perwira berkembang di Ruy Lopez, Hitam tiba-tiba mengorbankan pion e5 lewat 8...d5! demi badai serangan ke Raja Putih.',
    coreIdea:
      'Frank Marshall menyimpannya secara rahasia selama bertahun-tahun untuk melawan Capablanca. Dengan ...d5!, seluruh perwira Hitam (Gajah d6, Menteri h4, Benteng e8) serentak menggempur rokade Putih.',
    bestCounterName: 'Anti-Marshall (8.a4 / 8.h3) atau Bertahan Presisi di Jalur Utama',
    counterSummary:
      'Banyak Grandmaster memilih Anti-Marshall (8.a4 atau 8.h3) untuk menghindari badai teori. Jika diterima, Putih wajib bertahan presisi lalu mengembalikan materi atau menang dengan pion ekstra di endgame.',
    phases: {
      opening: 'Dimulai cukup dalam (langkah ke-8) setelah kedua pihak rokade; Hitam meledakkan pusat dengan 8...d5!.',
      middlegame: 'Hitam menyerang rokade Putih dengan ...Bd6, ...Qh4, ...Qh3; Putih menjaga f2/h2 dengan cermat.',
      endgame: 'Jika Putih selamat dari serangan langsung, 1 pion ekstra Putih menjadi senjata kemenangan di endgame.',
    },
    lines: [
      {
        id: 'marshall-main',
        name: 'Jalur Klasik GM: Marshall Attack (8...d5!)',
        counterStyle: 'Teori Kejuaraan Dunia',
        moves: [
          { san: 'e4', title: 'Pion e4', explanation: 'Putih membuka pusat.', tag: 'development' },
          { san: 'e5', title: 'Pion e5', explanation: 'Hitam mengimbangi pusat.', tag: 'defense' },
          { san: 'Nf3', title: 'Kuda f3', explanation: 'Menyerang e5.', tag: 'development' },
          { san: 'Nc6', title: 'Kuda c6', explanation: 'Menjaga e5.', tag: 'defense' },
          { san: 'Bb5', title: 'Ruy Lopez', explanation: 'Menekan Kuda c6.', tag: 'attack' },
          { san: 'a6', title: 'Morphy Defense', explanation: 'Menanyakan maksud Gajah b5.', tag: 'defense' },
          { san: 'Ba4', title: 'Gajah Tetap di Diagonal', explanation: 'Menjaga tekanan pada c6/e5.', tag: 'attack' },
          { san: 'Nf6', title: 'Kuda Menyerang e4', explanation: 'Berkembang sambil menyerang e4.', tag: 'development' },
          { san: 'O-O', title: 'Putih Rokade Cepat', explanation: 'Raja aman dan Benteng siap ke e1.', tag: 'defense' },
          { san: 'Be7', title: 'Menutup Lajur e & Siap Rokade', explanation: 'Hitam bersiap rokade pendek.', tag: 'development' },
          { san: 'Re1', title: 'Benteng Menjaga e4', explanation: 'Sekarang Putih benar-benar mengancam makan pion e5.', tag: 'development' },
          { san: 'b5', title: 'Mengusir Gajah a4', explanation: 'Hitam mengambil ruang di sayap menteri.', tag: 'defense' },
          { san: 'Bb3', title: 'Gajah Mundur Membidik f7', explanation: 'Petak ideal Gajah Spanyol.', tag: 'development' },
          { san: 'O-O', title: 'Hitam Rokade', explanation: 'Raja Hitam aman, panggung siap untuk kejutan!', tag: 'defense' },
          { san: 'c3', title: 'Menyiapkan Pusat d4', explanation: 'Putih bersiap mendorong d4 dan menguasai seluruh pusat.', tag: 'development' },
          {
            san: 'd5',
            title: 'MARSHALL ATTACK!! (8...d5!)',
            explanation:
              'Bom pembukaan paling terkenal di sejarah catur! Hitam mengorbankan pion e5 agar bisa membanjiri sayap raja Putih dengan semua perwiranya.',
            tag: 'gambit',
            arrows: [{ from: 'd5', to: 'e4', color: 'gold' }],
          },
          { san: 'exd5', title: 'Putih Menerima Tantangan', explanation: 'Putih makan d5 untuk mengambil pion e5.', tag: 'counter' },
          { san: 'Nxd5', title: 'Kuda Rebut d5', explanation: 'Hitam membuka jalur Menteri dan Gajah.', tag: 'attack' },
          { san: 'Nxe5', title: 'Putih Mengambil Pion Gambit e5', explanation: 'Putih sekarang unggul 1 pion.', tag: 'counter' },
          { san: 'Nxe5', title: 'Pertukaran Kuda di Pusat', explanation: 'Hitam menyedot Benteng Putih ke e5 agar bisa diserang dengan tempo.', tag: 'attack' },
          { san: 'Rxe5', title: 'Benteng Putih di e5', explanation: 'Benteng Putih terekspos sejenak di tengah papan.', tag: 'counter' },
          {
            san: 'c6',
            title: 'Menjaga Kuda d5 — Siap Serbuan ...Bd6 & ...Qh4!',
            explanation:
              'Hitam memperkokoh Kuda d5, lalu akan meluncurkan ...Bd6 (usir Benteng e5) dan ...Qh4 (serang h2 & f2). Serangan GM murni!',
            tag: 'attack',
            arrows: [{ from: 'e7', to: 'd6', color: 'red' }, { from: 'd8', to: 'h4', color: 'red' }],
          },
        ],
      },
    ],
  },

  {
    id: 'elephant-gambit',
    name: 'Elephant Gambit',
    indonesianName: 'Gambit Gajah',
    side: 'b',
    difficulty: 'Pemula',
    style: 'Kejutan Agresif',
    eco: 'C40',
    triggerMoves: ['e4', 'e5', 'Nf3', 'd5'],
    summary:
      'Gambit kejutan pada langkah ke-2 Hitam! Alih-alih melindungi pion e5, Hitam langsung menabrak pusat dengan 2...d5 untuk memaksa permainan kacau sejak awal.',
    coreIdea:
      'Keluar dari semua teori Italian/Ruy Lopez di langkah ke-2 dan berharap Putih bingung memilih antara 3.exd5 atau 3.Nxe5.',
    bestCounterName: '3.exd5 Bd6 4.d4 e4 5.Ne5 atau 3.Nxe5 Bd6 4.d4',
    counterSummary:
      'Putih cukup tenang memakan 3.exd5! (atau 3.Nxe5), lalu mengembangkan perwira ke petak pusat yang kuat. Struktur dan perkembangan Putih jauh lebih unggul.',
    phases: {
      opening: 'Hitam mengorbankan pion pusat; Putih mengambil pion dengan tenang dan mendominasi pusat.',
      middlegame: 'Putih memanfaatkan keunggulan ruang, perkembangan lebih rapi, dan kelemahan pion e4/d5 Hitam.',
      endgame: 'Keunggulan 1 pion bersih atau struktur lebih kuat memenangkan Putih di endgame.',
    },
    lines: [
      {
        id: 'elephant-counter',
        name: 'Konter GM Terbaik: 3.exd5! Bd6 4.d4 e4 5.Ne5',
        counterStyle: 'Dominasi Pusat',
        moves: [
          { san: 'e4', title: 'Pion e4', explanation: 'Putih mengambil pusat.', tag: 'development' },
          { san: 'e5', title: 'Pion e5', explanation: 'Hitam mengimbangi pusat.', tag: 'defense' },
          { san: 'Nf3', title: 'Menyerang e5', explanation: 'Putih mengembangkan Kuda mengancam e5.', tag: 'development' },
          {
            san: 'd5',
            title: 'Elephant Gambit!',
            explanation: 'Hitam membiarkan e5 dan langsung memukul pusat d5 untuk memicu kekacauan.',
            tag: 'gambit',
            arrows: [{ from: 'd5', to: 'e4', color: 'gold' }],
          },
          {
            san: 'exd5',
            title: 'Konter GM: Makan d5!',
            explanation: 'Langkah paling bersih: Putih mengambil pion d5 sambil membuka lajur e dan tetap mengancam e5.',
            tag: 'counter',
          },
          {
            san: 'Bd6',
            title: 'Hitam Menjaga e5 & Siap ...e4',
            explanation: 'Hitam mencoba mempertahankan pion e5 agar bisa mendorongnya ke e4.',
            tag: 'attack',
          },
          {
            san: 'd4',
            title: 'Hantam Balik Pusat!',
            explanation: 'Putih tidak bertahan pasif, langsung memecah pusat dan membuka semua perwiranya.',
            tag: 'counter',
            arrows: [{ from: 'd4', to: 'e5', color: 'green' }],
          },
          {
            san: 'e4',
            title: 'Hitam Mendorong e4 Mengusir Kuda',
            explanation: 'Hitam mengklaim ruang dan menyerang Kuda f3.',
            tag: 'attack',
          },
          {
            san: 'Ne5',
            title: 'Kuda Putih Bertengger Super Kuat di e5!',
            explanation:
              'Alih-alih mundur, Kuda melompat maju ke petak pos terdepan (outpost) e5! Putih unggul 1 pion, posisi sangat dominan, dan siap rokade cepat.',
            tag: 'brilliant',
            arrows: [{ from: 'e5', to: 'f7', color: 'green' }],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // 6 GAMBIT TAMBAHAN POPULER & VIRAL (ALIEN, MAGNUS, HALLOWEEN, ITALIAN, LONDON, FRIED LIVER)
  // =========================================================================
  {
    id: 'alien-gambit',
    name: 'Alien Gambit',
    indonesianName: 'Gambit Alien (Anti Caro-Kann Viral)',
    side: 'w',
    difficulty: 'Menengah',
    style: 'Korban Kuda Super Liar',
    eco: 'B15',
    triggerMoves: ['e4', 'c6', 'd4', 'd5', 'Nc3', 'dxe4', 'Nxe4', 'Nf6', 'Ng5', 'h6', 'Nxf7'],
    summary:
      'Gambit super viral melawan Pertahanan Caro-Kann! Putih nekat mengorbankan SATU KUDA penuh di f7 agar Raja Hitam tertarik keluar ke lapangan terbuka dan tidak bisa rokade selamanya.',
    coreIdea:
      'Cara gampangnya: Putih kasih Kuda gratis ke Raja Hitam supaya Raja Hitam jadi telanjang di tengah papan! Setelah itu Putih serbu pakai Nf3, Ne5+, Bc4+, dan Qd3!',
    bestCounterName: 'Konter Tenang GM: 6...Kxf7 7.Nf3 e6! (Jangan 7...Bg4?!) lalu tutup diagonal & amankan Raja',
    counterSummary:
      'Jangan panik dan JANGAN main 7...Bg4? (nanti kena garpu skak 8.Ne5+!). Cukup main tenang 7...e6! untuk menutup diagonal Gajah c4, lalu susun ...Bd6, ...Re8, dan bawa Raja aman ke g8. Hitam menang mudah unggul 1 Kuda!',
    phases: {
      opening: 'Putih korbankan Kuda di f7 untuk merusak rokade Hitam; Hitam terima Kuda lalu WAJIB tutup diagonal dengan ...e6!',
      middlegame: 'Putih kejar Raja Hitam pakai Ne5+, Bc4+, Qd3; Hitam tukar perwira sebanyak mungkin agar serangan Putih mati.',
      endgame: 'Jika Hitam selamat sampai akhir, keunggulan 1 Kuda penuh memberi kemenangan mutlak.',
    },
    lines: [
      {
        id: 'alien-gm-counter',
        name: 'Konter GM Terbaik: 7...e6! (Tenang & Menang Kuda)',
        counterStyle: 'Anti-Panik GM',
        moves: [
          { san: 'e4', title: 'Buka di Pusat e4', explanation: 'Putih mulai dengan langkah paling klasik untuk menguasai tengah papan.', tag: 'development' },
          { san: 'c6', title: 'Caro-Kann Defense', explanation: 'Hitam bersiap mendorong d5 secara kokoh pada langkah berikutnya.', tag: 'defense' },
          { san: 'd4', title: 'Bangun Pusat Penuh', explanation: 'Putih langsung mengambil 2 petak tengah sekaligus: e4 dan d4.', tag: 'development' },
          { san: 'd5', title: 'Hitam Menantang e4', explanation: 'Hitam langsung menghantam pion pusat Putih.', tag: 'attack' },
          { san: 'Nc3', title: 'Kuda Menjaga e4', explanation: 'Putih menjaga pion e4 sekaligus mengeluarkan Kuda.', tag: 'development' },
          { san: 'dxe4', title: 'Hitam Tukar Pion di Pusat', explanation: 'Hitam memakan e4 agar Kuda Putih maju ke tengah.', tag: 'counter' },
          { san: 'Nxe4', title: 'Kuda Putih Aktif di Tengah', explanation: 'Putih merebut balik dengan Kuda yang sangat lincah di e4.', tag: 'development' },
          { san: 'Nf6', title: 'Hitam Menantang Kuda e4', explanation: 'Hitam mengeluarkan Kuda sambil mengajak tukar Kuda di e4.', tag: 'development' },
          {
            san: 'Ng5',
            title: 'Pancingan Alien Gambit: 5.Ng5!',
            explanation:
              'Putih sengaja tidak tukar Kuda, malah lompat maju ke g5 mengincar f7! Ini pancingan supaya Hitam refleks mengusir Kuda dengan ...h6.',
            tag: 'trap',
            arrows: [{ from: 'g5', to: 'f7', color: 'gold' }],
          },
          {
            san: 'h6',
            title: 'Hitam Mengusir Kuda — Pintu Alien Terbuka!',
            explanation: 'Hitam mencoba mengusir Kuda g5, tapi malah memberi lampu hijau bagi pengorbanan gila Putih!',
            tag: 'defense',
          },
          {
            san: 'Nxf7',
            title: 'ALIEN GAMBIT!! (6.Nxf7!)',
            explanation:
              'Kuda Putih langsung menabrak f7 mengorbankan dirinya! Tujuannya memaksa Raja Hitam keluar rumah, kehilangan hak rokade, dan kena serangan kilat.',
            tag: 'gambit',
            arrows: [{ from: 'f7', to: 'e8', color: 'red' }, { from: 'f7', to: 'd8', color: 'red' }],
          },
          {
            san: 'Kxf7',
            title: 'Hitam Wajib Makan Kuda',
            explanation: 'Raja harus makan Kuda karena kalau tidak, Menteri d8 dan Benteng h8 kena garpu sekaligus!',
            tag: 'counter',
          },
          {
            san: 'Nf3',
            title: 'Siapkan Serangan Ne5+ & Bc4+',
            explanation: 'Kuda Putih kedua langsung bersiap melompat ke e5 memberi skak maut! Hati-hati jebakan 7...Bg4?.',
            tag: 'attack',
            arrows: [{ from: 'f3', to: 'e5', color: 'red' }],
          },
          {
            san: 'e6',
            title: 'Konter GM Terbaik: 7...e6!! (Tutup Pintu Serangan)',
            explanation:
              'Langkah paling pintar! Pion e6 langsung memblokir ancaman skak Gajah c4 dan membuka jalan Gajah f8 ke d6 untuk melindungi Raja. Jangan main 7...Bg4? karena kena 8.Ne5+!',
            tag: 'brilliant',
            arrows: [{ from: 'e6', to: 'd5', color: 'green' }, { from: 'f8', to: 'd6', color: 'green' }],
          },
          {
            san: 'Bc4',
            title: 'Putih Tetap Coba Menekan',
            explanation: 'Putih mengarahkan Gajah ke diagonal Raja Hitam dan siap rokade cepat.',
            tag: 'attack',
          },
          {
            san: 'Bd6',
            title: 'Perisai Gajah & Raja Aman!',
            explanation: 'Gajah d6 menutup petak penting e5 dan menyiapkan ...Re8 lalu ...Kg8. Hitam unggul 1 Kuda utuh dan serangan Alien berhasil diredam!',
            tag: 'counter',
            arrows: [{ from: 'd6', to: 'e5', color: 'green' }],
          },
        ],
      },
      {
        id: 'alien-trap-bg4',
        name: 'Demo Jebakan Viral: Jika Hitam Salah 7...Bg4?',
        counterStyle: 'Jebakan Garpu Ne5+!',
        moves: [
          { san: 'e4', title: 'Pion e4', explanation: 'Putih kuasai pusat.', tag: 'development' },
          { san: 'c6', title: 'Caro-Kann', explanation: 'Hitam siapkan d5.', tag: 'defense' },
          { san: 'd4', title: 'Pion d4', explanation: 'Putih ambil pusat penuh.', tag: 'development' },
          { san: 'd5', title: 'Pion d5', explanation: 'Hitam serang e4.', tag: 'attack' },
          { san: 'Nc3', title: 'Kuda c3', explanation: 'Jaga e4.', tag: 'development' },
          { san: 'dxe4', title: 'Makan e4', explanation: 'Tukar pion pusat.', tag: 'counter' },
          { san: 'Nxe4', title: 'Kuda e4', explanation: 'Rebut kembali.', tag: 'development' },
          { san: 'Nf6', title: 'Kuda f6', explanation: 'Tantang Kuda e4.', tag: 'development' },
          { san: 'Ng5', title: 'Pancingan Ng5', explanation: 'Putih incar f7.', tag: 'trap' },
          { san: 'h6', title: 'Usir Kuda', explanation: 'Hitam dorong h6.', tag: 'defense' },
          { san: 'Nxf7', title: 'ALIEN GAMBIT!', explanation: 'Korban Kuda menghancurkan rumah Raja!', tag: 'gambit' },
          { san: 'Kxf7', title: 'Raja Makan', explanation: 'Raja Hitam keluar ke f7.', tag: 'counter' },
          { san: 'Nf3', title: 'Kuda f3 Siap Melompat', explanation: 'Putih menyiapkan garpu skak di e5.', tag: 'attack' },
          {
            san: 'Bg4',
            title: 'KESALAHAN FATAL! 7...Bg4? (Mau Pin Kuda)',
            explanation: 'Hitam mengira bisa memaku (Pin) Kuda f3 ke Menteri d1 — padahal ini jatuh tepat ke jebakan Alien Gambit!',
            tag: 'trap',
          },
          {
            san: 'Ne5+',
            title: 'HUKUMAN ALIEN: 8.Ne5+!! GARPU RAJA & GAJAH!',
            explanation:
              'Skak sekaligus menyerang Gajah g4 yang tak terjaga! Raja Hitam wajib lari, lalu Putih tinggal makan gratis Gajah g4 sambil terus menyerang Raja Hitam!',
            tag: 'brilliant',
            arrows: [{ from: 'e5', to: 'f7', color: 'red' }, { from: 'e5', to: 'g4', color: 'red' }],
          },
        ],
      },
    ],
  },

  {
    id: 'magnus-gambit',
    name: 'Magnus Gambit (Magnus QGD)',
    indonesianName: 'Gambit Magnus Carlsen (3...a6!)',
    side: 'b',
    difficulty: 'Menengah',
    style: 'Cerdik & Anti-Teori Juara Dunia',
    eco: 'D31',
    triggerMoves: ['d4', 'd5', 'c4', 'e6', 'Nc3', 'a6'],
    summary:
      'Senjata cerdik yang dipopulerkan Juara Dunia Magnus Carlsen melawan Queen\'s Gambit! Langkah tak terduga 3...a6! memancing Putih keluar dari buku teori dan menyiapkan jebakan ...dxc4 lalu ...b5!.',
    coreIdea:
      'Kenapa Magnus dorong pion pinggir a6 begitu cepat? Pertama, mencegah Gajah/Kuda Putih masuk b5. Kedua, kalau Putih lengah, Hitam langsung makan ...dxc4 lalu jaga pion itu mati-matian pakai ...b5!.',
    bestCounterName: 'Konter GM Putih: 4.cxd5! exd5 5.Bf4 (Tukar di d5 agar ...b5 gagal)',
    counterSummary:
      'Cara GM mematahkan ide Magnus: langsung makan 4.cxd5! exd5 sehingga Hitam TIDAK BISA lagi makan ...dxc4! Lalu keluarkan Gajah 5.Bf4 sebelum e3 — Putih dapat posisi super nyaman dan langkah ...a6 Hitam jadi agak buang waktu.',
    phases: {
      opening: 'Hitam main 3...a6 untuk memancing ...dxc4 + ...b5; Putih patahkan dengan 4.cxd5! exd5 lalu Bf4.',
      middlegame: 'Pertarungan struktur Carlsbad: Putih serang sayap menteri (b4-b5), Hitam bangun serangan di sayap raja.',
      endgame: 'Struktur pion dan kendali lajur c menentukan kemenangan di permainan akhir.',
    },
    lines: [
      {
        id: 'magnus-gm-counter',
        name: 'Konter GM Terbaik: 4.cxd5! exd5 5.Bf4',
        counterStyle: 'Hapus Ide ...dxc4',
        moves: [
          { san: 'd4', title: 'Pion Pusat d4', explanation: 'Putih mengambil pusat.', tag: 'development' },
          { san: 'd5', title: 'Pion Pusat d5', explanation: 'Hitam mengimbangi pusat.', tag: 'defense' },
          { san: 'c4', title: "Queen's Gambit", explanation: 'Putih menawarkan pion c4 untuk membongkar d5.', tag: 'attack' },
          { san: 'e6', title: 'Menjaga d5 dengan Solid', explanation: 'Hitam memperkuat pusat d5.', tag: 'defense' },
          { san: 'Nc3', title: 'Tekan d5 dengan Kuda', explanation: 'Putih menambah tekanan ke pusat.', tag: 'development' },
          {
            san: 'a6',
            title: 'MAGNUS GAMBIT / SISTEM MAGNUS (3...a6!)',
            explanation:
              'Langkah khas Magnus Carlsen! Mencegah b5 sekaligus diam-diam mengancam makan ...dxc4 lalu langsung menjaga pionnya pakai ...b5!',
            tag: 'gambit',
            arrows: [{ from: 'a6', to: 'b5', color: 'gold' }, { from: 'd5', to: 'c4', color: 'gold' }],
          },
          {
            san: 'cxd5',
            title: 'Konter GM #1: 4.cxd5! (Matikan Rencana ...dxc4)',
            explanation:
              'Langkah paling cerdas! Dengan langsung menukar pion di d5, Hitam gagal makan c4 dan langkah ...a6 tadi jadi kehilangan target utamanya.',
            tag: 'counter',
            arrows: [{ from: 'c4', to: 'd5', color: 'green' }],
          },
          {
            san: 'exd5',
            title: 'Hitam Makan Balik & Buka Gajah c8',
            explanation: 'Hitam merebut balik d5 dan kini Gajah petak terangnya bisa keluar bebas.',
            tag: 'defense',
          },
          {
            san: 'Bf4',
            title: 'Konter GM #2: Keluarkan Gajah Sebelum e3!',
            explanation:
              'Rumus penting untuk pemula: keluarkan Gajah c1 dulu ke f4 agar tidak terkurung di dalam tembok pion e3 nanti! Posisi Putih sangat solid dan unggul ruang.',
            tag: 'counter',
            arrows: [{ from: 'f4', to: 'c7', color: 'green' }],
          },
          {
            san: 'Nf6',
            title: 'Hitam Berkembang Normal',
            explanation: 'Hitam mengeluarkan Kuda f6 menuju permainan tengah yang seimbang dan strategis.',
            tag: 'development',
          },
        ],
      },
      {
        id: 'magnus-trap-line',
        name: 'Ide Asli Magnus: Jika Putih Lengah (4.Nf3 dxc4!)',
        counterStyle: 'Makan & Jaga Pion',
        moves: [
          { san: 'd4', title: 'Pion d4', explanation: 'Putih buka pusat.', tag: 'development' },
          { san: 'd5', title: 'Pion d5', explanation: 'Hitam balas.', tag: 'defense' },
          { san: 'c4', title: "Queen's Gambit", explanation: 'Putih tawarkan pion c4.', tag: 'attack' },
          { san: 'e6', title: 'Pion e6', explanation: 'Jaga d5.', tag: 'defense' },
          { san: 'Nc3', title: 'Kuda c3', explanation: 'Tekan d5.', tag: 'development' },
          { san: 'a6', title: 'Magnus System (3...a6!)', explanation: 'Menyiapkan serangan sayap menteri ...dxc4 lalu ...b5.', tag: 'gambit' },
          { san: 'Nf3', title: 'Putih Lengah Tidak Makan d5', explanation: 'Putih main santai Nf3, memberi kesempatan emas bagi Hitam!', tag: 'development' },
          {
            san: 'dxc4',
            title: 'Hitam Langsung Sambar Pion c4!',
            explanation: 'Sekarang Hitam makan c4 karena sudah siap menjaganya pakai ...b5 pada langkah berikut!',
            tag: 'attack',
            arrows: [{ from: 'b7', to: 'b5', color: 'gold' }],
          },
          { san: 'a4', title: 'Putih Buru-buru Cegah ...b5', explanation: 'Putih terpaksa dorong a4 agar Hitam tidak bisa menjaga c4 dengan b5.', tag: 'defense' },
          {
            san: 'Nc6',
            title: 'Hitam Aktif Menekan d4!',
            explanation: 'Karena Putih buang tempo main a4, petak b4 jadi lemah dan Hitam aktif menyerang d4 dengan ...Nc6 dan ...Bb4!',
            tag: 'counter',
          },
        ],
      },
    ],
  },

  {
    id: 'halloween-gambit',
    name: 'Halloween Gambit',
    indonesianName: 'Gambit Halloween (Korban Kuda)',
    side: 'w',
    difficulty: 'Pemula',
    style: 'Seram & Menggilas Pusat',
    eco: 'C47',
    triggerMoves: ['e4', 'e5', 'Nf3', 'Nc6', 'Nc3', 'Nf6', 'Nxe5'],
    summary:
      'Gambit paling mengejutkan di pembukaan 4 Kuda! Putih langsung mengorbankan SATU KUDA penuh di langkah ke-4 (4.Nxe5!) lalu menggilas kedua Kuda Hitam pakai duet pion pusat d4 + e5.',
    coreIdea:
      'Meskipun terlihat gila karena kasih Kuda gratis, dua pion tengah Putih (d4 dan e5) maju terus seperti buldoser membuat Kuda Hitam lari kocar-kacir pulang ke kandang!',
    bestCounterName: 'Konter GM Terbaik: 4...Nxe5 5.d4 Nc6 6.d5 Bb4! (Balas Serang & Paku Kuda!)',
    counterSummary:
      'Rahasia GM menghancurkan Halloween Gambit: jangan takut mundur pasif! Setelah 5.d4, mainkan 5...Nc6 lalu saat 6.d5 balas 6...Bb4! memaku Kuda c3 dan langsung rebut balik pusat dengan ...Nxe4!',
    phases: {
      opening: 'Putih korbankan Kuda demi buldoser pion d4-e5; Hitam balas aktif 5...Nc6 6.d5 Bb4! atau 5...Ng6 6.e5 Ng8 lalu ...d5!.',
      middlegame: 'Hitam mengembalikan sedikit ruang untuk segera rokade dan menukar perwira.',
      endgame: 'Jika Hitam berhasil menenangkan posisi, keunggulan 1 Kuda penuh menjamin kemenangan mudah.',
    },
    lines: [
      {
        id: 'halloween-gm-counter',
        name: 'Konter GM Modern: 5...Nc6 6.d5 Bb4! (Paku Balik!)',
        counterStyle: 'Balas Taktis GM',
        moves: [
          { san: 'e4', title: 'Pion e4', explanation: 'Putih mulai di pusat.', tag: 'development' },
          { san: 'e5', title: 'Pion e5', explanation: 'Hitam balas di pusat.', tag: 'defense' },
          { san: 'Nf3', title: 'Kuda f3', explanation: 'Menyerang e5.', tag: 'development' },
          { san: 'Nc6', title: 'Kuda c6', explanation: 'Menjaga e5.', tag: 'defense' },
          { san: 'Nc3', title: 'Three Knights', explanation: 'Putih keluarkan Kuda kedua.', tag: 'development' },
          { san: 'Nf6', title: 'Four Knights Game', explanation: 'Keempat Kuda sudah keluar — biasanya permainan tenang, TAPI lihat langkah berikutnya!', tag: 'development' },
          {
            san: 'Nxe5',
            title: 'HALLOWEEN GAMBIT!! (4.Nxe5!)',
            explanation:
              'Kejutan seram! Putih sengaja mengorbankan Kuda e5 demi merebut pusat papan dan mengusir kedua Kuda Hitam mundur berantakan!',
            tag: 'gambit',
            arrows: [{ from: 'd2', to: 'd4', color: 'gold' }, { from: 'e4', to: 'e5', color: 'gold' }],
          },
          {
            san: 'Nxe5',
            title: 'Hitam Terima Kuda Gratis',
            explanation: 'Hitam makan Kuda dengan gembira, sekarang harus tahu cara menghadapi buldoser pion Putih!',
            tag: 'counter',
          },
          {
            san: 'd4',
            title: 'Buldoser Pion Pusat Putih!',
            explanation: 'Pion d4 langsung mengusir Kuda e5 dan menyiapkan dorongan e5 mengusir Kuda f6 juga!',
            tag: 'attack',
            arrows: [{ from: 'd4', to: 'e5', color: 'red' }],
          },
          {
            san: 'Nc6',
            title: 'Konter GM #1: 5...Nc6! (Jangan Pasif ke g6)',
            explanation:
              'Langkah terkuat GM! Kuda kembali ke c6 menantang Putih mendorong d5, karena Hitam sudah menyiapkan balasan taktis mematikan.',
            tag: 'counter',
          },
          {
            san: 'd5',
            title: 'Putih Terus Maju Menyerang Kuda c6',
            explanation: 'Putih mendorong pion mengusir Kuda c6.',
            tag: 'attack',
          },
          {
            san: 'Bb4',
            title: 'Konter GM #2: 6...Bb4!! (PAKU Kuda c3 & Serang e4!)',
            explanation:
              'Inilah jurus PIN (Paku) Grandmaster! Hitam tidak lari ketakutan, malah memaku Kuda c3 ke Raja Putih! Setelah 7.dxc6 Nxe4, Hitam langsung menyerang balik dan menang besar!',
            tag: 'brilliant',
            arrows: [{ from: 'b4', to: 'e1', color: 'green' }, { from: 'f6', to: 'e4', color: 'green' }],
          },
          { san: 'dxc6', title: 'Putih Makan Kuda c6', explanation: 'Putih mengambil balik Kuda yang dikorbankan.', tag: 'attack' },
          {
            san: 'Nxe4',
            title: 'Hitam Hantam Balik Pusat & Menekan c3!',
            explanation: 'Lihat Kuda e4 + Gajah b4 sama-sama menekan Kuda c3 yang terpaku! Halloween Gambit resmi dihancurkan!',
            tag: 'counter',
            arrows: [{ from: 'e4', to: 'c3', color: 'green' }, { from: 'b4', to: 'c3', color: 'green' }],
          },
        ],
      },
    ],
  },

  {
    id: 'italian-gambit',
    name: 'Italian Gambit',
    indonesianName: 'Gambit Italia (4.d4!)',
    side: 'w',
    difficulty: 'Pemula',
    style: 'Serangan Pusat Cepat',
    eco: 'C50',
    triggerMoves: ['e4', 'e5', 'Nf3', 'Nc6', 'Bc4', 'Bc5', 'd4'],
    summary:
      'Cara paling cepat dan mudah untuk pemula menyerang di Pembukaan Italia! Alih-alih main pelan c3/d3, Putih langsung menabrak tengah papan dengan 4.d4!.',
    coreIdea:
      'Membuka seluruh garis serangan (lajur e dan diagonal Gajah) sejak langkah ke-4 sebelum Hitam sempat rokade! Sangat tajam kalau Hitam makan pakai pion 4...exd4.',
    bestCounterName: 'Konter GM Paling Aman: 4...Bxd4! (Makan Pakai Gajah, Bukan Pion)',
    counterSummary:
      'Tips gampang buat Hitam: makan pakai GAJAH (4...Bxd4!) bukan pion! Setelah 5.Nxd4 Nxd4, pusat langsung tenang, Putih tidak dapat serangan kilat, dan Hitam tinggal main ...d6 dan ...Nf6 dengan nyaman.',
    phases: {
      opening: 'Putih buka pusat di langkah ke-4 dengan d4!; Hitam netralisir bersih lewat 4...Bxd4!.',
      middlegame: 'Permainan terbuka penuh taktik di pusat; cepat rokade dan arahkan Benteng ke lajur e/d.',
      endgame: 'Kedua pihak seimbang sehingga aktivitas Raja dan struktur pion menentukan pemenang.',
    },
    lines: [
      {
        id: 'italian-gambit-bxd4',
        name: 'Konter GM Paling Aman: 4...Bxd4! (Matikan Serangan)',
        counterStyle: 'Simpel & Anti-Jebakan',
        moves: [
          { san: 'e4', title: 'Pion Pusat e4', explanation: 'Putih kuasai pusat.', tag: 'development' },
          { san: 'e5', title: 'Pion e5', explanation: 'Hitam balas di pusat.', tag: 'defense' },
          { san: 'Nf3', title: 'Kuda Menyerang e5', explanation: 'Kuda keluar mengancam e5.', tag: 'development' },
          { san: 'Nc6', title: 'Kuda Menjaga e5', explanation: 'Hitam jaga e5 sambil berkembang.', tag: 'defense' },
          { san: 'Bc4', title: 'Italian Game', explanation: 'Gajah membidik titik lemah f7.', tag: 'attack', arrows: [{ from: 'c4', to: 'f7', color: 'gold' }] },
          { san: 'Bc5', title: 'Giuoco Piano', explanation: 'Hitam ikut keluarkan Gajah mengincar f2.', tag: 'development' },
          {
            san: 'd4',
            title: 'ITALIAN GAMBIT! (4.d4!)',
            explanation:
              'Putih langsung meledakkan tengah papan! Menyerang Gajah c5 dan pion e5 sekaligus agar permainan cepat terbuka untuk menyerang Raja Hitam.',
            tag: 'gambit',
            arrows: [{ from: 'd4', to: 'c5', color: 'gold' }, { from: 'd4', to: 'e5', color: 'gold' }],
          },
          {
            san: 'Bxd4',
            title: 'Konter GM Terbaik: 4...Bxd4! (Makan dengan Gajah)',
            explanation:
              'Rahasia mudah mengkonter Italian Gambit: makan dengan GAJAH! Kalau makan pakai pion (4...exd4), Putih bisa balas 5.c3 atau 5.O-O dengan serangan liar.',
            tag: 'counter',
            arrows: [{ from: 'c5', to: 'd4', color: 'green' }],
          },
          {
            san: 'Nxd4',
            title: 'Putih Tukar Kuda dengan Gajah d4',
            explanation: 'Putih menyingkirkan Gajah kuat Hitam di tengah papan.',
            tag: 'attack',
          },
          {
            san: 'Nxd4',
            title: 'Kuda Hitam Berdiri Gagah di Pusat',
            explanation: 'Hitam merebut balik di d4. Sekarang tidak ada ancaman cepat dari Putih!',
            tag: 'counter',
          },
          {
            san: 'O-O',
            title: 'Putih Rokade Cepat & Siapkan f4',
            explanation: 'Putih mengamankan Raja dan bersiap membuka lajur f lewat dorongan f4.',
            tag: 'development',
          },
          {
            san: 'd6',
            title: 'Tembok Solid Hitam — Permainan Seimbang!',
            explanation: 'Hitam mengamankan e5 dan membuka Gajah c8. Hitam siap main ...Nf6 dan ...O-O dengan aman!',
            tag: 'counter',
          },
        ],
      },
      {
        id: 'italian-gambit-exd4',
        name: 'Variasi Tajam: Jika Hitam Makan Pion (4...exd4 5.c3!)',
        counterStyle: 'Serangan Penuh Aksi',
        moves: [
          { san: 'e4', title: 'Pion e4', explanation: 'Kuasai pusat.', tag: 'development' },
          { san: 'e5', title: 'Pion e5', explanation: 'Balas pusat.', tag: 'defense' },
          { san: 'Nf3', title: 'Kuda f3', explanation: 'Serang e5.', tag: 'development' },
          { san: 'Nc6', title: 'Kuda c6', explanation: 'Jaga e5.', tag: 'defense' },
          { san: 'Bc4', title: 'Gajah c4', explanation: 'Bidik f7.', tag: 'attack' },
          { san: 'Bc5', title: 'Gajah c5', explanation: 'Bidik f2.', tag: 'development' },
          { san: 'd4', title: 'Italian Gambit!', explanation: 'Meledakkan pusat di langkah ke-4.', tag: 'gambit' },
          { san: 'exd4', title: 'Hitam Makan Pakai Pion', explanation: 'Ini yang Putih harapkan agar bisa melancarkan serangan pusat!', tag: 'counter' },
          {
            san: 'c3',
            title: 'Lanjutkan Serangan: 5.c3!',
            explanation: 'Putih menantang d4 lagi — kalau dimakan dxc3, Putih unggul jauh dalam kecepatan keluarnya perwira!',
            tag: 'attack',
            arrows: [{ from: 'c3', to: 'd4', color: 'gold' }],
          },
          {
            san: 'Nf6',
            title: 'Konter Cerdas Hitam: Tolak c3 & Serang e4!',
            explanation: 'Hitam tidak serakah makan c3, malah balik menyerang pion e4 Putih!',
            tag: 'counter',
            arrows: [{ from: 'f6', to: 'e4', color: 'green' }],
          },
          { san: 'cxd4', title: 'Putih Dapat Pusat Kembar d4+e4!', explanation: 'Putih punya dua pion pusat kuat sambil mengusir Gajah c5.', tag: 'attack' },
          { san: 'Bb4+', title: 'Skak Gajah Membeli Tempo', explanation: 'Hitam memberi skak lalu segera pukul pusat Putih dengan ...d5!.', tag: 'counter' },
        ],
      },
    ],
  },

  {
    id: 'london-system-gambit',
    name: 'London System Gambit',
    indonesianName: 'Gambit Sistem London (3.e4!? & Anti-London)',
    side: 'w',
    difficulty: 'Pemula',
    style: 'Kejutan dari Sistem London',
    eco: 'D00',
    triggerMoves: ['d4', 'd5', 'Bf4', 'c5', 'e4'],
    summary:
      'Semua orang mengira pemain London System pasti main lambat dan membosankan — tiba-tiba Putih melempar 3.e4!? (London Gambit) untuk mengorbankan pion demi serangan kilat!',
    coreIdea:
      'Saat Hitam mencoba merusak piramida London dengan 2...c5, Putih mengejutkannya lewat 3.e4!?. Kalau dimakan 3...dxe4, Putih dorong 4.d5 mengunci ruang dan menyerang cepat dengan Nc3, Bb5+, Qe2.',
    bestCounterName: 'Konter GM: 3...dxe4 4.d5 Nf6 5.Nc3 a6! (Cegah Bb5+ & Menang Pion)',
    counterSummary:
      'Cara GM meredam London Gambit: makan pion e4 (3...dxe4), keluarkan Kuda 4...Nf6 menekan d5, lalu mainkan langkah tenang 5...a6! agar Putih tidak bisa skak Bb5+ atau melompat ke b5. Hitam unggul 1 pion bersih!',
    phases: {
      opening: 'Putih keluar dari gaya pasif London dengan 3.e4!? mengejar ruang; Hitam tahan pakai ...Nf6 & ...a6!.',
      middlegame: 'Putih mengincar pion e4 kembali dengan Qe2/Nc3; Hitam perkuat pusat lewat ...e6 atau ...g6-Bg7.',
      endgame: 'Jika Hitam berhasil mempertahankan pion ekstra, Hitam unggul di akhir permainan.',
    },
    lines: [
      {
        id: 'london-gambit-counter',
        name: 'Jalur Utama: London Gambit (3.e4!?) & Konter GM',
        counterStyle: 'Terima & Kunci Sayap',
        moves: [
          { san: 'd4', title: 'Pion Menteri d4', explanation: 'Putih mulai dengan pembukaan strategis d4.', tag: 'development' },
          { san: 'd5', title: 'Hitam Imbangi Pusat', explanation: 'Hitam menempati d5 secara kokoh.', tag: 'defense' },
          {
            san: 'Bf4',
            title: 'London System Dimulai!',
            explanation: 'Gajah langsung keluar sebelum pion e3 — ciri khas Sistem London yang sangat populer bagi pemula.',
            tag: 'development',
            arrows: [{ from: 'f4', to: 'c7', color: 'blue' }],
          },
          {
            san: 'c5',
            title: 'Hitam Menantang Pusat London',
            explanation: 'Cara terbaik Hitam mengganggu Sistem London adalah langsung menyerang d4 dengan ...c5!',
            tag: 'attack',
            arrows: [{ from: 'c5', to: 'd4', color: 'gold' }],
          },
          {
            san: 'e4',
            title: 'LONDON SYSTEM GAMBIT!! (3.e4!?)',
            explanation:
              'Kejutan besar! Alih-alih main tenang 3.e3, Putih malah mengorbankan pion e4 untuk langsung membuka papan dan mengambil ruang raksasa!',
            tag: 'gambit',
            arrows: [{ from: 'e4', to: 'd5', color: 'gold' }],
          },
          {
            san: 'dxe4',
            title: 'Hitam Menerima Pion Gambit e4',
            explanation: 'Hitam makan pion gratis dan mengajak Putih membuktikan kompensasinya.',
            tag: 'counter',
          },
          {
            san: 'd5',
            title: 'Putih Mengunci Ruang dengan d5!',
            explanation: 'Pion d5 sangat mengganggu karena menutup petak c6 untuk Kuda Hitam dan membelah papan.',
            tag: 'attack',
            arrows: [{ from: 'd5', to: 'c6', color: 'red' }],
          },
          {
            san: 'Nf6',
            title: 'Konter GM #1: Langsung Tekan Pion d5!',
            explanation: 'Hitam segera keluarkan Kuda menyerang pion d5 sekaligus mencegah Putih nyaman.',
            tag: 'counter',
            arrows: [{ from: 'f6', to: 'd5', color: 'green' }],
          },
          {
            san: 'Nc3',
            title: 'Putih Jaga d5 & Incar Pion e4',
            explanation: 'Putih mengembangkan Kuda sambil mengancam makan kembali e4 dan melompat ke b5.',
            tag: 'attack',
          },
          {
            san: 'a6',
            title: 'Konter GM #2: 5...a6! (Tutup Petak b5!)',
            explanation:
              'Langkah cerdas pemula wajib tahu: 5...a6 langsung mematikan ancaman Bb5+ dan Nb5! Setelah ini Hitam main ...g6, ...Bg7, ...O-O dengan keunggulan 1 pion aman.',
            tag: 'brilliant',
            arrows: [{ from: 'a6', to: 'b5', color: 'green' }],
          },
        ],
      },
    ],
  },

  {
    id: 'fried-liver-attack',
    name: 'Fried Liver Attack',
    indonesianName: 'Serangan Hati Goreng (Korban Kuda f7)',
    side: 'w',
    difficulty: 'Pemula',
    style: 'Serangan Wajib Tahu Pemula',
    eco: 'C57',
    triggerMoves: ['e4', 'e5', 'Nf3', 'Nc6', 'Bc4', 'Nf6', 'Ng5', 'd5', 'exd5', 'Nxd5', 'Nxf7'],
    summary:
      'Jebakan legendaris paling terkenal untuk pemula! Putih mengorbankan Kuda di f7 (6.Nxf7!) agar Raja Hitam tertarik ke tengah lalu langsung kena GARPU dan PAKU (Pin) mematikan oleh 7.Qf3+!',
    coreIdea:
      'Mirip Alien Gambit tapi di Italian Game! Setelah 6.Nxf7 Kxf7 7.Qf3+, Putih menyerang Raja dan Kuda d5 sekaligus (Garpu!), lalu menambah tekanan dengan Nc3.',
    bestCounterName: 'Konter Wajib GM: Hindari 5...Nxd5?! — Mainkan 5...Na5! (Polerio Defense)',
    counterSummary:
      'Jangan pernah makan balik 5...Nxd5? kalau tidak mau kena Fried Liver! Rumus GM: mainkan 5...Na5! mengusir Gajah c4. Kalau sudah telanjur kena 6.Nxf7, Raja wajib naik ke 7...Ke6! (jangan mundur ke g8!).',
    phases: {
      opening: 'Putih serbu f7 dengan Ng5 + Bc4; Hitam WAJIB tahu konter 5...Na5! (atau 7...Ke6! jika sudah masuk).',
      middlegame: 'Raja Hitam di tengah papan harus dilindungi ketat sementara Putih meluncurkan semua perwiranya.',
      endgame: 'Jika Hitam bertahan dengan 7...Ke6! dan berhasil menukar Menteri, Hitam bisa selamat.',
    },
    lines: [
      {
        id: 'fried-liver-main',
        name: 'Demo Fried Liver & Cara Bertahan 7...Ke6!',
        counterStyle: 'Jebakan + Pertahanan Darurat',
        moves: [
          { san: 'e4', title: 'Pion e4', explanation: 'Putih buka di pusat.', tag: 'development' },
          { san: 'e5', title: 'Pion e5', explanation: 'Hitam balas di pusat.', tag: 'defense' },
          { san: 'Nf3', title: 'Kuda f3', explanation: 'Menyerang e5.', tag: 'development' },
          { san: 'Nc6', title: 'Kuda c6', explanation: 'Menjaga e5.', tag: 'defense' },
          { san: 'Bc4', title: 'Italian Game', explanation: 'Gajah membidik titik lemah f7.', tag: 'attack' },
          { san: 'Nf6', title: 'Two Knights Defense', explanation: 'Hitam balik menyerang e4.', tag: 'development' },
          {
            san: 'Ng5',
            title: 'Serangan Ganda ke f7!',
            explanation: 'Kuda dan Gajah Putih sekarang sama-sama membidik f7! Hitam harus hati-hati.',
            tag: 'attack',
            arrows: [{ from: 'g5', to: 'f7', color: 'red' }, { from: 'c4', to: 'f7', color: 'red' }],
          },
          {
            san: 'd5',
            title: 'Langkah Wajib Hitam: Tutup Diagonal Gajah!',
            explanation: 'Satu-satunya cara sehat memblokir tembakan Gajah c4 ke f7.',
            tag: 'defense',
          },
          { san: 'exd5', title: 'Putih Makan Pion d5', explanation: 'Sekarang di sinilah persimpangan paling penting! Konter terbaik Hitam di sini sebenarnya 5...Na5!.', tag: 'attack' },
          {
            san: 'Nxd5',
            title: 'Jebakan Terbuka! (Seharusnya 5...Na5!)',
            explanation: 'Pemula sering refleks makan balik pakai Kuda — padahal ini langsung memicu Fried Liver Attack!',
            tag: 'trap',
          },
          {
            san: 'Nxf7',
            title: 'FRIED LIVER ATTACK!! (6.Nxf7!)',
            explanation:
              'Kuda Putih langsung meledakkan f7, mengorbankan dirinya demi menyeret Raja Hitam keluar rumah!',
            tag: 'gambit',
            arrows: [{ from: 'f7', to: 'd8', color: 'red' }, { from: 'f7', to: 'h8', color: 'red' }],
          },
          { san: 'Kxf7', title: 'Raja Terpaksa Makan', explanation: 'Raja harus makan agar Menteri dan Benteng tidak hilang.', tag: 'counter' },
          {
            san: 'Qf3+',
            title: 'GARPU + PAKU (Pin) Mematikan: 7.Qf3+!',
            explanation:
              'Menteri memberi skak sekaligus menyerang Kuda d5 (yang juga dipaku oleh Gajah c4)! Ini kombinasi Pin + Fork yang luar biasa.',
            tag: 'brilliant',
            arrows: [{ from: 'f3', to: 'f7', color: 'red' }, { from: 'f3', to: 'd5', color: 'red' }, { from: 'c4', to: 'f7', color: 'gold' }],
          },
          {
            san: 'Ke6',
            title: 'Satu-satunya Pertahanan GM: 7...Ke6!',
            explanation:
              'Terlihat ngeri, tapi Raja WAJIB maju menjaga Kuda d5! Kalau Raja mundur ke g8/e8, Putih langsung makan Bxd5+ dan Hitam hancur seketika.',
            tag: 'counter',
            arrows: [{ from: 'e6', to: 'd5', color: 'green' }],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // 6 GAMBIT & JEBAKAN (TRAP) LEGENDARIS TAMBAHAN!
  // =========================================================================
  {
    id: 'blackburne-shilling-gambit',
    name: 'Blackburne Shilling Gambit',
    indonesianName: 'Jebakan Skakmat 7 Langkah (Kuda d4!)',
    aliases: ['blackburne', 'shilling', 'trap 7 langkah', 'smothered mate', 'italian trap'],
    side: 'b',
    difficulty: 'Pemula',
    style: 'Trap Skakmat Kuda (7 Langkah!)',
    eco: 'C50',
    triggerMoves: ['e4', 'e5', 'Nf3', 'Nc6', 'Bc4', 'Nd4'],
    summary:
      'Jebakan legendaris paling terkenal melawan Italian Game! Hitam pura-pura lupa menjaga pion e5 dengan 3...Nd4!?. Jika Putih serakah makan 4.Nxe5??, Hitam langsung skakmat indah di langkah ke-7!',
    coreIdea:
      'Memancing Putih makan pion gratis e5 lalu membalas 4...Qg5! menyerang Kuda e5 dan pion g2 sekaligus — berakhir dengan Skakmat Tercekik (Smothered Mate) 7...Nf3#!',
    bestCounterName: 'Konter GM Paling Mudah: 4.Nxd4! exd4 5.O-O (JANGAN 4.Nxe5??)',
    counterSummary:
      'Kalau lawan tiba-tiba lompat 3...Nd4!? membiarkan e5 kosong, JANGAN makan pion e5! Langsung tukar saja Kuda 4.Nxd4! exd4 lalu rokade. Putih unggul posisi bersih tanpa kena jebakan sedikit pun!',
    phases: {
      opening: 'Hitam lempar umpan 3...Nd4!?; Putih patahkan dalam 1 langkah dengan 4.Nxd4!.',
      middlegame: 'Jika Putih menghindari jebakan, Putih unggul perkembangan dan struktur pion lebih rapi.',
      endgame: 'Pion d4 ganda Hitam di jalur 4.Nxd4 exd4 mudah diserang di endgame.',
    },
    lines: [
      {
        id: 'blackburne-trap-mate',
        name: 'Demo Jebakan Skakmat 7 Langkah! (Jika Putih 4.Nxe5?)',
        counterStyle: 'Trap Skakmat Tercekik!',
        moves: [
          { san: 'e4', title: 'Pion e4', explanation: 'Putih buka di pusat.', tag: 'development' },
          { san: 'e5', title: 'Pion e5', explanation: 'Hitam balas di pusat.', tag: 'defense' },
          { san: 'Nf3', title: 'Kuda Menyerang e5', explanation: 'Putih ancam pion e5.', tag: 'development' },
          { san: 'Nc6', title: 'Kuda Menjaga e5', explanation: 'Hitam lindungi e5.', tag: 'defense' },
          { san: 'Bc4', title: 'Italian Game', explanation: 'Gajah membidik f7.', tag: 'attack' },
          {
            san: 'Nd4',
            title: 'BLACKBURNE SHILLING GAMBIT! (3...Nd4!?)',
            explanation:
              'Hitam pura-pura meninggalkan pion e5 tak terjaga! Ini adalah perangkap maut bagi pemain Putih yang serakah.',
            tag: 'gambit',
            arrows: [{ from: 'd4', to: 'f3', color: 'gold' }],
          },
          {
            san: 'Nxe5',
            title: 'TERJEBAK!! Putih Serakah Makan e5',
            explanation: 'Putih mengira dapat pion gratis dan mengancam garpu Nxf7 — padahal langsung jatuh ke jurang!',
            tag: 'trap',
          },
          {
            san: 'Qg5',
            title: 'Balasan Mematikan: 4...Qg5!! (Serang e5 & g2!)',
            explanation: 'Menteri Hitam keluar menyerang Kuda e5 sekaligus pion g2 (yang menjaga Benteng h1)!',
            tag: 'brilliant',
            arrows: [{ from: 'g5', to: 'e5', color: 'red' }, { from: 'g5', to: 'g2', color: 'red' }],
          },
          {
            san: 'Nxf7',
            title: 'Putih Masih Serakah Menggarpu Menteri & Benteng',
            explanation: 'Putih kira menang Benteng h8, lupa bahwa Rajanya sendiri sedang terancam skakmat!',
            tag: 'trap',
          },
          {
            san: 'Qxg2',
            title: 'Menteri Hitam Menjebol g2 & Ancam Benteng h1!',
            explanation: 'Putih terpaksa menyelamatkan Benteng ke Rf1.',
            tag: 'attack',
            arrows: [{ from: 'g2', to: 'h1', color: 'red' }],
          },
          { san: 'Rf1', title: 'Putih Selamatkan Benteng ke f1', explanation: 'Benteng selamat, tapi Raja Putih sekarang terkepung!', tag: 'defense' },
          {
            san: 'Qxe4+',
            title: 'SKAK!! Memaksa Gajah Menutup ke e2',
            explanation: 'Jika Putih tutup pakai Qe2, Hitam makan Nxc2+ garpu Raja & Menteri! Jadi Putih terpaksa main Be2.',
            tag: 'attack',
            arrows: [{ from: 'e4', to: 'e1', color: 'red' }],
          },
          { san: 'Be2', title: 'Gajah Menutup Skak (TERPAKU!)', explanation: 'Perhatikan: Gajah e2 sekarang TERPAKU (Pinned) ke Raja e1 oleh Menteri e4!', tag: 'defense' },
          {
            san: 'Nf3#',
            title: 'SKAKMAT TERCEKIK!! (7...Nf3#)',
            explanation:
              'INDAH SEKALI! Kuda lompat ke f3 memberi skakmat! Kenapa Gajah e2 tidak bisa makan Kuda f3? Karena Gajah e2 sedang DI-PIN oleh Menteri e4 ke Raja Putih!',
            tag: 'brilliant',
            arrows: [{ from: 'f3', to: 'e1', color: 'red' }, { from: 'e4', to: 'e1', color: 'gold' }],
          },
        ],
      },
      {
        id: 'blackburne-gm-counter',
        name: 'Konter GM Anti-Jebakan: 4.Nxd4! exd4',
        counterStyle: 'Hancurkan Trap dalam 1 Langkah',
        moves: [
          { san: 'e4', title: 'Pion e4', explanation: 'Putih buka pusat.', tag: 'development' },
          { san: 'e5', title: 'Pion e5', explanation: 'Hitam balas.', tag: 'defense' },
          { san: 'Nf3', title: 'Kuda f3', explanation: 'Serang e5.', tag: 'development' },
          { san: 'Nc6', title: 'Kuda c6', explanation: 'Jaga e5.', tag: 'defense' },
          { san: 'Bc4', title: 'Gajah c4', explanation: 'Italian Game.', tag: 'attack' },
          { san: 'Nd4', title: 'Blackburne Shilling Trap!', explanation: 'Hitam memasang umpan pion e5.', tag: 'gambit' },
          {
            san: 'Nxd4',
            title: 'Konter GM Sempurna: 4.Nxd4!! (Tolak Umpan e5)',
            explanation: 'Jangan pernah serakah makan e5! Langsung tukar Kuda berbahaya d4 ini — jebakan Hitam langsung mati seketika!',
            tag: 'brilliant',
            arrows: [{ from: 'f3', to: 'd4', color: 'green' }],
          },
          { san: 'exd4', title: 'Hitam Terpaksa Makan Balik', explanation: 'Struktur pion Hitam jadi lemah di tengah.', tag: 'defense' },
          { san: 'O-O', title: 'Putih Rokade Aman & Unggul Jauh!', explanation: 'Raja Putih aman, perkembangan unggul, dan pion d4 Hitam siap digempur dengan c3!', tag: 'counter' },
        ],
      },
    ],
  },

  {
    id: 'tennison-icbm-gambit',
    name: 'Tennison Gambit (ICBM Trap)',
    indonesianName: 'Gambit Rudal ICBM (Jebakan Menang Menteri)',
    aliases: ['icbm', 'rudal', 'tennison', 'missile', 'jebakan menteri'],
    side: 'w',
    difficulty: 'Pemula',
    style: 'Trap Rudal Menang Menteri!',
    eco: 'A06',
    triggerMoves: ['Nf3', 'd5', 'e4', 'dxe4', 'Ng5'],
    summary:
      'Jebakan viral legendaris bergelar "Intercontinental Ballistic Missile (ICBM) Gambit"! Putih mengorbankan Kuda di f7 lalu Gajah di g6+ untuk menembak jatuh Menteri Hitam d8 dari ujung papan!',
    coreIdea:
      'Setelah 1.Nf3 d5 2.e4 dxe4 3.Ng5 Nf6 4.d3 exd3 5.Bxd3, jika Hitam refleks mengusir Kuda dengan 5...h6??, Putih meledakkan 6.Nxf7! Kxf7 7.Bg6+! Kxg6 8.Qxd8 — Menteri Hitam langsung hancur!',
    bestCounterName: 'Konter GM Anti-ICBM: JANGAN 5...h6?? — Mainkan 5...Nc6! atau 5...e6!',
    counterSummary:
      'Sangat gampang menangkis ICBM Trap: cukup JANGAN dorong 5...h6??! Mainkan saja 5...Nc6! atau 5...e6! untuk menutup diagonal d3-g6. Hitam aman dan unggul 1 pion bersih!',
    phases: {
      opening: 'Putih pasang jebakan mematikan di diagonal b1-h7 dan lajur d; Hitam aman cukup dengan ...e6 atau ...Nc6.',
      middlegame: 'Jika Hitam selamat dari jebakan, Hitam unggul 1 pion; jika kena jebakan, Putih langsung unggul Menteri!',
      endgame: 'Keunggulan Menteri di jalur trap membuat Putih menang mudah.',
    },
    lines: [
      {
        id: 'icbm-trap-demo',
        name: 'Demo Jebakan ICBM: Menang Menteri Langkah ke-8!',
        counterStyle: 'Trap Viral ICBM!',
        moves: [
          { san: 'Nf3', title: 'Reti Opening: 1.Nf3', explanation: 'Putih buka fleksibel dengan Kuda f3.', tag: 'development' },
          { san: 'd5', title: 'Hitam Ambil Pusat d5', explanation: 'Langkah normal Hitam.', tag: 'defense' },
          {
            san: 'e4',
            title: 'Tennison Gambit! (2.e4!)',
            explanation: 'Putih langsung mengorbankan pion e4 untuk memancing pion d5 keluar jalur.',
            tag: 'gambit',
            arrows: [{ from: 'e4', to: 'd5', color: 'gold' }],
          },
          { san: 'dxe4', title: 'Hitam Makan Pion e4', explanation: 'Hitam menerima pion gambit.', tag: 'counter' },
          {
            san: 'Ng5',
            title: 'Kuda Lompat ke g5 (Siapkan Rudal ICBM!)',
            explanation: 'Putih mengincar pion e4 kembali sekaligus membidik petak lemah f7!',
            tag: 'attack',
            arrows: [{ from: 'g5', to: 'e4', color: 'gold' }, { from: 'g5', to: 'f7', color: 'red' }],
          },
          { san: 'Nf6', title: 'Hitam Menjaga Pion e4', explanation: 'Langkah paling wajar bagi Hitam.', tag: 'defense' },
          {
            san: 'd3',
            title: 'Putih Tawarkan Pion Kedua untuk Buka Lajur d!',
            explanation: 'Inilah bagian terpenting jebakan ICBM: membuka jalur Menteri d1 menghadap lurus Menteri d8!',
            tag: 'gambit',
            arrows: [{ from: 'd1', to: 'd8', color: 'red' }],
          },
          { san: 'exd3', title: 'Hitam Makan Pion d3', explanation: 'Lajur d sekarang mulai terbuka!', tag: 'counter' },
          {
            san: 'Bxd3',
            title: 'Gajah Siap di Diagonal b1-h7!',
            explanation: 'Rudal ICBM sudah terkunci! Kalau Hitam lengah main ...h6??, permainan langsung selesai!',
            tag: 'trap',
            arrows: [{ from: 'd3', to: 'g6', color: 'red' }],
          },
          {
            san: 'h6',
            title: 'BLUNDER FATAL: 5...h6?? (Jatuh ke Jebakan ICBM!)',
            explanation: 'Hitam mau mengusir Kuda g5, tapi tidak sadar membuka petak g6!',
            tag: 'trap',
          },
          {
            san: 'Nxf7',
            title: 'LUNCURKAN RUDAL #1: 6.Nxf7!!',
            explanation: 'Kuda menghancurkan f7, menggarpu Menteri dan Benteng sehingga Raja Hitam WAJIB makan!',
            tag: 'brilliant',
            arrows: [{ from: 'f7', to: 'd8', color: 'red' }, { from: 'f7', to: 'h8', color: 'red' }],
          },
          { san: 'Kxf7', title: 'Raja Hitam Terpaksa Makan Kuda', explanation: 'Raja sekarang jadi satu-satunya penjaga Menteri d8.', tag: 'defense' },
          {
            san: 'Bg6+',
            title: 'LUNCURKAN RUDAL #2: 7.Bg6+!! (Serangan Terbuka!)',
            explanation:
              'DISCOVERED ATTACK!! Gajah memberi skak sekaligus mengosongkan lajur d agar Menteri d1 langsung menembak Menteri d8! Raja Hitam wajib pindah dan meninggalkan Menterinya!',
            tag: 'brilliant',
            arrows: [{ from: 'g6', to: 'f7', color: 'red' }, { from: 'd1', to: 'd8', color: 'green' }],
          },
          { san: 'Kxg6', title: 'Raja Makan Gajah (Menteri d8 Tak Terjaga!)', explanation: 'Menteri d8 ditinggalkan sendirian!', tag: 'defense' },
          {
            san: 'Qxd8',
            title: 'BOOM!! MENTERI HITAM JATUH GRATIS (8.Qxd8)!',
            explanation: 'Inilah ICBM Gambit: kamu mengorbankan Kuda + Gajah (6 poin) untuk merebut Menteri (9 poin) + merusak Raja Hitam!',
            tag: 'brilliant',
            arrows: [{ from: 'd1', to: 'd8', color: 'green' }],
          },
        ],
      },
      {
        id: 'icbm-gm-counter',
        name: 'Konter GM Anti-ICBM: 5...e6! (Tutup Diagonal)',
        counterStyle: 'Aman & Unggul Pion',
        moves: [
          { san: 'Nf3', title: 'Kuda f3', explanation: 'Putih buka fleksibel.', tag: 'development' },
          { san: 'd5', title: 'Pion d5', explanation: 'Hitam kuasai pusat.', tag: 'defense' },
          { san: 'e4', title: 'Tennison Gambit', explanation: 'Putih tawarkan pion e4.', tag: 'gambit' },
          { san: 'dxe4', title: 'Makan e4', explanation: 'Hitam terima pion.', tag: 'counter' },
          { san: 'Ng5', title: 'Kuda g5', explanation: 'Menyiapkan jebakan ICBM.', tag: 'attack' },
          { san: 'Nf6', title: 'Kuda f6', explanation: 'Menjaga e4.', tag: 'defense' },
          { san: 'd3', title: 'Tantang e4', explanation: 'Membuka lajur d.', tag: 'gambit' },
          { san: 'exd3', title: 'Makan d3', explanation: 'Hitam terima.', tag: 'counter' },
          { san: 'Bxd3', title: 'Gajah d3', explanation: 'Jebakan dipasang!', tag: 'trap' },
          {
            san: 'e6',
            title: 'Konter GM Sempurna: 5...e6! (JANGAN 5...h6??)',
            explanation: 'Pion e6 langsung menjaga petak f7 dan membuka Gajah f8! Jebakan ICBM mati total dan Hitam unggul 1 pion bersih!',
            tag: 'brilliant',
            arrows: [{ from: 'e6', to: 'f7', color: 'green' }],
          },
        ],
      },
    ],
  },

  {
    id: 'traxler-counterattack',
    name: 'Traxler Counterattack',
    indonesianName: 'Serangan Balik Traxler (Anti-Fried Liver Gila)',
    aliases: ['traxler', 'wilkes barre', 'anti fried liver', 'counter fried liver'],
    side: 'b',
    difficulty: 'Master',
    style: 'Konter-Trap Paling Liar di Catur!',
    eco: 'C57',
    triggerMoves: ['e4', 'e5', 'Nf3', 'Nc6', 'Bc4', 'Nf6', 'Ng5', 'Bc5'],
    summary:
      'Balasan paling gila sedunia melawan ancaman Fried Liver (4.Ng5)! Alih-alih melindungi f7, Hitam cuek saja mengeluarkan 4...Bc5!! dan kalau Putih makan 5.Nxf7, Hitam langsung meledakkan 5...Bxf2+!!.',
    coreIdea:
      'Siapa cepat dia dapat! Hitam membiarkan Benteng h8 terancam demi menarik Raja Putih ke tengah papan pakai 5...Bxf2+! 6.Kxf2 Nxe4+! dan serangan skakmat Menteri ...Qh4!',
    bestCounterName: 'Konter GM Putih: 5.Bxf7+! (Makan Pakai GAJAH, JANGAN Kuda 5.Nxf7!)',
    counterSummary:
      'Aturan wajib kalau lawan main 4...Bc5!! (Traxler): JANGAN makan pakai Kuda (5.Nxf7?), makanlah pakai GAJAH (5.Bxf7+!) yang langsung SKAK! Raja Hitam terpaksa pindah ke e7, jebakan ...Bxf2+ gagal, dan Putih unggul aman!',
    phases: {
      opening: 'Perang nuklir di langkah ke-5! Putih selamat & unggul kalau memilih 5.Bxf7+!.',
      middlegame: 'Pada jalur 5.Nxf7 Bxf2+, setiap langkah adalah hitung-hitungan skakmat super tajam.',
      endgame: 'Jarang sampai endgame karena biasanya selesai lewat serangan Raja di awal/tengah.',
    },
    lines: [
      {
        id: 'traxler-trap',
        name: 'Demo Ledakan Traxler: 5.Nxf7 Bxf2+!!',
        counterStyle: 'Serangan Balik Nuklir',
        moves: [
          { san: 'e4', title: 'Pion e4', explanation: 'Putih buka pusat.', tag: 'development' },
          { san: 'e5', title: 'Pion e5', explanation: 'Hitam balas.', tag: 'defense' },
          { san: 'Nf3', title: 'Kuda f3', explanation: 'Serang e5.', tag: 'development' },
          { san: 'Nc6', title: 'Kuda c6', explanation: 'Jaga e5.', tag: 'defense' },
          { san: 'Bc4', title: 'Italian Game', explanation: 'Bidik f7.', tag: 'attack' },
          { san: 'Nf6', title: 'Two Knights Defense', explanation: 'Serang balik e4.', tag: 'development' },
          { san: 'Ng5', title: 'Putih Ancam f7 (Mau Fried Liver)', explanation: 'Putih langsung mengincar titik lemah f7.', tag: 'attack' },
          {
            san: 'Bc5',
            title: 'TRAXLER COUNTERATTACK!! (4...Bc5!!)',
            explanation: 'Hitam tidak peduli petak f7 diancam! Hitam langsung balik mengincar petak lemah f2 milik Putih!',
            tag: 'gambit',
            arrows: [{ from: 'c5', to: 'f2', color: 'red' }],
          },
          {
            san: 'Nxf7',
            title: 'Putih Masuk Perangkap Traxler (5.Nxf7?)',
            explanation: 'Putih tergoda menggarpu Menteri d8 dan Benteng h8 — lihat balasan meledak dari Hitam!',
            tag: 'trap',
          },
          {
            san: 'Bxf2+',
            title: 'BOM TRAXLER: 5...Bxf2+!! (Korban Gajah!)',
            explanation: 'Hitam langsung mengorbankan Gajah di f2 dengan SKAK! Raja Putih ditarik paksa ke medan perang!',
            tag: 'brilliant',
            arrows: [{ from: 'f2', to: 'e1', color: 'red' }],
          },
          { san: 'Kxf2', title: 'Raja Putih Makan Gajah', explanation: 'Raja Putih sekarang kehilangan perlindungan penuh.', tag: 'defense' },
          {
            san: 'Nxe4+',
            title: 'SKAK KUDA! Membuka Jalur Menteri h4!',
            explanation: 'Kuda makan e4 dengan skak sekaligus membuka jalan Menteri Hitam meluncur ke h4!',
            tag: 'brilliant',
            arrows: [{ from: 'e4', to: 'f2', color: 'red' }, { from: 'd8', to: 'h4', color: 'gold' }],
          },
          { san: 'Kg1', title: 'Raja Mundur ke g1', explanation: 'Putih mencoba kabur ke pojok.', tag: 'defense' },
          {
            san: 'Qh4',
            title: 'ANCAMAN SKAKMAT ...Qf2#!!',
            explanation: 'Menteri h4 dan Kuda e4 langsung mengancam skakmat di f2! Serangan Traxler sangat menakutkan!',
            tag: 'brilliant',
            arrows: [{ from: 'h4', to: 'f2', color: 'red' }],
          },
        ],
      },
      {
        id: 'traxler-gm-counter',
        name: 'Konter GM Anti-Traxler: 5.Bxf7+! (Makan Pakai Gajah!)',
        counterStyle: 'Dingin & Unggul Bersih',
        moves: [
          { san: 'e4', title: 'Pion e4', explanation: 'Buka pusat.', tag: 'development' },
          { san: 'e5', title: 'Pion e5', explanation: 'Balas pusat.', tag: 'defense' },
          { san: 'Nf3', title: 'Kuda f3', explanation: 'Serang e5.', tag: 'development' },
          { san: 'Nc6', title: 'Kuda c6', explanation: 'Jaga e5.', tag: 'defense' },
          { san: 'Bc4', title: 'Gajah c4', explanation: 'Bidik f7.', tag: 'attack' },
          { san: 'Nf6', title: 'Kuda f6', explanation: 'Two Knights.', tag: 'development' },
          { san: 'Ng5', title: 'Kuda g5', explanation: 'Ancam f7.', tag: 'attack' },
          { san: 'Bc5', title: 'Traxler Counterattack!', explanation: 'Hitam pasang bom 4...Bc5!.', tag: 'gambit' },
          {
            san: 'Bxf7+',
            title: 'Konter GM Terbaik: 5.Bxf7+!! (Makan Pakai GAJAH!)',
            explanation: 'Karena langsung SKAK, Hitam TIDAK BISA balas ...Bxf2+! Raja Hitam kehilangan rokade dan Putih unggul 1 pion bersih dengan aman!',
            tag: 'brilliant',
            arrows: [{ from: 'f7', to: 'e8', color: 'green' }],
          },
          { san: 'Ke7', title: 'Raja Hitam Terpaksa Geser ke e7', explanation: 'Raja Hitam macet menghalangi Gajah dan Menterinya sendiri.', tag: 'defense' },
          { san: 'Bb3', title: 'Gajah Mundur Aman — Putih Unggul Telak!', explanation: 'Putih tinggal rokade, d3, dan unggul 1 pion bersih dengan Raja Hitam terjebak di tengah!', tag: 'counter' },
        ],
      },
    ],
  },

  {
    id: 'legals-mate-trap',
    name: "Legal's Mate Trap",
    indonesianName: 'Jebakan Legal (Korban Menteri → Skakmat!)',
    aliases: ['legal', 'legals mate', 'jebakan menteri', 'korban menteri', 'trap legal'],
    side: 'w',
    difficulty: 'Pemula',
    style: 'Jebakan Korban Menteri (7 Langkah)',
    eco: 'C41',
    triggerMoves: ['e4', 'e5', 'Nf3', 'd6', 'Bc4', 'Bg4', 'Nc3', 'g6', 'Nxe5'],
    summary:
      'Jebakan pengorbanan Menteri paling terkenal dalam sejarah catur! Saat Hitam memaku (Pin) Kuda f3 ke Menteri d1, Putih nekat melepas Pin dengan 5.Nxe5!! — kalau Hitam serakah makan Menteri, Putih langsung SKAKMAT dalam 2 langkah!',
    coreIdea:
      'Mengajarkan pelajaran penting tentang Relative Pin: Pin ke Menteri TIDAK selalu memaku secara mutlak kalau si pemaku lupa menjaga petak lemah f7!',
    bestCounterName: 'Konter GM: JANGAN Makan Menteri! Makan Kuda (5...dxe5!) atau Hindari 4...g6?',
    counterSummary:
      'Jika lawan melepas Pin dan memberi Menteri "gratis", selalu cek dulu ancaman skakmat di f7! Di sini Hitam wajib menolak Menteri dan memakan Kuda 5...dxe5!.',
    phases: {
      opening: 'Hitam memaku Kuda f3 dengan ...Bg4; Putih hukum kecerobohan 4...g6? lewat korban Menteri 5.Nxe5!!.',
      middlegame: 'Jika masuk jebakan, permainan tamat di langkah ke-7!',
      endgame: 'Pada jalur konter 5...dxe5 6.Qxg4, Putih tetap unggul 1 pion menuju endgame.',
    },
    lines: [
      {
        id: 'legal-mate-demo',
        name: 'Demo Jebakan Skakmat Legal (Korban Menteri!)',
        counterStyle: 'Skakmat 7 Langkah!',
        moves: [
          { san: 'e4', title: 'Pion e4', explanation: 'Putih buka di pusat.', tag: 'development' },
          { san: 'e5', title: 'Pion e5', explanation: 'Hitam balas di pusat.', tag: 'defense' },
          { san: 'Nf3', title: 'Kuda Menyerang e5', explanation: 'Kuda keluar tekan e5.', tag: 'development' },
          { san: 'd6', title: 'Philidor Defense', explanation: 'Hitam menjaga e5 pakai pion d6.', tag: 'defense' },
          { san: 'Bc4', title: 'Gajah Membidik f7', explanation: 'Gajah langsung menatap petak lemah f7.', tag: 'attack', arrows: [{ from: 'c4', to: 'f7', color: 'gold' }] },
          {
            san: 'Bg4',
            title: 'Hitam Memaku (PIN) Kuda f3 ke Menteri d1!',
            explanation: 'Hitam mengira Kuda f3 tidak boleh gerak karena Menterinya di belakang.',
            tag: 'attack',
            arrows: [{ from: 'g4', to: 'd1', color: 'blue' }],
          },
          { san: 'Nc3', title: 'Kuda Kedua Keluar (Siapkan Nd5!)', explanation: 'Putih mengeluarkan Kuda c3 mengincar petak kunci d5.', tag: 'development' },
          {
            san: 'g6',
            title: 'KESALAHAN HITAM: 4...g6? (Tidak Jaga e5/d5)',
            explanation: 'Hitam terlalu santai mau fianchetto Gajah — padahal membiarkan Jebakan Legal aktif!',
            tag: 'trap',
          },
          {
            san: 'Nxe5',
            title: 'JEBAKAN LEGAL: 5.Nxe5!! (LEPAS PIN & KASIH MENTERI!)',
            explanation:
              'Putih berani melepas Pin dan memberi Menteri d1 "gratis"! Kenapa? Karena ancaman Bxf7+ diikuti Nd5# sudah tidak tertolong kalau Hitam serakah!',
            tag: 'brilliant',
            arrows: [{ from: 'e5', to: 'f7', color: 'red' }, { from: 'c4', to: 'f7', color: 'red' }],
          },
          {
            san: 'Bxd1',
            title: 'TERJEBAK!! Hitam Serakah Makan Menteri d1',
            explanation: 'Hitam senang dapat Menteri gratis — padahal 2 langkah lagi SKAKMAT!',
            tag: 'trap',
          },
          {
            san: 'Bxf7+',
            title: 'SKAK #1: 6.Bxf7+! (Raja Cuma Punya 1 Petak!)',
            explanation: 'Gajah f7 dijaga Kuda e5! Raja Hitam tidak bisa makan Gajah, terpaksa naik ke e7.',
            tag: 'brilliant',
            arrows: [{ from: 'f7', to: 'e8', color: 'red' }],
          },
          { san: 'Ke7', title: 'Raja Hitam Terpaksa ke e7', explanation: 'Satu-satunya langkah legal Hitam.', tag: 'defense' },
          {
            san: 'Nd5#',
            title: 'SKAKMAT LEGAL!! (7.Nd5#)',
            explanation:
              'Tiga perwira ringan (2 Kuda + 1 Gajah) mengunci mati Raja Hitam meski Putih tidak punya Menteri lagi! Mahakarya taktik!',
            tag: 'brilliant',
            arrows: [{ from: 'd5', to: 'e7', color: 'red' }],
          },
        ],
      },
    ],
  },

  {
    id: 'blackmar-diemer-gambit',
    name: 'Blackmar-Diemer Gambit',
    indonesianName: 'Gambit Blackmar-Diemer (1.d4 Agresif)',
    aliases: ['bdg', 'blackmar', 'diemer'],
    side: 'w',
    difficulty: 'Menengah',
    style: 'Serangan Lajur f Terbuka',
    eco: 'D00',
    triggerMoves: ['d4', 'd5', 'e4', 'dxe4', 'Nc3', 'Nf6', 'f3'],
    summary:
      'Gambit agresif untuk pemain 1.d4 yang bosan main lambat! Putih mengorbankan 1 pion di f3 agar Kuda f3 cepat keluar, rokade cepat, dan Benteng langsung menembak lajur f terbuka.',
    coreIdea:
      'Setelah 4.f3 exf3 5.Nxf3, semua perwira Putih meluncur ke sayap raja (Bd3, O-O, Qe1-h4, Bg5) membuat serangan super kencang ke Raja Hitam.',
    bestCounterName: 'Konter GM Solid: 4...exf3 5.Nxf3 Bf5! (Keluarkan Gajah Sebelum ...e6)',
    counterSummary:
      'Hitam terima pion (4...exf3), lalu segera keluarkan Gajah 5...Bf5! sebelum menutup dengan ...e6 dan ...c6! Struktur kokoh Hitam mematikan serangan Putih.',
    phases: {
      opening: 'Putih buka lajur f dengan f3; Hitam keluarkan ...Bf5 dulu baru ...e6.',
      middlegame: 'Putih menyerang sayap raja; Hitam bertahan rapi dan tukar perwira penyerang.',
      endgame: 'Jika selamat ke endgame, Hitam unggul 1 pion bersih.',
    },
    lines: [
      {
        id: 'bdg-main',
        name: 'Jalur Utama & Konter GM Solid (5...Bf5!)',
        counterStyle: 'Terima & Tembok Kokoh',
        moves: [
          { san: 'd4', title: 'Pion d4', explanation: 'Putih buka di pusat.', tag: 'development' },
          { san: 'd5', title: 'Pion d5', explanation: 'Hitam balas di pusat.', tag: 'defense' },
          { san: 'e4', title: 'Langsung Tantang d5!', explanation: 'Putih memulai Blackmar Gambit.', tag: 'gambit' },
          { san: 'dxe4', title: 'Hitam Makan e4', explanation: 'Hitam menerima pion.', tag: 'counter' },
          { san: 'Nc3', title: 'Serang e4 & Berkembang', explanation: 'Putih menekan pion e4.', tag: 'development' },
          { san: 'Nf6', title: 'Hitam Menjaga e4', explanation: 'Kuda keluar melindungi e4.', tag: 'defense' },
          {
            san: 'f3',
            title: 'BLACKMAR-DIEMER GAMBIT! (4.f3!)',
            explanation: 'Putih menawarkan pion untuk membuka lajur f bagi Benteng dan mengembangkan Kuda f3 secara cepat!',
            tag: 'gambit',
            arrows: [{ from: 'f3', to: 'e4', color: 'gold' }],
          },
          { san: 'exf3', title: 'Hitam Terima Pion Gambit', explanation: 'Hitam mengambil pion ekstra.', tag: 'counter' },
          { san: 'Nxf3', title: 'Kuda Aktif & Lajur f Terbuka!', explanation: 'Putih siap Bd3, O-O, dan serangan sayap raja.', tag: 'attack' },
          {
            san: 'Bf5',
            title: 'Konter GM Terbaik: 5...Bf5! (Keluarkan Gajah Dulu!)',
            explanation: 'Hitam aktifkan Gajah c8 mengontrol diagonal e4-c2 sebelum menutup rapat dengan ...e6 dan ...Be7.',
            tag: 'counter',
            arrows: [{ from: 'f5', to: 'c2', color: 'green' }],
          },
        ],
      },
    ],
  },

  {
    id: 'fishing-pole-trap',
    name: 'Fishing Pole Trap',
    indonesianName: 'Jebakan Kail Pancing (Ruy Lopez)',
    aliases: ['fishing pole', 'pancing', 'kail', 'ruy lopez trap'],
    side: 'b',
    difficulty: 'Menengah',
    style: 'Jebakan Skakmat Lajur h!',
    eco: 'C65',
    triggerMoves: ['e4', 'e5', 'Nf3', 'Nc6', 'Bb5', 'Nf6', 'O-O', 'Ng4', 'h3', 'h5'],
    summary:
      'Jebakan super licik untuk Hitam melawan Ruy Lopez! Hitam sengaja membiarkan Kuda g4 tergantung dengan mendorong 5...h5! seperti umpan di ujung pancing — kalau Putih makan 6.hxg4??, lajur h terbuka lebar untuk skakmat!',
    coreIdea:
      'Jika Putih memakan umpan 6.hxg4?? hxg4, Kuda f3 Putih terusir lalu Menteri Hitam langsung meluncur ke ...Qh4 mengancam skakmat tak terbendung di h2/h1!',
    bestCounterName: 'Konter GM Anti-Pancingan: JANGAN Makan Kuda (6.hxg4??)! Mainkan 6.d3! atau 6.c3!',
    counterSummary:
      'Sangat simpel: JANGAN GIGIT UMPANNYA! Abaikan saja Kuda g4 dan main tenang 6.d3! atau 6.c3 + d4. Nanti Kuda g4 Hitam sendiri yang kebingungan tak punya tujuan.',
    phases: {
      opening: 'Hitam pasang kail 4...Ng4 + 5...h5!; Putih abaikan umpan dan bangun pusat d3/d4.',
      middlegame: 'Jika Putih memakan umpan, serangan lajur h Hitam hampir mustahil dibendung!',
      endgame: 'Jika Putih menolak umpan, sayap raja Hitam justru lemah karena pion h5 sudah maju.',
    },
    lines: [
      {
        id: 'fishing-pole-demo',
        name: 'Demo Jebakan Kail Pancing: Jika Putih Makan 6.hxg4??',
        counterStyle: 'Trap Skakmat Lajur h!',
        moves: [
          { san: 'e4', title: 'Pion e4', explanation: 'Putih buka pusat.', tag: 'development' },
          { san: 'e5', title: 'Pion e5', explanation: 'Hitam balas.', tag: 'defense' },
          { san: 'Nf3', title: 'Kuda f3', explanation: 'Serang e5.', tag: 'development' },
          { san: 'Nc6', title: 'Kuda c6', explanation: 'Jaga e5.', tag: 'defense' },
          { san: 'Bb5', title: 'Ruy Lopez', explanation: 'Putih tekan penjaga e5.', tag: 'attack' },
          { san: 'Nf6', title: 'Berlin Defense', explanation: 'Hitam serang balik e4.', tag: 'defense' },
          { san: 'O-O', title: 'Putih Rokade Pendek', explanation: 'Raja Putih masuk ke g1 — tepat ke sasaran jebakan Hitam!', tag: 'development' },
          { san: 'Ng4', title: 'Kuda Maju Memasang Kail!', explanation: 'Hitam memancing Putih mendorong h3 untuk mengusir Kuda.', tag: 'trap' },
          { san: 'h3', title: 'Putih Mengusir Kuda g4', explanation: 'Langkah normal yang justru ditunggu Hitam!', tag: 'attack' },
          {
            san: 'h5',
            title: 'FISHING POLE TRAP!! (5...h5! — Umpan Kail Pancing!)',
            explanation: 'Hitam tidak memundurkan Kuda, malah menopangnya pakai h5! Kalau Putih makan 6.hxg4??, lajur h terbuka untuk Benteng h8 + Menteri h4!',
            tag: 'gambit',
            arrows: [{ from: 'h8', to: 'h1', color: 'red' }],
          },
          {
            san: 'hxg4',
            title: 'TERJEBAK! Putih Menggigit Umpan Kuda',
            explanation: 'Putih mengira menang Kuda gratis — padahal membuka gerbang kematian bagi Rajanya sendiri!',
            tag: 'trap',
          },
          {
            san: 'hxg4',
            title: 'Lajur h Terbuka + Kuda f3 Diusir!',
            explanation: 'Benteng h8 langsung menembak ke g1/h1, sementara Kuda penjaga h2 (Nf3) terpaksa pergi!',
            tag: 'brilliant',
            arrows: [{ from: 'g4', to: 'f3', color: 'red' }, { from: 'h8', to: 'h1', color: 'red' }],
          },
          { san: 'Ne1', title: 'Kuda Mundur — Petak h2 Kosong!', explanation: 'Tidak ada lagi penjaga petak h2 dan h4!', tag: 'defense' },
          {
            san: 'Qh4',
            title: 'SKAKMAT TAK TERBENDUNG (...Qh2# / ...Qh1#)!',
            explanation: 'Menteri Hitam masuk ke h4 dibantu Benteng h8 — Putih segera kalah skakmat!',
            tag: 'brilliant',
            arrows: [{ from: 'h4', to: 'h2', color: 'red' }, { from: 'h4', to: 'h1', color: 'red' }],
          },
        ],
      },
      {
        id: 'fishing-pole-counter',
        name: 'Konter GM Anti-Pancingan: Abaikan Umpan (6.d3!)',
        counterStyle: 'Dingin & Unggul Posisi',
        moves: [
          { san: 'e4', title: 'Pion e4', explanation: 'Buka pusat.', tag: 'development' },
          { san: 'e5', title: 'Pion e5', explanation: 'Balas.', tag: 'defense' },
          { san: 'Nf3', title: 'Kuda f3', explanation: 'Serang e5.', tag: 'development' },
          { san: 'Nc6', title: 'Kuda c6', explanation: 'Jaga e5.', tag: 'defense' },
          { san: 'Bb5', title: 'Ruy Lopez', explanation: 'Tekan c6.', tag: 'attack' },
          { san: 'Nf6', title: 'Berlin', explanation: 'Serang e4.', tag: 'defense' },
          { san: 'O-O', title: 'Rokade', explanation: 'Amankan Raja.', tag: 'development' },
          { san: 'Ng4', title: 'Pasang Kail', explanation: 'Kuda ke g4.', tag: 'trap' },
          { san: 'h3', title: 'Tanya Kuda', explanation: 'Dorong h3.', tag: 'attack' },
          { san: 'h5', title: 'Fishing Pole Trap!', explanation: 'Hitam lempar umpan h5.', tag: 'gambit' },
          {
            san: 'd3',
            title: 'Konter GM Terbaik: 6.d3! (JANGAN Makan g4!)',
            explanation: 'Abaikan kailnya! Lajur h tetap tertutup rapat, Raja Putih 100% aman, dan Hitam malah melemahkan sayap rajanya sendiri!',
            tag: 'brilliant',
            arrows: [{ from: 'd3', to: 'e4', color: 'green' }],
          },
        ],
      },
    ],
  },
];

// Pembukaan non-gambit umum agar detektor tetap pintar mengenali permainan pemula
// dan memberi tahu gambit apa saja yang bisa dimasuki dari posisi tersebut!
export const CLASSIC_OPENINGS = [
  {
    id: 'italian-game',
    name: 'Italian Game',
    indonesianName: 'Pembukaan Italia',
    moves: ['e4', 'e5', 'Nf3', 'Nc6', 'Bc4'],
    desc: 'Pembukaan klasik paling ramah pemula: cepat menguasai pusat, membidik f7, dan siap rokade. Dari sini Putih bisa masuk ke Evans Gambit (4.b4 setelah 3...Bc5)!',
  },
  {
    id: 'ruy-lopez',
    name: 'Ruy Lopez (Spanish Game)',
    indonesianName: 'Pembukaan Spanyol (Ruy Lopez)',
    moves: ['e4', 'e5', 'Nf3', 'Nc6', 'Bb5'],
    desc: 'Pembukaan para Juara Dunia! Menekan penjaga pion e5. Hitam bisa membalas dengan Schliemann Gambit (3...f5) atau nanti Marshall Attack (8...d5).',
  },
  {
    id: 'sicilian-defense',
    name: 'Sicilian Defense',
    indonesianName: 'Pertahanan Sisilia',
    moves: ['e4', 'c5'],
    desc: 'Pertahanan paling tajam melawan 1.e4. Putih bisa meresponsnya dengan Smith-Morra Gambit (2.d4 cxd4 3.c3)!',
  },
  {
    id: 'french-defense',
    name: 'French Defense',
    indonesianName: 'Pertahanan Prancis',
    moves: ['e4', 'e6'],
    desc: 'Pertahanan kokoh yang menyiapkan ...d5 pada langkah ke-2 untuk menantang pusat Putih.',
  },
  {
    id: 'caro-kann',
    name: 'Caro-Kann Defense',
    indonesianName: 'Pertahanan Caro-Kann',
    moves: ['e4', 'c6'],
    desc: 'Pertahanan super solid ala GM: menyiapkan ...d5 tanpa mengurung Gajah petak terang c8.',
  },
  {
    id: 'scandinavian-defense',
    name: 'Scandinavian Defense',
    indonesianName: 'Pertahanan Skandinavia',
    moves: ['e4', 'd5'],
    desc: 'Hitam langsung menantang pion e4 pada langkah pertama. Setelah 2.exd5 Qxd5 3.Nc3, Putih mendapat tempo gratis mengembangkan Kuda.',
  },
  {
    id: 'petrov-defense',
    name: "Petrov's Defense",
    indonesianName: 'Pertahanan Petrov (Rusia)',
    moves: ['e4', 'e5', 'Nf3', 'Nf6'],
    desc: 'Pertahanan simetris yang solid. Jika Putih main 3.Nxe5, Hitam bisa meluncurkan jebakan Stafford Gambit (3...Nc6)!',
  },
  {
    id: 'london-system',
    name: 'London System',
    indonesianName: 'Sistem London',
    moves: ['d4', 'd5', 'Bf4'],
    desc: 'Sistem solid dan mudah dipelajari untuk pemula: membentuk piramida pion d4-e3-c3 dengan Gajah aktif di f4.',
  },
  {
    id: 'vienna-game',
    name: 'Vienna Game',
    indonesianName: 'Permainan Wina',
    moves: ['e4', 'e5', 'Nc3'],
    desc: 'Pembukaan fleksibel yang bisa langsung berubah menjadi Vienna Gambit jika dilanjutkan 2...Nf6 3.f4!',
  },
  {
    id: 'scotch-game',
    name: 'Scotch Game',
    indonesianName: 'Permainan Skotlandia',
    moves: ['e4', 'e5', 'Nf3', 'Nc6', 'd4'],
    desc: 'Langsung memecah pusat pada langkah ke-3. Setelah 3...exd4, Putih bisa memilih Scotch Gambit (4.Bc4)!',
  },
  {
    id: 'indian-defense',
    name: 'Indian Defense',
    indonesianName: 'Pertahanan India',
    moves: ['d4', 'Nf6'],
    desc: 'Respons paling fleksibel terhadap 1.d4. Setelah 2.c4, Hitam bisa memilih Budapest Gambit (2...e5) atau Benko Gambit (2...c5 3.d5 b5)!',
  },
  {
    id: 'open-game',
    name: "King's Pawn Open Game",
    indonesianName: 'Permainan Terbuka (1.e4 e5)',
    moves: ['e4', 'e5'],
    desc: 'Gerbang menuju sebagian besar gambit tajam! Dari sini bisa bercabang ke King\'s Gambit, Vienna Gambit, Danish Gambit, Evans Gambit, Scotch Gambit, Elephant Gambit, dan Stafford Gambit.',
  },
  {
    id: 'closed-game',
    name: "Queen's Pawn Game",
    indonesianName: 'Permainan Pion Menteri (1.d4 d5)',
    moves: ['d4', 'd5'],
    desc: 'Permainan strategis yang sangat cocok untuk langsung masuk ke Queen\'s Gambit (2.c4)!',
  },
  {
    id: 'kings-pawn-start',
    name: "King's Pawn Opening (1.e4)",
    indonesianName: 'Pembukaan Pion Raja (1.e4)',
    moves: ['e4'],
    desc: 'Langkah pembuka paling populer di dunia! Langsung menguasai pusat dan membuka jalur Menteri & Gajah.',
  },
  {
    id: 'queens-pawn-start',
    name: "Queen's Pawn Opening (1.d4)",
    indonesianName: 'Pembukaan Pion Menteri (1.d4)',
    moves: ['d4'],
    desc: 'Pembukaan strategis yang kokoh karena pion d4 langsung dilindungi oleh Menteri di d1.',
  },
];
