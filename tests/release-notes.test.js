
const test = require('node:test');
const assert = require('node:assert/strict');

const { ringkasCatatan } = require('../src/main/release-notes');

test('HTML paragraf dibersihkan menjadi teks biasa', () => {
  assert.equal(
    ringkasCatatan('<p>Rilis versi 1.3.7.</p>'),
    'Rilis versi 1.3.7.'
  );
});

test('baris baru dan daftar tetap terbaca', () => {
  assert.equal(
    ringkasCatatan('<p>Fitur baru</p><ul><li>Perbaikan A</li><li>Perbaikan B</li></ul>'),
    'Fitur baru\n\n- Perbaikan A\n- Perbaikan B'
  );
});

test('entitas HTML dikonversi menjadi karakter normal', () => {
  assert.equal(
    ringkasCatatan('A &amp; B &quot;C&quot; &nbsp;D'),
    'A & B "C"  D'
  );
});

test('catatan berbentuk array dapat diproses', () => {
  assert.equal(
    ringkasCatatan([{ note: '<p>Perbaikan sistem</p>' }, { note: 'Fitur tambahan' }]),
    'Perbaikan sistem\n\nFitur tambahan'
  );
});

test('catatan kosong menghasilkan teks kosong', () => {
  assert.equal(ringkasCatatan(null), '');
  assert.equal(ringkasCatatan([]), '');
});

test('catatan dibatasi maksimal 4000 karakter', () => {
  assert.equal(ringkasCatatan('A'.repeat(5000)).length, 4000);
});
