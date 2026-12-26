# Panduan Lengkap MY ENGLISH WORLD

## 1. Apps Script
1. Buat Google Sheets baru, buka **Ekstensi > Apps Script**.
2. Tempel `Kode.gs` ke `Code.gs`. Lalu buat skrip baru (**+ > Skrip**) bernama `Grammar`, `Kuis`, `Akun`, `Materi`, `Tulis`, `Admin` dan tempel isi file masing-masing.
3. Jalankan berurutan: `setupDatabase`, `setupGrammar`, `setupKuis`, `setupAkun`, `setupMateri`, `setupTulis`. Izinkan akses saat diminta.
4. Catat password `guru` di **Log eksekusi** `setupAkun`.
5. **Deploy > Deployment baru > Aplikasi web**: jalankan sebagai **Saya**, akses **Siapa saja**. Salin URL `/exec`.

Sudah pernah memasang? Ganti isi file yang ada, lalu **Deploy > Kelola deployment > Edit > Versi baru**.

## 2. GitHub Pages
1. Ekstrak ZIP ke folder, misalnya `Documents\kamus`.
2. Isi URL `/exec` di `config.js`. Jika `config.js` lama sudah berisi URL, jangan ditimpa.
3. Buat repository Public `kamus`. Di folder tersebut (pastikan `dir` menampilkan `index.html`):

```
git init
git add .
git commit -m "Versi lengkap"
git branch -M main
git remote add origin https://github.com/USERNAME/kamus.git
git push -u origin main
```
Jika repository sudah ada, cukup `git add .`, `git commit -m "update"`, `git push`.

4. **Settings > Pages > Deploy from a branch > main / (root)**.

## 3. Cek di perangkat asli
- [ ] Kamus tampil, pencarian dan filter jalan, di HP dan laptop
- [ ] Suara terdengar; mikrofon Speaking diuji di HP siswa
- [ ] Siswa masuk, mengerjakan latihan, nilai muncul
- [ ] Guru masuk, melihat laporan, menambah satu kata
- [ ] Coba 5-10 perangkat bersamaan sebelum dipakai satu kelas

## 4. Cadangan
Seminggu sekali: **File > Buat salinan** pada spreadsheet. Jangan bagikan spreadsheet ke siswa.
