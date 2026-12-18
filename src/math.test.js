const { test } = require('node:test');
const assert = require('node:assert');

const { tambah, kurang } = require('./math');

test('penjumlahan dua angka', (t) => {
  assert.strictEqual(tambah(5, 3), 8);
});

test('pengurangan dua angka', (t) => {
  assert.strictEqual(kurang(10, 4), 6);
});
test('penjumlahan angka negatif', (t) => {
  assert.strictEqual(tambah(-5, 3), -2);
});