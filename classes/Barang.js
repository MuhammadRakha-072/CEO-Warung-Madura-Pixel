class Barang {
  jumlahBeli() { return 1; }
}

class Makanan extends Barang {
  jumlahBeli() { return Math.ceil(Math.random() * 3); } // 1-3
}

class Minuman extends Barang {
  jumlahBeli() { return Math.ceil(Math.random() * 2); } // 1-2
}

class Sembako extends Barang {} // selalu 1

const daftarJenis = { makanan: Makanan, minuman: Minuman, sembako: Sembako };

module.exports = (jenis) => new daftarJenis[jenis]();