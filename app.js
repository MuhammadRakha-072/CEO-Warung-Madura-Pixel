const express = require('express');
const fs = require('fs');
const path = require('path');
const layouts = require('express-ejs-layouts');
const db = require('./models');
const warung = require('./classes/Warung');

const app = express();
app.set('view engine', 'ejs');
app.use(layouts);
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// Helper format Rupiah
const formatRp = (n) => Number(n || 0).toLocaleString('id-ID');

// Deteksi otomatis file sprite pixel di public/img/items/
const itemImgDir = path.join(__dirname, 'public', 'img', 'items');
const slugBarang = (nama) => String(nama || '')
  .trim()
  .toLowerCase()
  .replace(/[^a-z0-9]+/g, '-')
  .replace(/^-|-$/g, '');

const gambarBarang = (nama) => {
  const slug = slugBarang(nama);
  const filePath = path.join(itemImgDir, slug + '.png');
  if (slug && fs.existsSync(filePath)) {
    return '/img/items/' + slug + '.png';
  }
  return '/img/items/default.png';
};

// Variabel global untuk semua halaman
app.use(async (req, res, next) => {
  const waktu = warung.waktuHari();
  res.locals.uang = await warung.hitungUang();
  res.locals.diskon = warung.timer !== null && warung.diskonAktif();
  res.locals.hari = warung.hari;
  res.locals.waktuHari = waktu.id;
  res.locals.labelWaktu = waktu.label;
  res.locals.buka = warung.timer !== null;
  res.locals.selesai = warung.selesai;
  res.locals.currentPath = req.path;
  res.locals.formatRp = formatRp;
  res.locals.gambarBarang = gambarBarang;
  next();
});

// Tahan di tampilan awal sampai tombol Mulai ditekan
const wajibMulai = (req, res, next) => {
  if (warung.selesai) return res.redirect('/laporan');
  if (!warung.timer) return res.redirect('/');
  next();
};

// Data status terbaru (dipanggil browser tiap setengah detik)
app.get('/api/status', async (req, res) => {
  const waktu = warung.waktuHari();
  res.json({
    uang: await warung.hitungUang(),
    diskon: warung.timer !== null && warung.diskonAktif(),
    hari: warung.hari,
    waktuHari: waktu.id,
    labelWaktu: waktu.label,
    buka: warung.timer !== null,
    selesai: warung.selesai,
  });
});

// Data stok barang terbaru (untuk halaman Home tanpa reload)
app.get('/api/items', async (req, res) => {
  const items = await db.Item.findAll({ order: [['id', 'ASC']] });
  res.json(items);
});

app.get('/', async (req, res) => {
  if (warung.selesai) return res.redirect('/laporan');
  const items = await db.Item.findAll({ order: [['id', 'ASC']] });
  res.render('home', { items, buka: warung.timer !== null });
});

app.post('/mulai', (req, res) => {
  warung.mulai();
  res.redirect('/');
});

app.get('/agen', wajibMulai, async (req, res) => {
  const items = await db.Item.findAll({ order: [['id', 'ASC']] });
  res.render('agen', { items, warung, pesan: req.query.pesan || '' });
});

app.post('/agen/beli', wajibMulai, async (req, res) => {
  const pesan = await warung.restock(req.body.itemId, req.body.jumlah);
  res.redirect('/agen?pesan=' + encodeURIComponent(pesan));
});

app.get('/upgrade', wajibMulai, async (req, res) => {
  const items = await db.Item.findAll({ order: [['id', 'ASC']] });
  const terkunci = await warung.daftarTerkunci();
  res.render('upgrade', { items, terkunci, warung, pesan: req.query.pesan || '' });
});

app.post('/upgrade/buka', wajibMulai, async (req, res) => {
  const pesan = await warung.bukaBarang(req.body.nama);
  res.redirect('/upgrade?pesan=' + encodeURIComponent(pesan));
});

app.post('/upgrade/beli', wajibMulai, async (req, res) => {
  const pesan = await warung.upgrade(req.body.itemId);
  res.redirect('/upgrade?pesan=' + encodeURIComponent(pesan));
});

app.get('/katalog', wajibMulai, async (req, res) => {
  const items = await db.Item.findAll({ order: [['id', 'ASC']] });
  res.render('katalog', { items, warung, pesan: req.query.pesan || '' });
});

app.post('/katalog/harga', wajibMulai, async (req, res) => {
  const pesan = await warung.ubahHarga(req.body.itemId, req.body.hargaJual);
  res.redirect('/katalog?pesan=' + encodeURIComponent(pesan));
});

app.post('/katalog/hapus', wajibMulai, async (req, res) => {
  const pesan = await warung.hapusBarang(req.body.itemId);
  res.redirect('/katalog?pesan=' + encodeURIComponent(pesan));
});

app.get('/laporan', async (req, res) => {
  if (!warung.selesai) return res.redirect('/');
  const laporan = await warung.laporanHari();
  res.render('laporan', { laporan });
});

app.listen(3000, () => console.log('Buka http://localhost:3000'));
