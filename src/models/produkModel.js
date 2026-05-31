const { dapatkanKolamKoneksi } = require('../config/database');

const petakanProduk = (barisProduk) => ({
  id: barisProduk.id,
  nama: barisProduk.name,
  harga: barisProduk.price,
  stok: barisProduk.stock,
  kategori: barisProduk.category
});

const ambilSemuaProduk = async () => {
  const kolamKoneksi = dapatkanKolamKoneksi();
  const [baris] = await kolamKoneksi.execute(
    'SELECT id, name, price, stock, category FROM produk ORDER BY id ASC'
  );

  return baris.map(petakanProduk);
};

const tambahProduk = async (nama, harga, stok, kategori) => {
  const kolamKoneksi = dapatkanKolamKoneksi();
  const [hasil] = await kolamKoneksi.execute(
    'INSERT INTO produk (name, price, stock, category) VALUES (?, ?, ?, ?)',
    [nama, harga, stok, kategori]
  );

  return {
    id: hasil.insertId,
    nama,
    harga,
    stok,
    kategori
  };
};

const ubahProduk = async (id, harga, stok) => {
  const kolamKoneksi = dapatkanKolamKoneksi();
  const bagian = [];
  const nilai = [];

  if (harga !== undefined) {
    bagian.push('price = ?');
    nilai.push(harga);
  }

  if (stok !== undefined) {
    bagian.push('stock = ?');
    nilai.push(stok);
  }

  if (bagian.length === 0) {
    return 0;
  }

  nilai.push(id);

  const [hasil] = await kolamKoneksi.execute(
    `UPDATE produk SET ${bagian.join(', ')} WHERE id = ?`,
    nilai
  );

  return hasil.affectedRows;
};

const hapusProduk = async (id) => {
  const kolamKoneksi = dapatkanKolamKoneksi();
  const [hasil] = await kolamKoneksi.execute(
    'DELETE FROM produk WHERE id = ?',
    [id]
  );

  return hasil.affectedRows;
};

module.exports = {
  ambilSemuaProduk,
  tambahProduk,
  ubahProduk,
  hapusProduk
};
