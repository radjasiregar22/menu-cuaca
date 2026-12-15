const assert = require('node:assert/strict');
const S = require('../src/menu.js');

const nama = (k, c) => S.rekomendasi(S.profilCuaca(k, c), 3).map((r) => r.item.id);

// selalu 3 menu, unik
['clear', 'cloudy', 'fog', 'drizzle', 'rain', 'storm'].forEach((k) => {
  [20, 25, 29, 34].forEach((c) => {
    const ids = nama(k, c);
    assert.equal(ids.length, 3);
    assert.equal(new Set(ids).size, 3);
  });
});

// cerah & panas -> menu dingin, bukan menu panas berat
const panas = nama('clear', 34);
assert.ok(!panas.includes('cokelat-panas') && !panas.includes('mocha'), 'panas: ' + panas);
// hujan & dingin -> menu hangat
const hujan = nama('rain', 23);
assert.ok(hujan.some((id) => ['cokelat-panas', 'teh-jahe', 'pisang-goreng', 'mocha'].includes(id)), 'hujan: ' + hujan);
// variasi kategori: tidak semua sama
const kat = (ids) => new Set(ids.map((id) => S.MENU.find((m) => m.id === id).kategori)).size;
assert.ok(kat(panas) >= 2 && kat(hujan) >= 2);
// kode WMO
assert.equal(S.kondisiDariKode(0), 'clear');
assert.equal(S.kondisiDariKode(61), 'rain');
assert.equal(S.kondisiDariKode(95), 'storm');
console.log('OK', { panas, hujan });
