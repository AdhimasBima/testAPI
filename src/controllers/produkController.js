const modelProduk = require('../models/produkModel');
const { buatRespon } = require('../utils/respon');

const validasiString = (nilai) => typeof nilai === 'string' && nilai.trim().length > 0;
const validasiBilanganBulat = (nilai) => Number.isInteger(nilai);

const daftarProduk = async (permintaan, respon, lanjut) => {
  try {
    const dataProduk = await modelProduk.ambilSemuaProduk();

    return respon
      .status(200)
      .json(buatRespon(true, 'Data produk berhasil diambil', dataProduk));
  } catch (galat) {
    return lanjut(galat);
  }
};

const tambahProduk = async (permintaan, respon, lanjut) => {
  try {
    const { nama, harga, stok, kategori } = permintaan.body;

    if (!validasiString(nama)) {
      return respon
        .status(400)
        .json(buatRespon(false, 'Nama produk wajib diisi', null));
    }

    if (!validasiBilanganBulat(harga) || harga <= 0) {
      return respon
        .status(400)
        .json(buatRespon(false, 'Harga harus berupa angka bulat lebih dari 0', null));
    }

    if (!validasiBilanganBulat(stok) || stok < 0) {
      return respon
        .status(400)
        .json(buatRespon(false, 'Stok harus berupa angka bulat 0 atau lebih', null));
    }

    if (!validasiString(kategori)) {
      return respon
        .status(400)
        .json(buatRespon(false, 'Kategori wajib diisi', null));
    }

    const dataBaru = await modelProduk.tambahProduk(
      nama.trim(),
      harga,
      stok,
      kategori.trim()
    );

    return respon
      .status(201)
      .json(buatRespon(true, 'Produk berhasil ditambahkan', dataBaru));
  } catch (galat) {
    return lanjut(galat);
  }
};

const ubahProduk = async (permintaan, respon, lanjut) => {
  try {
    const id = Number(permintaan.params.id);

    if (!validasiBilanganBulat(id) || id <= 0) {
      return respon
        .status(400)
        .json(buatRespon(false, 'ID produk tidak valid', null));
    }

    const { harga, stok } = permintaan.body;

    if (harga === undefined && stok === undefined) {
      return respon
        .status(400)
        .json(buatRespon(false, 'Harga atau stok wajib diisi', null));
    }

    if (harga !== undefined && (!validasiBilanganBulat(harga) || harga <= 0)) {
      return respon
        .status(400)
        .json(buatRespon(false, 'Harga harus berupa angka bulat lebih dari 0', null));
    }

    if (stok !== undefined && (!validasiBilanganBulat(stok) || stok < 0)) {
      return respon
        .status(400)
        .json(buatRespon(false, 'Stok harus berupa angka bulat 0 atau lebih', null));
    }

    const jumlahDiubah = await modelProduk.ubahProduk(id, harga, stok);

    if (jumlahDiubah === 0) {
      return respon
        .status(404)
        .json(buatRespon(false, 'Produk tidak ditemukan', null));
    }

    const dataPerubahan = { id };

    if (harga !== undefined) {
      dataPerubahan.harga = harga;
    }

    if (stok !== undefined) {
      dataPerubahan.stok = stok;
    }

    return respon
      .status(200)
      .json(buatRespon(true, 'Produk berhasil diperbarui', dataPerubahan));
  } catch (galat) {
    return lanjut(galat);
  }
};

const hapusProduk = async (permintaan, respon, lanjut) => {
  try {
    const id = Number(permintaan.params.id);

    if (!validasiBilanganBulat(id) || id <= 0) {
      return respon
        .status(400)
        .json(buatRespon(false, 'ID produk tidak valid', null));
    }

    const jumlahDihapus = await modelProduk.hapusProduk(id);

    if (jumlahDihapus === 0) {
      return respon
        .status(404)
        .json(buatRespon(false, 'Produk tidak ditemukan', null));
    }

    return respon
      .status(200)
      .json(buatRespon(true, 'Produk berhasil dihapus', { id }));
  } catch (galat) {
    return lanjut(galat);
  }
};

module.exports = {
  daftarProduk,
  tambahProduk,
  ubahProduk,
  hapusProduk
};
