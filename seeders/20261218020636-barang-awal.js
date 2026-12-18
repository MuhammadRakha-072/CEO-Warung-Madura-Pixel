'use strict';

module.exports = {
  async up(queryInterface) {
    const waktu = { createdAt: new Date(), updatedAt: new Date() };
    await queryInterface.bulkInsert('Items', [
      { nama: 'Mie Instan', jenis: 'makanan', stok: 5, kapasitas: 10, hargaBeli: 3000, hargaJual: 5000, ...waktu },
      { nama: 'Permen', jenis: 'makanan', stok: 10, kapasitas: 20, hargaBeli: 300, hargaJual: 500, ...waktu },
      { nama: 'Air Mineral', jenis: 'minuman', stok: 5, kapasitas: 15, hargaBeli: 2000, hargaJual: 3000, ...waktu },
      { nama: 'Tepung', jenis: 'sembako', stok: 5, kapasitas: 10, hargaBeli: 4000, hargaJual: 7000, ...waktu },
    ]);
  },

  async down(queryInterface) {
    await queryInterface.bulkDelete('Items', null, {});
  },
};