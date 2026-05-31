const konektorMysql = require('mysql2/promise');

const proses = process;
const namaDatabase = proses.env.DB_NAME || 'db_produk';

const konfigurasiDasar = {
  host: proses.env.DB_HOST || 'localhost',
  user: proses.env.DB_USER || 'root',
  password: proses.env.DB_PASSWORD || '',
  port: proses.env.DB_PORT ? Number(proses.env.DB_PORT) : 3306
};

let kolamKoneksi = null;

const dapatkanKolamKoneksi = () => {
  if (!kolamKoneksi) {
    kolamKoneksi = konektorMysql.createPool({
      ...konfigurasiDasar,
      database: namaDatabase,
      waitForConnections: true,
      connectionLimit: 10,
      queueLimit: 0
    });
  }

  return kolamKoneksi;
};

const inisialisasiDatabase = async () => {
  const koneksiSementara = await konektorMysql.createConnection(konfigurasiDasar);

  await koneksiSementara.execute(
    `CREATE DATABASE IF NOT EXISTS \`${namaDatabase}\``
  );
  await koneksiSementara.end();

  const kolam = dapatkanKolamKoneksi();

  await kolam.execute(
    'CREATE TABLE IF NOT EXISTS produk ('
      + 'id INT AUTO_INCREMENT PRIMARY KEY, '
      + 'name TEXT NOT NULL, '
      + 'price INT NOT NULL, '
      + 'stock INT NOT NULL, '
      + 'category TEXT NOT NULL'
      + ')'
  );

  return kolam;
};

module.exports = {
  inisialisasiDatabase,
  dapatkanKolamKoneksi
};
