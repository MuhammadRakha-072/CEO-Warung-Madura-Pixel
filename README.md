# CEO-Warung-Madura-Pixel
## Deskripsi Aplikasi
CEO Warung Madura adalah game simulasi bisnis berbasis web yang mengusung tema pengelolaan toko kelontong. Pemain bertindak sebagai pemilik warung yang harus mengatur ketersediaan barang, membeli stok, meraup pemasukan dari penjualan, serta memajukan usahanya dengan memperbesar kapasitas penyimpanan. Penjualan dalam game ini berjalan secara otomatis. Pembeli muncul secara acak dan membeli produk yang tersedia, sehingga setiap transaksi akan menambah uang pemain sekaligus mengurangi stok barang. Permainan terbagi ke dalam beberapa hari operasional yang masing-masing berdurasi 120 detik. Ketika waktu habis, warung akan tutup dan sistem menyajikan laporan harian berisi total pendapatan, pengeluaran, keuntungan, dan jumlah barang yang terjual.

## Konsep dan Mekanisme Permainan
Di awal permainan, pemain akan mendapatkan tiga jenis produk utama, yaitu:

1. Mie Instant
2. Tepung
3. Air Mineral
4. Permen

Permainan memiliki tiga level perkembangan produk:

Level 1: Pemain memulai dengan tiga produk utama.
Level 2: Produk lanjutan terbuka setelah produk pada kategori terkait mencapai 50 penjualan.
Level 3: Produk tahap terakhir terbuka setelah kategori level 2 mencapai 50 penjualan.

Perkembangan produk dibagi menjadi tiga kategori:

kategori makanan pokok
level 1: mie instant
level 2: telur
level 3: beras

kategori makanan ringan
level 1: tepung
level 2: keripik
level 3: roti

kategori minuman
level 1: air mineral 
level 2: teh botol
level 3: susu

## Komponen yang Digunakan
- JavaScript
- Node.js
- Express.js
- EJS
- CSS
- SQLite
- Sequelize ORM

## Struktur Repository

```text
CEO-Warung-Madura-Pixel/
├── app.js
├── package.json
├── package-lock.json
├── warung.sqlite
├── .gitignore
├── README.md
├── classes/
├── config/
├── migrations/
├── models/
├── public/
├── seeders/
└── views/
```

## Persyaratan Sistem

Sebelum menjalankan game, pastikan sudah menginstal:

- Node.js
- npm
- Web browser

## Cara Instalasi

1. Clone repository:

```bash
git clone https://github.com/MuhammadRakha-072/CEO-Warung-Madura-Pixel.git
```

2. Masuk ke direktori proyek:

```bash
cd CEO-Warung-Madura-Pixel
```

3. Instal seluruh dependencies:

```bash
npm install
```

## Cara Menjalankan Game

Jalankan perintah:

```bash
npm start
```

Kemudian buka browser dan akses:

http://localhost:3000

## KETERANGAN
Proyek ini dibuat untuk memenuhi UAS kuliah Logika Pemrograman.
- Nama Game: CEO Warung Madura Pixel
- Program Studi: Teknik Industri
- Kelas: TI2026-C

## ANGGOTA
- Raihan Fariz Akbar (2610312071)
- Muhammad Rakha (2610312072)
- Pandya Evan Abyakto (2610312095)
