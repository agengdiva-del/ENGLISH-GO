# EnglishGo — Aplikasi Belajar Bahasa Inggris

Aplikasi belajar bahasa Inggris interaktif lengkap dengan kosakata harian, kuis 6 keterampilan, latihan speaking, pelacakan progres harian, logo aplikasi, dukungan PWA (bisa di-install offline), serta konfigurasi otomatis **GitHub Actions** untuk langsung menjadi **APK Android**.

## Cara Membuat APK di GitHub

1. **Push / Sync** project ini ke repository GitHub Anda (branch `main` atau `master`).
2. Buka repository di GitHub, lalu klik tab **Actions**.
3. Workflow **Build EnglishGo Android APK** akan otomatis berjalan (atau klik tombol **Run workflow** secara manual).
4. Setelah selesai (~3–5 menit), buka hasil run tersebut dan scroll ke bagian **Artifacts**.
5. Klik **EnglishGo-APK** untuk mengunduh file `EnglishGo.apk`, lalu install langsung di HP Android Anda.

## Catatan Fitur AI di APK (Opsional)

Secara default di dalam APK standalone, seluruh modul berikut berjalan **100% offline langsung di HP**:
- Kosakata Harian (flashcard, bookmark, audio pengucapan Web Speech API)
- Kuis Interaktif (Vocabulary, Grammar, Listening, Reading, Writing)
- Pelacakan Progres Harian, Grafik Mingguan, Streak, Daily Challenge & Leaderboard
- Latihan Pelafalan (*Pronunciation*) & Panduan Role Play

Jika ingin menghubungkan fitur AI Buddy & AI Writing Coach di dalam APK ke server live Anda, cukup tambahkan **Repository Variable** di GitHub (`Settings > Secrets and variables > Actions > Variables`):
- Name: `VITE_API_BASE_URL`
- Value: URL backend Anda (mis. `https://nama-app-anda.run.app`)

Lalu jalankan ulang workflow **Build EnglishGo Android APK**.
