const { Op } = require('sequelize');
const db = require('../models');
const buatBarang = require('./Barang');
const opsiBarang = require('./opsiBarang');

const tunggu = (ms) => new Promise((selesai) => setTimeout(selesai, ms));

class Warung {
    constructor() {
    this.detik = 0;
    this.modalAwal = 50000;
    this.timer = null;
    this.hari = 1;
    this.durasi = 120; // detik per hari
    this.selesai = false;
    this.awalHari = null;
  }

    mulai() {
    if (this.timer) return;
    if (this.selesai) this.hari++; // lanjut ke hari berikutnya
    this.selesai = false;
    this.detik = 0;
    this.awalHari = new Date();
    this.timer = setInterval(() => {
      this.detik++;
      this.pembeliDatang().catch(console.error);
      if (this.detik >= this.durasi) this.selesaiHari();
    }, 1000);
  }

  selesaiHari() {
    clearInterval(this.timer);
    this.timer = null;
    this.selesai = true;
  }

  sisaWaktu() {
    return Math.max(0, this.durasi - this.detik);
  }

  waktuHari() {
    if (this.selesai) return { id: 'malam', label: 'MALAM' };
    if (this.detik < 30) return { id: 'pagi', label: 'PAGI' };
    if (this.detik < 60) return { id: 'siang', label: 'SIANG' };
    if (this.detik < 90) return { id: 'sore', label: 'SORE' };
    return { id: 'malam', label: 'MALAM' };
  }

    diskonAktif() {
    return this.detik % 30 >= 20; // 10 detik terakhir tiap siklus 30 detik
  }

  hargaBeliSekarang(item, diskon = this.diskonAktif()) {
    return diskon ? Math.round(item.hargaBeli * 0.7) : item.hargaBeli;
  }

  hargaUpgrade(diskon = this.diskonAktif()) {
    return diskon ? 7000 : 10000;
  }

  hargaUnlock(o, diskon = this.diskonAktif()) {
    return diskon ? Math.round(o.hargaUnlock * 0.7) : o.hargaUnlock;
  }

  async upgrade(itemId) {
    await tunggu(2000); // loading upgrade

    const item = await db.Item.findByPk(itemId);
    if (!item) return 'Barang tidak ditemukan.';

    const harga = this.hargaUpgrade();
    if (harga > (await this.hitungUang())) return 'Uang tidak cukup.';

    await item.increment('kapasitas', { by: 5 });
    await db.Transaksi.create({ tipe: 'upgrade', jumlah: 5, total: harga, ItemId: item.id });
    return 'Kapasitas ' + item.nama + ' naik +5.';
  }

  async terjual(nama) {
    const item = await db.Item.findOne({ where: { nama } });
    if (!item) return 0;
    const jual = await db.Transaksi.findAll({ where: { ItemId: item.id, tipe: 'jual' } });
    return jual.reduce((n, t) => n + t.jumlah, 0);
  }

  async daftarTerkunci() {
    const items = await db.Item.findAll();
    const ada = items.map((i) => i.nama);
    const hasil = [];
    for (const o of opsiBarang) {
      if (ada.includes(o.nama)) continue;
      const terjual = await this.terjual(o.syarat.barang);
      hasil.push({ ...o, terjual, terpenuhi: terjual >= o.syarat.terjual });
    }
    return hasil;
  }

  async bukaBarang(nama) {
    await tunggu(2000); // loading
    const o = opsiBarang.find((x) => x.nama === nama);
    if (!o) return 'Barang tidak tersedia.';

    const ada = await db.Item.findOne({ where: { nama } });
    if (ada) return nama + ' sudah dibuka.';

    const terjual = await this.terjual(o.syarat.barang);
    if (terjual < o.syarat.terjual) {
      return 'Syarat belum terpenuhi: ' + o.syarat.barang + ' terjual ' + terjual + '/' + o.syarat.terjual + '.';
    }

    const harga = this.hargaUnlock(o);
    if (harga > (await this.hitungUang())) return 'Uang tidak cukup.';

    const item = await db.Item.create({
      nama: o.nama, jenis: o.jenis, stok: 0, kapasitas: 20,
      hargaBeli: o.hargaBeli, hargaJual: o.hargaJual,
    });
    await db.Transaksi.create({ tipe: 'unlock', jumlah: 1, total: harga, ItemId: item.id });
    return nama + ' dibuka! Beli stoknya di Agen.';
  }

