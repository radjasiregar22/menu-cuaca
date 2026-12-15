# Kedai Kopi Senja – Menu Sesuai Cuaca

Aplikasi web statis (HTML/CSS/JS biasa, tanpa build) yang menampilkan **3 rekomendasi menu** sesuai cuaca.

## Menjalankan lokal
Buka `index.html` di peramban, atau jalankan `python3 -m http.server` lalu buka http://localhost:8000.

## Cara kerja
- Cuaca diambil dari [Open-Meteo](https://open-meteo.com/) (tanpa API key). Bawaan: Jakarta; tombol "Pakai lokasiku" memakai geolokasi.
- Jika gagal/offline, pilih cuaca manual lewat tombol di halaman.
- Tiap menu punya nilai kecocokan per kondisi (cerah, berawan, berkabut, gerimis, hujan, badai) dan per suhu (panas, hangat, sejuk, dingin). Tiga skor tertinggi dipilih, dengan penalti agar kategori tidak seragam.

## Struktur
- `src/menu.js` – data menu **dummy** + logika rekomendasi
- `src/app.js`, `src/style.css`, `index.html` – tampilan
- `test/rekomendasi.test.js` – tes logika: `node test/rekomendasi.test.js`

## Deploy ke Cloudflare Pages
Situs ini statis dan tidak butuh build. Pengaturan di dashboard Cloudflare (Workers & Pages → Create → Pages → Connect to Git):

| Pengaturan | Nilai |
|---|---|
| Production branch | `main` |
| Framework preset | None |
| Build command | *(kosongkan)* |
| Build output directory | `/` |

- `_headers` di root ikut dibaca Cloudflare Pages: menambah header keamanan dasar, mengizinkan geolokasi hanya dari situs sendiri, dan membatasi cache `src/*` selama 5 menit.
- Karena output direktori adalah root repo, file seperti `README.md` dan `test/` ikut terpublikasi. Tidak ada rahasia di dalamnya, tapi bisa dipindah ke folder `public/` nanti kalau mau lebih rapi.
- Setelah tersambung, setiap push ke `main` akan ter-deploy otomatis, dan push ke branch lain menghasilkan URL preview.
- API cuaca Open-Meteo dipanggil langsung dari browser pengunjung, jadi tidak perlu variabel lingkungan atau secret.

Ganti data di `src/menu.js` dengan menu asli kapan saja.
