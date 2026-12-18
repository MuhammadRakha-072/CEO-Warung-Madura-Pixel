# CEO-Warung-Madura-Pixel
## Deskripsi Aplikasi
CEO Warung Madura merupakan game simulasi manajemen bisnis berbasis web yang mengangkat konsep pengelolaan warung kelontong. Dalam permainan ini, pemain berperan sebagai pemilik warung yang bertanggung jawab mengelola persediaan barang, melakukan pembelian stok, memperoleh pendapatan dari transaksi penjualan, serta mengembangkan usaha melalui peningkatan kapasitas penyimpanan. Game ini menggunakan sistem penjualan otomatis, di mana pembeli akan datang secara acak dan membeli produk yang tersedia. Setiap transaksi penjualan akan meningkatkan jumlah uang pemain sekaligus mengurangi persediaan barang. Permainan dibagi menjadi beberapa hari operasional. Setiap hari berlangsung selama 120 detik. Setelah waktu operasional berakhir, warung akan memasuki kondisi tutup dan sistem menampilkan laporan harian yang berisi total pendapatan, pengeluaran, keuntungan, serta jumlah barang yang berhasil terjual.

## Konsep dan Mekanisme Permainan
Pada awal permainan, pemain mendapatkan tiga jenis produk utama, yaitu:

1. Mie Instan
2. Tepung
3. Air Mineral
4. Permen

Permainan memiliki tiga level perkembangan produk:

Level 1: Pemain memulai dengan tiga produk utama.
Level 2: Produk lanjutan terbuka setelah produk pada kategori terkait mencapai 50 penjualan.
Level 3: Produk tahap terakhir terbuka setelah kategori level 2 mencapai 50 penjualan.

Perkembangan produk dibagi menjadi tiga kategori:

kategori makanan pokok
level 1: mie instan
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
