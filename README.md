# ♛ Tutorial Gambit — Grandmaster Gambit Academy

Aplikasi web interaktif untuk belajar **26 Gambit & Trap Catur** (Putih & Hitam), lengkap dengan **Pelatih Konter Grandmaster**, **Penasihat Strategi**, **Sekolah Pin & Taktik**, **Mode Bebas Atur Semua Bidak**, dan **Suara Pelatih Cowok Bahasa Indonesia**.

Dirancang responsif untuk **Desktop, Tablet, dan HP Android/iPhone** (bisa di-*Add to Home Screen* dan diakses 24/7 lewat **GitHub Pages** bahkan saat laptop mati!).

## Fitur Utama
- **Main & Konter GM:** Main bebas melawan Pelatih Grandmaster (Engine 0x88 + PeSTO Web Worker) dengan Detektor Gambit real-time, Eval Bar, evaluasi setiap langkah, dan Pelindung Blunder.
- **Peragakan 26 Gambit & Trap:** Termasuk Queen's Gambit, King's Gambit, Alien Gambit, Magnus Gambit, Halloween Gambit, Italian Gambit, London System Gambit, Englund/Engeland Trap, Blackburne Shilling, Tennison ICBM, Traxler, Legal's Mate, Benko, Stafford, Budapest, Marshall Attack, Fishing Pole, dll.
- **Atur Semua Bidak (Sandbox 2-Sisi):** Bebas menggerakkan bidak Putih DAN Hitam di dalam mode Peragaan & Latihan untuk mencoba variasi gerakan baru.
- **Penasihat Strategi ("Musuh Mulai Begini → Pakai Apa?"):** 10 skenario pembukaan musuh populer + papan eksperimen bebas 2-sisi + **3 Langkah Terkuat GM Real-Time**.
- **Sekolah Pin & Taktik:** 10 pelajaran interaktif (Pin Mutlak, Pin Relatif, Fork Kuda, Skewer, Discovered Attack, Singkirkan Penjaga, Gambit, Anti-Jebakan, Skakmat) dengan progress tersimpan.
- **Suara Pelatih Cowok Natural:** Menggunakan Microsoft Neural Male Indonesia (`id-ID-ArdiNeural`) saat dijalankan lokal dan otomatis memakai suara Bahasa Indonesia perangkat saat diakses dari GitHub Pages / Android.

## Cara Menjalankan Secara Lokal
```bash
npm install
npm run dev
```
Lalu buka `http://127.0.0.1:5173/`.

## Deploy Otomatis ke GitHub Pages
Repository ini sudah menyertakan `.github/workflows/deploy.yml`. Setelah di-push ke branch `main` di GitHub, cukup aktifkan **Settings → Pages → Source: GitHub Actions**, dan web langsung bisa diakses dari HP Android kapan saja meski laptop mati!