    async ubahHarga(itemId, harga) {
    harga = parseInt(harga);
    if (!harga || harga < 1) return 'Harga jual harus lebih dari 0.';

    const item = await db.Item.findByPk(itemId);
    if (!item) return 'Barang tidak ditemukan.';

    item.hargaJual = harga;
    await item.save();
    if (harga < item.hargaBeli) return 'Harga disimpan, tapi RUGI karena di bawah harga beli!';
    return 'Harga jual ' + item.nama + ' menjadi Rp' + harga + '.';
  }

  async hapusBarang(itemId) {
    const item = await db.Item.findByPk(itemId);
    if (!item) return 'Barang tidak ditemukan.';
    await item.destroy();
    return item.nama + ' dihapus dari warung.';
  }

  async laporanHari() {
    let transaksi = [];
    if (this.awalHari) {
      transaksi = await db.Transaksi.findAll({
        where: { createdAt: { [Op.gte]: this.awalHari } },
      });
    }

    const items = await db.Item.findAll();
    const nama = {};
    items.forEach((i) => { nama[i.id] = i.nama; });

    const total = { jual: 0, restock: 0, upgrade: 0, unlock: 0 };
    const terjual = {};
    transaksi.forEach((t) => {
      total[t.tipe] = (total[t.tipe] || 0) + t.total;
      if (t.tipe === 'jual') {
        const n = nama[t.ItemId] || 'Barang dihapus';
        terjual[n] = (terjual[n] || 0) + t.jumlah;
      }
    });

    const pengeluaran = total.restock + total.upgrade + total.unlock;
    return {
      hari: this.hari,
      total,
      pengeluaran,
      laba: total.jual - pengeluaran,
      terjual,
      uang: await this.hitungUang(),
    };
  }

  async hitungUang() {
    const semua = await db.Transaksi.findAll();
    let uang = this.modalAwal;
    semua.forEach((t) => {
      uang += t.tipe === 'jual' ? t.total : -t.total;
    });
    return uang;
  }

  async pembeliDatang() {
    const daftar = await db.Item.findAll({ where: { stok: { [Op.gt]: 0 } } });
    if (daftar.length === 0) return;

    const item = daftar[Math.floor(Math.random() * daftar.length)];
    const jumlah = Math.min(buatBarang(item.jenis).jumlahBeli(), item.stok);

    await item.decrement('stok', { by: jumlah });
    const total = jumlah * item.hargaJual;
    await db.Transaksi.create({ tipe: 'jual', jumlah, total, ItemId: item.id });
  }

  async restock(itemId, jumlah) {
    jumlah = parseInt(jumlah);
    if (!jumlah || jumlah < 1) return 'Jumlah harus minimal 1.';

    await tunggu(2000); // loading pengiriman barang

    const item = await db.Item.findByPk(itemId);
    if (!item) return 'Barang tidak ditemukan.';

    const ruang = item.kapasitas - item.stok;
    if (jumlah > ruang) return 'Melebihi kapasitas. Ruang tersisa: ' + ruang + '.';

    const total = jumlah * this.hargaBeliSekarang(item);
    if (total > (await this.hitungUang())) return 'Uang tidak cukup.';

    await item.increment('stok', { by: jumlah });
    await db.Transaksi.create({ tipe: 'restock', jumlah, total, ItemId: item.id });
    return 'Berhasil membeli ' + jumlah + ' ' + item.nama + '.';
  }
}

module.exports = new Warung();