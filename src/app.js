const ekspres = require('express');
const ruteProduk = require('./routes/produkRute');
const { buatRespon } = require('./utils/respon');

const aplikasi = ekspres();

aplikasi.use(ekspres.json());

aplikasi.use('/api/products', ruteProduk);

aplikasi.use((permintaan, respon) => {
  respon.status(404).json(buatRespon(false, 'Endpoint tidak ditemukan', null));
});

aplikasi.use((galat, permintaan, respon, lanjut) => {
  console.error(galat);
  respon.status(500).json(buatRespon(false, 'Terjadi kesalahan pada server', null));
});

module.exports = aplikasi;
