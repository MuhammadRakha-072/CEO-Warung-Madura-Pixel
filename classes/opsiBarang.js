module.exports = [
  { nama: 'Telur',     jenis: 'sembako', hargaBeli: 15000,  hargaJual: 21000, level: 2, hargaUnlock: 200000, syarat: { barang: 'Mie Instan',  terjual: 50 } },
  { nama: 'Beras',     jenis: 'sembako', hargaBeli: 13000, hargaJual: 20000, level: 3, hargaUnlock: 300000, syarat: { barang: 'Telur',  terjual: 50 } },
  { nama: 'Keripik',   jenis: 'makanan', hargaBeli: 1500,  hargaJual: 3000,  level: 2, hargaUnlock: 100000, syarat: { barang: 'Tepung',      terjual: 50 } },
  { nama: 'Roti',      jenis: 'makanan', hargaBeli: 6000,  hargaJual: 11000,  level: 3, hargaUnlock: 250000, syarat: { barang: 'Keripik',      terjual: 50 } },
  { nama: 'Teh Botol', jenis: 'minuman', hargaBeli: 3000,  hargaJual: 5000,  level: 2, hargaUnlock: 150000, syarat: { barang: 'Air Mineral', terjual: 50 } },
  { nama: 'Susu',      jenis: 'minuman', hargaBeli: 10000,  hargaJual: 18000,  level: 3, hargaUnlock: 350000, syarat: { barang: 'Teh Botol', terjual: 50 } },
];