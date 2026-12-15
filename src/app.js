(function () {
  const S = window.Senja;
  const KOTA_DEFAULT = { nama: 'Jakarta', lat: -6.2, lon: 106.82 };
  const PRESET = {
    clear: { label: '☀️ Cerah', suhu: 32 },
    cloudy: { label: '⛅ Berawan', suhu: 27 },
    drizzle: { label: '🌦️ Gerimis', suhu: 25 },
    rain: { label: '🌧️ Hujan', suhu: 24 },
    storm: { label: '⛈️ Badai', suhu: 23 },
    fog: { label: '🌫️ Berkabut', suhu: 21 }
  };
  const IKON = { clear: '☀️', cloudy: '⛅', fog: '🌫️', drizzle: '🌦️', rain: '🌧️', storm: '⛈️' };

  const $ = (id) => document.getElementById(id);
  const rupiah = (n) => 'Rp' + n.toLocaleString('id-ID');

  function el(tag, cls, teks) {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (teks !== undefined) e.textContent = teks;
    return e;
  }

  function tampilkan(profil, lokasi, manual) {
    $('ikon-cuaca').textContent = IKON[profil.kondisi];
    $('cuaca-ringkas').textContent = S.nilaiTag[profil.kondisi].replace(/^./, (c) => c.toUpperCase()) +
      ', ' + Math.round(profil.suhu) + '°C';
    $('cuaca-lokasi').textContent = manual ? 'Pilihan manual' : lokasi;
    $('alasan').textContent = S.alasan(profil);

    const daftar = $('rekomendasi');
    daftar.replaceChildren();
    const top = S.rekomendasi(profil, 3);
    $('dino-bicara').textContent = 'Cuaca begini, cobain ' + top[0].item.nama + ' ya! ' + IKON[profil.kondisi];
    top.forEach((r, i) => {
      const kartu = el('article', 'kartu');
      kartu.append(el('span', 'nomor', '#' + (i + 1)), el('div', 'emoji', r.item.emoji),
        el('h3', '', r.item.nama), el('p', 'kategori', r.item.kategori),
        el('p', 'deskripsi', r.item.deskripsi), el('p', 'harga', rupiah(r.item.harga)));
      daftar.append(kartu);
    });
  }

  function tampilkanMenuLengkap() {
    const wadah = $('menu-lengkap');
    const grup = {};
    S.MENU.forEach((m) => { (grup[m.kategori] = grup[m.kategori] || []).push(m); });
    Object.keys(grup).forEach((k) => {
      const seksi = el('section', 'grup');
      seksi.append(el('h3', '', k));
      grup[k].forEach((m) => {
        const baris = el('div', 'baris');
        const kiri = el('div');
        kiri.append(el('strong', '', m.emoji + ' ' + m.nama), el('small', '', m.deskripsi));
        baris.append(kiri, el('span', 'harga', rupiah(m.harga)));
        seksi.append(baris);
      });
      wadah.append(seksi);
    });
  }

  async function ambilCuaca(lat, lon) {
    const url = 'https://api.open-meteo.com/v1/forecast?latitude=' + lat + '&longitude=' + lon +
      '&current=temperature_2m,weather_code&timezone=auto';
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 8000);
    try {
      const res = await fetch(url, { signal: ctrl.signal });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      const j = await res.json();
      return S.profilCuaca(S.kondisiDariKode(j.current.weather_code), j.current.temperature_2m);
    } finally { clearTimeout(timer); }
  }

  async function muatDari(lat, lon, nama) {
    $('status').textContent = 'Mengambil cuaca ' + nama + '…';
    try {
      tampilkan(await ambilCuaca(lat, lon), nama, false);
      $('status').textContent = '';
    } catch (e) {
      $('status').textContent = 'Gagal mengambil cuaca. Pilih cuaca secara manual di bawah.';
      tampilkan(S.profilCuaca('cloudy', 27), '', true);
    }
  }

  function lokasiku() {
    if (!navigator.geolocation) { $('status').textContent = 'Peramban tidak mendukung lokasi.'; return; }
    $('status').textContent = 'Meminta izin lokasi…';
    navigator.geolocation.getCurrentPosition(
      (p) => muatDari(p.coords.latitude, p.coords.longitude, 'lokasimu'),
      () => { $('status').textContent = 'Izin lokasi ditolak. Memakai ' + KOTA_DEFAULT.nama + '.';
        muatDari(KOTA_DEFAULT.lat, KOTA_DEFAULT.lon, KOTA_DEFAULT.nama); },
      { timeout: 8000 });
  }

  function init() {
    const manual = $('manual');
    Object.keys(PRESET).forEach((k) => {
      const b = el('button', 'chip', PRESET[k].label);
      b.type = 'button';
      b.addEventListener('click', () => {
        $('status').textContent = '';
        tampilkan(S.profilCuaca(k, PRESET[k].suhu), '', true);
      });
      manual.append(b);
    });
    $('btn-lokasi').addEventListener('click', lokasiku);
    tampilkanMenuLengkap();
    muatDari(KOTA_DEFAULT.lat, KOTA_DEFAULT.lon, KOTA_DEFAULT.nama);
  }

  init();
})();
