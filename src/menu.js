// Data menu DUMMY Kedai Kopi Senja. Nama, harga, dan deskripsi hanya contoh.
// fit = seberapa cocok menu untuk kondisi tertentu (0-3). Tag yang tidak ada dianggap 0.
(function (root) {
  const MENU = [
    { id: 'espresso', nama: 'Espresso Senja', kategori: 'Kopi Panas', harga: 18000, emoji: '☕',
      deskripsi: 'Espresso pekat dari biji blend rumah, karamel dan cokelat gelap.',
      fit: { cool: 2, rain: 1, cloudy: 1, fog: 2 } },
    { id: 'kopi-susu-gula-aren', nama: 'Kopi Susu Gula Aren', kategori: 'Kopi Dingin', harga: 24000, emoji: '🧋',
      deskripsi: 'Kopi susu dingin dengan gula aren, menu andalan kedai.',
      fit: { rain: -2, storm: -2, drizzle: -1, hot: 2, warm: 3, mild: 2, clear: 2, cloudy: 1 } },
    { id: 'latte-hangat', nama: 'Cafe Latte Hangat', kategori: 'Kopi Panas', harga: 26000, emoji: '☕',
      deskripsi: 'Espresso dengan susu steam yang lembut dan manis alami.',
      fit: { cool: 2, mild: 2, cloudy: 2, drizzle: 2, fog: 1 } },
    { id: 'cold-brew', nama: 'Cold Brew Jeruk Bali', kategori: 'Kopi Dingin', harga: 28000, emoji: '🍊',
      deskripsi: 'Seduh dingin 18 jam dengan sentuhan jeruk bali yang segar.',
      fit: { rain: -2, storm: -2, drizzle: -1, hot: 3, warm: 2, clear: 3 } },
    { id: 'es-americano', nama: 'Es Americano Lemon', kategori: 'Kopi Dingin', harga: 22000, emoji: '🍋',
      deskripsi: 'Americano dingin dengan irisan lemon, ringan dan menyegarkan.',
      fit: { rain: -2, storm: -2, drizzle: -1, hot: 3, warm: 2, clear: 2 } },
    { id: 'cappuccino', nama: 'Cappuccino Kayu Manis', kategori: 'Kopi Panas', harga: 26000, emoji: '☕',
      deskripsi: 'Cappuccino dengan busa tebal dan taburan kayu manis.',
      fit: { cool: 2, rain: 2, drizzle: 2, cloudy: 1 } },
    { id: 'mocha', nama: 'Mocha Caramel Panas', kategori: 'Kopi Panas', harga: 30000, emoji: '🍫',
      deskripsi: 'Espresso, cokelat, dan saus karamel dengan susu hangat.',
      fit: { cool: 3, rain: 2, storm: 2, fog: 2 } },
    { id: 'cokelat-panas', nama: 'Cokelat Panas Tebal', kategori: 'Non-Kopi', harga: 27000, emoji: '🍫',
      deskripsi: 'Cokelat belgia leleh dengan susu, pas untuk cuaca dingin.',
      fit: { cool: 3, rain: 3, storm: 3, fog: 2, drizzle: 2 } },
    { id: 'teh-jahe', nama: 'Wedang Jahe Serai', kategori: 'Non-Kopi', harga: 20000, emoji: '🫚',
      deskripsi: 'Jahe, serai, dan gula batu. Menghangatkan badan saat hujan.',
      fit: { rain: 3, storm: 3, cool: 2, drizzle: 2, fog: 2 } },
    { id: 'matcha-latte', nama: 'Matcha Latte', kategori: 'Non-Kopi', harga: 28000, emoji: '🍵',
      deskripsi: 'Matcha premium dengan susu, bisa panas atau dingin.',
      fit: { mild: 2, cloudy: 2, warm: 1, cool: 1 } },
    { id: 'es-teh-lemon', nama: 'Es Teh Lemon Mint', kategori: 'Non-Kopi', harga: 18000, emoji: '🍹',
      deskripsi: 'Teh hitam dingin, lemon, dan daun mint segar.',
      fit: { rain: -2, storm: -2, drizzle: -1, hot: 3, warm: 2, clear: 2 } },
    { id: 'smoothie-mangga', nama: 'Smoothie Mangga Yoghurt', kategori: 'Non-Kopi', harga: 26000, emoji: '🥭',
      deskripsi: 'Mangga matang dan yoghurt, manis segar tanpa kopi.',
      fit: { rain: -2, storm: -2, drizzle: -1, hot: 3, warm: 2, clear: 2 } },
    { id: 'croissant', nama: 'Croissant Mentega', kategori: 'Makanan', harga: 22000, emoji: '🥐',
      deskripsi: 'Croissant renyah berlapis, dipanggang tiap pagi.',
      fit: { mild: 2, cloudy: 2, cool: 1, fog: 1 } },
    { id: 'pisang-goreng', nama: 'Pisang Goreng Keju', kategori: 'Makanan', harga: 20000, emoji: '🍌',
      deskripsi: 'Pisang goreng hangat dengan keju dan susu kental manis.',
      fit: { rain: 3, drizzle: 3, storm: 2, cool: 2 } },
    { id: 'roti-bakar', nama: 'Roti Bakar Cokelat Keju', kategori: 'Makanan', harga: 21000, emoji: '🍞',
      deskripsi: 'Roti tebal bakar dengan cokelat dan keju parut.',
      fit: { rain: 2, drizzle: 2, cool: 2, cloudy: 1, fog: 1 } },
    { id: 'affogato', nama: 'Affogato Vanila', kategori: 'Dessert', harga: 29000, emoji: '🍨',
      deskripsi: 'Es krim vanila disiram espresso panas. Pahit, manis, dingin.',
      fit: { rain: -2, storm: -2, drizzle: -1, hot: 2, warm: 3, clear: 2, mild: 1 } }
  ];

  const nilaiTag = { hot: 'panas terik', warm: 'hangat', mild: 'sejuk', cool: 'dingin',
    clear: 'cerah', cloudy: 'berawan', fog: 'berkabut', drizzle: 'gerimis', rain: 'hujan', storm: 'badai' };

  // Kode cuaca WMO (Open-Meteo) -> kondisi
  function kondisiDariKode(kode) {
    if (kode === 0 || kode === 1) return 'clear';
    if (kode === 2 || kode === 3) return 'cloudy';
    if (kode === 45 || kode === 48) return 'fog';
    if (kode >= 51 && kode <= 57) return 'drizzle';
    if ((kode >= 61 && kode <= 67) || (kode >= 80 && kode <= 82)) return 'rain';
    if (kode >= 95) return 'storm';
    return 'cloudy';
  }

  function bandSuhu(c) {
    if (c >= 32) return 'hot';
    if (c >= 27) return 'warm';
    if (c >= 23) return 'mild';
    return 'cool';
  }

  function profilCuaca(kondisi, suhu) {
    return { kondisi, suhu, tags: [kondisi, bandSuhu(suhu)] };
  }

  function skor(item, tags) {
    return tags.reduce((s, t) => s + (item.fit[t] || 0), 0);
  }

  // Ambil n menu teratas. Kategori yang sama dikenai penalti agar 3 rekomendasi bervariasi.
  function rekomendasi(profil, n, menu) {
    n = n || 3;
    const sisa = (menu || MENU).map((m) => ({ item: m, dasar: skor(m, profil.tags) }));
    const hasil = [];
    const kategoriDipakai = {};
    while (hasil.length < n && sisa.length) {
      let terbaik = -1, nilaiTerbaik = -Infinity;
      sisa.forEach((s, i) => {
        const nilai = s.dasar - (kategoriDipakai[s.item.kategori] || 0) * 2;
        if (nilai > nilaiTerbaik) { nilaiTerbaik = nilai; terbaik = i; }
      });
      const [dipilih] = sisa.splice(terbaik, 1);
      kategoriDipakai[dipilih.item.kategori] = (kategoriDipakai[dipilih.item.kategori] || 0) + 1;
      hasil.push({ item: dipilih.item, skor: dipilih.dasar });
    }
    return hasil;
  }

  function alasan(profil) {
    return 'Cuaca ' + nilaiTag[profil.kondisi] + ' dan terasa ' + nilaiTag[bandSuhu(profil.suhu)] +
      ' (' + Math.round(profil.suhu) + '°C).';
  }

  const api = { MENU, kondisiDariKode, bandSuhu, profilCuaca, rekomendasi, alasan, nilaiTag };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.Senja = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);
