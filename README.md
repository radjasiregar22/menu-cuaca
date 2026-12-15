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

Belum ada deploy. Ganti data di `src/menu.js` dengan menu asli kapan saja.
