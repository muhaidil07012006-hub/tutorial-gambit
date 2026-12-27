// Kurikulum Interaktif "Sekolah Taktik & Tutorial Jago Catur"
// 10 Pelajaran Hands-On dari Pemula -> Pro (Pin, Fork, Skewer, Discovered Attack, Gambit, Endgame)
// Semua FEN dan langkah jawaban diverifikasi dengan chess.js!

export const TUTORIAL_CHAPTERS = [
  { id: 'tactics', title: 'Bab 1: Jurus Taktik Wajib (Pin, Fork, Skewer)' },
  { id: 'gambit', title: 'Bab 2: Rahasia Menguasai & Mengkonter Gambit' },
  { id: 'endgame', title: 'Bab 3: Menutup Permainan (Skakmat & Endgame)' },
];

export const TUTORIAL_LESSONS = [
  // ======================== BAB 1: TAKTIK WAJIB ========================
  {
    id: 'pin-absolute',
    chapter: 'tactics',
    number: 1,
    badge: 'PIN MUTLAK',
    difficulty: 'Pemula',
    title: 'Cara Melakukan PIN #1: Paku ke Raja',
    shortDesc: 'Kunci Menteri lawan ke Rajanya sendiri supaya tidak bisa kabur!',
    fen: '6k1/4p1pp/8/3q4/8/8/P1B2PPP/6K1 w - - 0 1',
    playerColor: 'w',
    solutionSans: ['Bb3'],
    introTitle: 'Apa itu PIN Mutlak (Absolute Pin)?',
    simpleExplanation:
      'PIN (Paku) terjadi saat kamu menyerang bidak lawan, tapi bidak itu TIDAK BOLEH pindah karena di belakangnya ada Raja! Kalau bidak itu nekat geser, Rajanya bakal kena skak (ilegal di aturan catur).',
    howToSpot:
      'Cari 2 bidak lawan yang berdiri dalam 1 garis lurus (diagonal atau lurus) dengan Raja berada di belakang. Di papan ini, Menteri Hitam di d5 dan Raja Hitam di g8 berdiri pada diagonal yang sama!',
    taskPrompt:
      'Giliranmu (Putih): Pindahkan Gajah ke petak yang memaku Menteri Hitam (d5) langsung ke Raja Hitam (g8)! Pastikan Gajahmu dijaga pion a2.',
    hintText:
      'Pindahkan Gajah c2 ke b3! Dari b3, Gajahmu dijaga pion a2 dan langsung menembus Menteri d5 hingga Raja g8.',
    hintArrows: [
      { from: 'c2', to: 'b3', color: 'gold' },
      { from: 'b3', to: 'g8', color: 'red' },
    ],
    successHeadline: 'SEMPURNA! Itu PIN Mutlak Kelas Grandmaster!',
    successExplanation:
      'Lihat hasilnya: Gajah b3 (dijaga pion a2) mengunci Menteri Hitam d5 ke Raja g8! Menteri Hitam TIDAK BISA kabur. Kalau Hitam nekat makan Gajah (Qxb3), kamu balas axb3 dan menang Menteri gratis!',
    successArrows: [
      { from: 'b3', to: 'd5', color: 'green' },
      { from: 'd5', to: 'g8', color: 'red' },
      { from: 'a2', to: 'b3', color: 'blue' },
    ],
    proTip:
      'Rumus PIN #1: Hanya Gajah, Benteng, dan Menteri yang bisa melakukan Pin (karena mereka bergerak lurus/diagonal jarak jauh).',
  },

  {
    id: 'pin-relative',
    chapter: 'tactics',
    number: 2,
    badge: 'PIN RELATIF',
    difficulty: 'Pemula',
    title: 'Cara Melakukan PIN #2: Paku ke Menteri',
    shortDesc: 'Kunci Benteng lawan ke Menterinya — kalau Benteng kabur, Menterinya hilang!',
    fen: '3q2k1/ppp2ppp/5r2/3p4/3P4/5N2/PPP2PPP/2B3K1 w - - 0 1',
    playerColor: 'w',
    solutionSans: ['Bg5'],
    introTitle: 'Apa Bedanya PIN Relatif (Relative Pin)?',
    simpleExplanation:
      'Pada PIN Relatif, bidak yang ada di belakang bukanlah Raja, melainkan bidak yang jauh lebih mahal seperti Menteri! Secara aturan bidak di depan boleh pindah, tapi kalau pindah Menterinya langsung kita sambar!',
    howToSpot:
      'Lihat garis diagonal c1–h6 atau h4–d8: Benteng Hitam di f6 (nilai 5) berdiri tepat di depan Menteri Hitam di d8 (nilai 9)!',
    taskPrompt:
      'Giliranmu (Putih): Pindahkan Gajah c1 untuk memaku Benteng Hitam (f6) ke Menterinya (d8)!',
    hintText:
      'Gerakkan Gajah c1 jauh ke g5! Kuda f3 menjaga Gajah g5, sementara Benteng f6 terperangkap di depan Menteri d8.',
    hintArrows: [
      { from: 'c1', to: 'g5', color: 'gold' },
      { from: 'g5', to: 'd8', color: 'red' },
    ],
    successHeadline: 'BRILIAN! Benteng Hitam Terkunci Mati!',
    successExplanation:
      'Gajah g5 (aman dijaga Kuda f3) menyerang Benteng f6 yang berdiri di depan Menteri d8! Kalau Benteng f6 kabur, kamu makan Menteri d8! Kalau Menterinya yang kabur, kamu makan Benteng f6!',
    successArrows: [
      { from: 'g5', to: 'f6', color: 'green' },
      { from: 'f6', to: 'd8', color: 'red' },
      { from: 'f3', to: 'g5', color: 'blue' },
    ],
    proTip:
      'Rumus PIN #2: "PP on the PP" (Put Pressure on the Pinned Piece) — kalau lawan masih bisa melindungi bidak yang dipaku, tambahkan penyerang kedua (terutama pion) untuk menghancurkannya!',
  },

  {
    id: 'fork-knight',
    chapter: 'tactics',
    number: 3,
    badge: 'FORK (GARPU)',
    difficulty: 'Pemula',
    title: 'Cara Melakukan FORK: Garpu Kuda Maut',
    shortDesc: 'Serang Raja dan Menteri lawan bersamaan dalam 1 lompatan Kuda!',
    fen: 'q3k3/5ppp/8/3N4/8/8/5PPP/6K1 w - - 0 1',
    playerColor: 'w',
    solutionSans: ['Nc7+'],
    introTitle: 'Kenapa Kuda Adalah Raja FORK (Garpu)?',
    simpleExplanation:
      'FORK (Serangan Ganda) artinya 1 bidak menyerang 2 bidak lawan sekaligus! Karena lawan cuma boleh gerak 1 kali per giliran, salah satu bidaknya PASTI jadi santapan gratis. Kuda paling mengerikan karena jalannya melompat huruf L dan tidak bisa diblokir!',
    howToSpot:
      'Cari 2 bidak mahal lawan (Raja e8 dan Menteri a8) yang berdiri di warna petak SAMA — di sini keduanya di petak terang! Artinya pasti ada 1 petak lompatan Kuda yang menyentuh keduanya.',
    taskPrompt:
      'Giliranmu (Putih): Lompatkan Kuda d5 untuk memberi SKAK ke Raja e8 sekaligus menyerang Menteri a8!',
    hintText:
      'Lompatkan Kuda d5 ke c7 (Nc7+)! Lihat betapa cantiknya huruf L dari c7 ke e8 dan a8!',
    hintArrows: [
      { from: 'd5', to: 'c7', color: 'gold' },
      { from: 'c7', to: 'e8', color: 'red' },
      { from: 'c7', to: 'a8', color: 'red' },
    ],
    successHeadline: 'ROYAL FORK!! Raja & Menteri Kena Sekaligus!',
    successExplanation:
      'Nc7+ adalah "Royal Fork" paling legendaris di catur! Raja Hitam wajib lari dari skak, dan langkah berikutnya kamu tinggal makan Menteri a8 dengan gratis!',
    successArrows: [
      { from: 'c7', to: 'e8', color: 'red' },
      { from: 'c7', to: 'a8', color: 'green' },
    ],
    proTip:
      'Tips Cepat Lihat Fork Kuda: Kuda selalu melompat dari petak gelap ke petak terang (atau sebaliknya). Jadi target Fork Kuda SELALU berada pada warna petak yang sama!',
  },

  {
    id: 'skewer-rook',
    chapter: 'tactics',
    number: 4,
    badge: 'SKEWER',
    difficulty: 'Pemula',
    title: 'Cara Melakukan SKEWER (Tusuk Sate)',
    shortDesc: 'Kebalikan dari Pin: usir Raja di depan untuk makan Menteri di belakang!',
    fen: '8/2k4q/8/8/8/8/5PPP/R5K1 w - - 0 1',
    playerColor: 'w',
    solutionSans: ['Ra7+'],
    introTitle: 'Apa itu SKEWER (Tusuk Sate)?',
    simpleExplanation:
      'Kalau PIN itu bidak mahal di belakang, SKEWER adalah kebalikannya: bidak yang LEBIH MAHAL (seperti Raja) berdiri di DEPAN, dan Menteri ada di BELAKANG pada garis yang sama. Kamu skak Rajanya → Raja wajib minggir → Menteri di belakangnya langsung kamu makan!',
    howToSpot:
      'Perhatikan baris ke-7: Raja Hitam di c7 dan Menteri Hitam di h7 berada di satu baris lurus yang sama!',
    taskPrompt:
      'Giliranmu (Putih): Tusuk baris ke-7 dengan Benteng a1 untuk memberi skak Raja c7 dan menangkap Menteri h7!',
    hintText:
      'Naikkan Benteng a1 lurus sampai a7 (Ra7+)! Raja c7 wajib minggir dan Menteri h7 tak bisa selamat.',
    hintArrows: [
      { from: 'a1', to: 'a7', color: 'gold' },
      { from: 'a7', to: 'h7', color: 'red' },
    ],
    successHeadline: 'TUSUK SATE SEMPURNA! Menteri Hitam Tamat!',
    successExplanation:
      'Ra7+ memaksa Raja Hitam minggir dari baris ke-7, sehingga langkah berikutnya Bentengmu langsung menyambar Menteri Hitam di h7 secara gratis!',
    successArrows: [
      { from: 'a7', to: 'c7', color: 'red' },
      { from: 'a7', to: 'h7', color: 'green' },
    ],
    proTip:
      'Rumus Endgame: Di permainan akhir, JANGAN pernah taruh Raja dan Menteri/Bentengmu sejajar di satu garis lurus agar tidak terkena Skewer!',
  },

  {
    id: 'discovered-attack',
    chapter: 'tactics',
    number: 5,
    badge: 'SERANGAN TERBUKA',
    difficulty: 'Menengah',
    title: 'Serangan Terbuka (Discovered Attack)',
    shortDesc: 'Geser 1 bidak dengan SKAK untuk membuka tembakan Benteng ke Menteri lawan!',
    fen: '3q2k1/5ppp/8/3B4/8/8/5PPP/3R2K1 w - - 0 1',
    playerColor: 'w',
    solutionSans: ['Bxf7+'],
    introTitle: 'Rahasia Serangan Terbuka (Discovered Attack)',
    simpleExplanation:
      'Bayangkan Bentengmu di d1 sudah membidik Menteri Hitam di d8, tapi terhalang oleh Gajahmu sendiri di d5! Begitu Gajah d5 pindah sambil memberi SKAK, lawan wajib sibuk menyelamatkan Raja — sehingga Benteng d1 bebas memakan Menteri d8!',
    howToSpot:
      'Lihat lajur d: Benteng d1 → Gajah d5 → Menteri d8. Cari petak tujuan untuk Gajah d5 yang langsung memberi SKAK ke Raja g8!',
    taskPrompt:
      'Giliranmu (Putih): Pindahkan Gajah d5 untuk memberi SKAK ke Raja g8 sambil membuka tembakan Benteng d1 ke Menteri d8!',
    hintText:
      'Makan pion f7 dengan Gajah (Bxf7+)! Itu langsung SKAK ke Raja g8 dan membuka jalan Benteng d1 memakan Menteri d8!',
    hintArrows: [
      { from: 'd5', to: 'f7', color: 'gold' },
      { from: 'd1', to: 'd8', color: 'red' },
    ],
    successHeadline: 'KOMBO GRANDMASTER!! Menteri Hitam Hilang Gratis!',
    successExplanation:
      'Bxf7+ memberi skak ke Raja g8, jadi Hitam TIDAK SEMPAT menyelamatkan Menterinya di d8! Setelah Raja Hitam pindah atau makan Gajah, Benteng d1 langsung memakan Menteri d8!',
    successArrows: [
      { from: 'f7', to: 'g8', color: 'red' },
      { from: 'd1', to: 'd8', color: 'green' },
    ],
    proTip:
      'Discovered Check adalah salah satu senjata paling mematikan di catur — selalu cek apakah bidakmu berdiri di garis yang sama dengan Menteri atau Raja lawan!',
  },

  {
    id: 'remove-defender',
    chapter: 'tactics',
    number: 6,
    badge: 'HAPUS PENJAGA',
    difficulty: 'Menengah',
    title: 'Singkirkan Penjaga (Removing the Defender)',
    shortDesc: 'Hancurkan penjaga petak skakmat h7 dulu sebelum menghabisi Raja!',
    fen: '5rk1/pp3ppp/5n2/6B1/8/3Q4/PPB2PPP/6K1 w - - 0 1',
    playerColor: 'w',
    solutionSans: ['Bxf6'],
    introTitle: 'Teknik Singkirkan Penjaga Kunci',
    simpleExplanation:
      'Lihat Menteri d3 + Gajah c2 kamu: keduanya sudah mengarah ke petak h7 (ancaman skakmat Qxh7#!). SATU-SATUNYA yang menghalangi skakmat adalah Kuda Hitam di f6. Jadi apa solusinya? Hancurkan dulu Kuda f6!',
    howToSpot:
      'Tanya dirimu: "Siapa satu-satunya penjaga petak h7?" Jawabannya: Kuda f6! Dan Gajahmu di g5 sedang mengincar Kuda f6!',
    taskPrompt:
      'Giliranmu (Putih): Singkirkan penjaga petak h7 (Kuda f6) untuk memenangkan perwira atau langsung memaksa skakmat!',
    hintText:
      'Makan Kuda f6 dengan Gajah g5 (Bxf6)! Hitam tidak berani makan balik gxf6 karena Qxh7# langsung SKAKMAT!',
    hintArrows: [
      { from: 'g5', to: 'f6', color: 'gold' },
      { from: 'd3', to: 'h7', color: 'red' },
    ],
    successHeadline: 'BRILIAN! Penjaga Hancur — Ancaman Skakmat Qxh7#!',
    successExplanation:
      'Bxf6 langsung menghancurkan penjaga h7! Kalau Hitam balas makan gxf6, Menteri langsung Qxh7# SKAKMAT (dijaga Gajah c2)! Jadi Hitam terpaksa kehilangan Kuda secara gratis!',
    successArrows: [
      { from: 'd3', to: 'h7', color: 'green' },
      { from: 'c2', to: 'h7', color: 'blue' },
    ],
    proTip:
      'Sebelum menyerah saat melihat petak incaranmu dijaga musuh, selalu cek: "Bisa nggak aku makan atau usir penjaganya dulu?"',
  },

  // ======================== BAB 2: BELAJAR GAMBIT ========================
  {
    id: 'gambit-principle',
    chapter: 'gambit',
    number: 7,
    badge: 'ILMU GAMBIT',
    difficulty: 'Pemula',
    title: 'Rahasia Gambit: Korban Pion Demi Tempo!',
    shortDesc: 'Pelajari kapan mengorbankan pion itu pintar — praktik langsung Evans Gambit!',
    fen: 'r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4',
    playerColor: 'w',
    solutionSans: ['b4'],
    introTitle: 'Kenapa Grandmaster Rela Mengorbankan Pion?',
    simpleExplanation:
      'Pemula sering takut kehilangan 1 pion. Padahal dalam gambit, kamu menukar 1 pion pinggir yang kurang berguna demi KECEPATAN (Tempo): membuat perwira lawan mundur-mundur sementara kamu menguasai seluruh tengah papan!',
    howToSpot:
      'Di Pembukaan Italia ini (1.e4 e5 2.Nf3 Nc6 3.Bc4 Bc5), Gajah Hitam di c5 sangat aktif. Dengan mendorong 1 pion sayap, kita bisa mengusir Gajah itu sambil menyiapkan dorongan pusat c3 dan d4!',
    taskPrompt:
      'Giliranmu (Putih): Luncurkan EVANS GAMBIT dengan menawarkan pion sayap untuk mengusir Gajah c5!',
    hintText:
      'Dorong pion b2 maju dua langkah ke b4 (4.b4!) untuk memulai Evans Gambit!',
    hintArrows: [
      { from: 'b2', to: 'b4', color: 'gold' },
      { from: 'b4', to: 'c5', color: 'red' },
    ],
    successHeadline: 'EVANS GAMBIT AKTIF!! Tempo di Tanganmu!',
    successExplanation:
      'Keren! Jika Hitam makan Bxb4, kamu langsung main c3 (usir Gajah lagi!) lalu d4 (meledakkan tengah papan!). Kamu cuma kasih 1 pion pinggir, tapi dapat pusat raksasa dan 3 langkah perkembangan gratis!',
    successArrows: [
      { from: 'c2', to: 'c3', color: 'green' },
      { from: 'd2', to: 'd4', color: 'gold' },
    ],
    proTip:
      'Rumus Emas Pelaku Gambit: Setelah korban pion, JANGAN main lambat! Terus keluarkan bidak dan serang sebelum lawan sempat rokade.',
  },

  {
    id: 'gambit-counter-d5',
    chapter: 'gambit',
    number: 8,
    badge: 'KONTER GAMBIT',
    difficulty: 'Pemula',
    title: 'Jurus Anti-Gambit: Hantam Balik Pusat!',
    shortDesc: 'Lawan pakai Vienna Gambit (3.f4)! Jangan serakah — balas di tengah papan!',
    fen: 'rnbqkb1r/pppp1ppp/5n2/4p3/4PP2/2N5/PPPP2PP/R1BQKBNR b KQkq - 0 3',
    playerColor: 'b',
    solutionSans: ['d5'],
    introTitle: 'Cara Grandmaster Mematahkan Gambit Agresif',
    simpleExplanation:
      'Saat lawan melempar gambit sayap seperti 3.f4 (Vienna Gambit / King\'s Gambit), JANGAN langsung serakah makan pion f4! Kalau kamu makan exf4 di sini, Putih langsung balas 4.e5! mengusir Kudamu pulang ke g8. Rumus GM: "Serangan sayap selalu dibalas serangan balik di PUSAT!"',
    howToSpot:
      'Putih baru saja mendorong f4 meninggalkan pusat e4 tanpa perlindungan pion d. Pion d7 kamu siap menabrak tengah papan!',
    taskPrompt:
      'Giliranmu (Hitam): Tolak umpan f4 dan hantam balik pusat Putih dengan langkah konter terbaik Grandmaster!',
    hintText:
      'Dorong pion d7 maju dua langkah ke d5 (3...d5!) untuk langsung memecah pusat Putih!',
    hintArrows: [
      { from: 'd7', to: 'd5', color: 'gold' },
      { from: 'd5', to: 'e4', color: 'green' },
    ],
    successHeadline: 'KONTER GRANDMASTER!! Vienna Gambit Terpatahkan!',
    successExplanation:
      'Sempurna! Setelah 3...d5! 4.fxe5 Nxe4, Kuda Hitam malah melompat gagah ke tengah papan e4, diagonal Menteri/Gajah terbuka, dan seluruh jebakan Vienna Gambit langsung gagal total!',
    successArrows: [
      { from: 'd5', to: 'e4', color: 'green' },
      { from: 'f6', to: 'e4', color: 'blue' },
    ],
    proTip:
      'Ingat selamanya: Melawan King\'s Gambit, Vienna Gambit, atau Danish Gambit, langkah kunci penyelamat Hitam hampir selalu dorongan pusat ...d5!.',
  },

  {
    id: 'anti-scholars-mate',
    chapter: 'gambit',
    number: 9,
    badge: 'ANTI-JEBAKAN',
    difficulty: 'Pemula',
    title: 'Menghukum Jebakan Pemula (Anti-Skakmat 4 Langkah)',
    shortDesc: 'Lawan mengincar skakmat cepat di f7 (Scholar\'s Mate). Tangkis & usir Menterinya!',
    fen: 'r1bqkbnr/pppp1ppp/2n5/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR b KQkq - 3 3',
    playerColor: 'b',
    solutionSans: ['g6'],
    introTitle: 'Cara Mudah Menghentikan Skakmat 4 Langkah',
    simpleExplanation:
      'Banyak pemula kalah dalam 4 langkah gara-gara kombinasi Menteri h5 + Gajah c4 mengincar f7 (Qxf7#). Awas: JANGAN main 3...Nf6?? karena tetap kena skakmat Qxf7#! Solusinya adalah memotong jalur Menteri h5 sambil mengusirnya!',
    howToSpot:
      'Menteri Putih di h5 sedang menatap lurus ke petak f7. Ada 1 pion di dekat Raja Hitam yang bisa maju 1 langkah untuk memutus garis pandang Menteri tersebut sekaligus menyerang Menteri!',
    taskPrompt:
      'Giliranmu (Hitam): Hentikan ancaman skakmat Qxf7# sekaligus usir Menteri Putih di h5!',
    hintText:
      'Dorong pion g7 satu langkah ke g6 (3...g6!) — memblokir Menteri h5 sekaligus langsung menyerangnya!',
    hintArrows: [
      { from: 'g7', to: 'g6', color: 'gold' },
      { from: 'g6', to: 'h5', color: 'green' },
    ],
    successHeadline: 'JEBAKAN GAGAL TOTAL! Menteri Putih Kocar-Kacir!',
    successExplanation:
      'Brilian! Pion g6 memutus ancaman skakmat dan memaksa Menteri Putih kabur. Jika Putih mundur ke Qf3 (mengincar f7 lagi), kamu tinggal tutup selamanya pakai 4...Nf6! dan kamu unggul jauh dalam perkembangan!',
    successArrows: [
      { from: 'g6', to: 'h5', color: 'green' },
      { from: 'g8', to: 'f6', color: 'blue' },
    ],
    proTip:
      'Jangan pernah keluarkan Menteri terlalu cepat di awal permainan karena lawan yang paham akan mengusirnya sambil mengeluarkan semua bidaknya secara gratis!',
  },

  // ======================== BAB 3: SKAKMAT & ENDGAME ========================
  {
    id: 'back-rank-mate',
    chapter: 'endgame',
    number: 10,
    badge: 'SKAKMAT WAJIB',
    difficulty: 'Pemula',
    title: 'Skakmat Baris Belakang (Back Rank Mate)',
    shortDesc: 'Hukum Raja lawan yang terkurung di balik tembok pionnya sendiri!',
    fen: '6k1/5ppp/8/8/8/7P/2r2PP1/4R1K1 w - - 0 1',
    playerColor: 'w',
    solutionSans: ['Re8#'],
    introTitle: 'Pola Skakmat Paling Sering Terjadi di Catur!',
    simpleExplanation:
      'Lihat Raja Hitam di g8: ketiga pionnya sendiri (f7, g7, h7) justru menjadi PENJARA sehingga Raja tidak bisa naik ke baris 7! Bandingkan dengan Rajamu di g1 yang punya "lubang napas" (h3). Begitu Bentengmu turun ke baris paling belakang (baris 8), permainan langsung selesai!',
    howToSpot:
      'Lajur e kosong melompong sampai ke baris ke-8, dan tidak ada bidak Hitam yang menjaga petak e8!',
    taskPrompt:
      'Giliranmu (Putih): Akhiri permainan dalam 1 langkah dengan Skakmat Baris Belakang!',
    hintText:
      'Luncurkan Benteng e1 lurus ke e8 (Re8#) untuk SKAKMAT seketika!',
    hintArrows: [{ from: 'e1', to: 'e8', color: 'gold' }],
    successHeadline: 'SKAKMAT!! (Re8#) — Kamu Resmi Lulus Taktik Dasar!',
    successExplanation:
      'Raja Hitam tidak bisa kabur karena terhalang tembok pionnya sendiri di f7, g7, h7! Inilah alasan Grandmaster sering mendorong h3/h6 di permainan tengah untuk memberi "lubang napas" (Luft) bagi Rajanya.',
    successArrows: [
      { from: 'e8', to: 'g8', color: 'red' },
    ],
    proTip:
      'Pelajaran Endgame #1: Saat semua Benteng/Menteri masih aktif, sisihkan 1 langkah mendorong h3 (atau g3) supaya Rajamu tidak pernah mati konyol kena Back Rank Mate!',
  },
];
