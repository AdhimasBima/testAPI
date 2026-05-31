const pengaturLingkungan = require('dotenv');

pengaturLingkungan.config();

const aplikasi = require('./app');
const { inisialisasiDatabase } = require('./config/database');

const proses = process;
const nomorPort = proses.env.PORT ? Number(proses.env.PORT) : 3000;

const mulaiServer = async () => {
  try {
    await inisialisasiDatabase();

    aplikasi.listen(nomorPort, () => {
      console.log(`Server berjalan di port ${nomorPort}`);
    });
  } catch (galat) {
    console.error('Gagal menyiapkan database:', galat.message);
    process.exit(1);
  }
};

mulaiServer();
