const ekspres = require('express');
const pengendaliProduk = require('../controllers/produkController');

const ruteProduk = ekspres.Router();

ruteProduk.get('/', pengendaliProduk.daftarProduk);
ruteProduk.post('/', pengendaliProduk.tambahProduk);
ruteProduk.put('/:id', pengendaliProduk.ubahProduk);
ruteProduk.delete('/:id', pengendaliProduk.hapusProduk);

module.exports = ruteProduk;
