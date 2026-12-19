# Toko Berkah — Sistem Pengelolaan Barang & Kasir

Sistem informasi pengelolaan barang dan kasir terintegrasi untuk **Toko Berkah**, toko suku cadang elektronik di Bulakamba. Aplikasi berbasis web dengan backend Node.js dan database MySQL.

## Fitur

- **Kasir (POS)**: transaksi penjualan, pilihan metode bayar, hitung kembalian, cetak nota dan unduh PDF 2 rangkap
- **Master Barang**: kode SKU, kategori, harga beli/jual, stok, stok minimum, aktif/nonaktif
- **Data Supplier**: kelola supplier dan statusnya
- **Pengadaan**: buat Purchase Order (PO) dan cetak dokumen PO
- **Penerimaan Barang**: verifikasi PO, stok bertambah otomatis, atau tandai komplain jika ada selisih
- **Rekonsiliasi Kas**: bandingkan kas sistem dengan kas fisik
- **Laporan**: laporan keuangan dan penjualan
- **Riwayat (Audit Log)**: semua aktivitas penting tercatat
- **Manajemen Pengguna**: akun dengan hak akses berbeda per peran
- **Mode terang/gelap**

### Peran pengguna

| Peran | Keterangan |
|---|---|
| Pemilik | Pengguna, laporan, riwayat, dan akses kasir |
| Inventaris | Barang, supplier, PO, penerimaan |
| Kasir | Transaksi penjualan |
| Keuangan | Rekonsiliasi dan laporan keuangan |

## Teknologi

- **Backend**: Node.js, Express, `mysql2`, `bcryptjs` (hash password), `cors`
- **Database**: MySQL (dikelola lewat XAMPP/phpMyAdmin)
- **Frontend**: HTML, CSS, JavaScript murni, Tailwind CSS (CDN), jsPDF (CDN)

## Struktur Folder

```
toko-berkah/
├── config/
│   └── db.js              # koneksi MySQL
├── public/
│   ├── index.html
│   ├── style.css
│   ├── app.js             # logika aplikasi (frontend)
│   ├── tailwind-config.js
│   └── theme-init.js
├── database.sql           # struktur tabel dan data awal
├── server.js              # server Express + REST API
└── package.json
```

## Cara Menjalankan

### 1. Prasyarat

- [Node.js](https://nodejs.org) (versi LTS)
- [XAMPP](https://www.apachefriends.org) (cukup modul MySQL)
- Koneksi internet saat halaman dibuka (Tailwind, Google Fonts, dan jsPDF dimuat dari CDN)

### 2. Install dependensi

```bash
git clone <link-repo-ini>
cd toko-berkah
npm install
```

### 3. Siapkan database

1. Nyalakan **MySQL** di XAMPP.
2. Buka phpMyAdmin (`http://localhost/phpmyadmin`).
3. Buat database baru bernama `toko_berkah_db`.
4. Pilih database tersebut, buka tab **Import**, lalu import file `database.sql`.

### 4. Atur koneksi database (opsional)

Pengaturan bawaan ada di `config/db.js` dan cocok dengan XAMPP standar. Bisa diubah lewat environment variable:

| Variabel | Bawaan |
|---|---|
| `DB_HOST` | `localhost` |
| `DB_USER` | `root` |
| `DB_PASSWORD` | *(kosong)* |
| `DB_NAME` | `toko_berkah_db` |
| `PORT` | `3000` |

> Jangan menyimpan password database asli langsung di kode yang di-push ke GitHub.

### 5. Jalankan server

```bash
node server.js
```

Lalu buka **http://localhost:3000** di browser. Buka lewat alamat ini, bukan dengan klik dua kali file `index.html`.

## Mode MySQL dan Mode Demo

Aplikasi mengecek `GET /api/health` saat dibuka:

- **Server tersambung** → memakai database MySQL. Badge **MySQL** muncul di samping nama pada menu profil.
- **Server tidak ada** (misalnya dibuka lewat file langsung atau hosting statis) → otomatis jalan di **mode Demo**, dengan data disimpan di `localStorage` browser dan tidak masuk database. Badge yang muncul adalah **Demo**.

Jika badge masih Demo padahal server sudah jalan, bersihkan data lama di browser (F12 → Console):

```js
localStorage.clear(); sessionStorage.clear(); location.reload();
```

## Akun Demo

| Username | Password | Peran |
|---|---|---|
| `pemilik` | `pemilik123` | Pemilik |
| `inventaris` | `inv123` | Inventaris |
| `kasir` | `kasir123` | Kasir |
| `keuangan` | `keu123` | Keuangan |

> **Penting:** ganti semua password ini sebelum aplikasi dipakai untuk data toko yang sebenarnya.

## Endpoint API

| Method | Endpoint | Fungsi |
|---|---|---|
| GET | `/api/health` | Cek status server dan database |
| GET | `/api/bootstrap` | Ambil seluruh data aplikasi |
| POST | `/api/login` | Login |
| POST / PUT | `/api/users`, `/api/users/:id` | Tambah / ubah pengguna |
| PATCH | `/api/users/:id/toggle` | Aktif / nonaktifkan pengguna |
| POST / PUT | `/api/items`, `/api/items/:id` | Tambah / ubah barang |
| PATCH | `/api/items/:id/toggle` | Aktif / nonaktifkan barang |
| POST / PUT | `/api/suppliers`, `/api/suppliers/:id` | Tambah / ubah supplier |
| PATCH | `/api/suppliers/:id/toggle` | Aktif / nonaktifkan supplier |
| POST | `/api/purchase-orders` | Buat PO |
| POST | `/api/purchase-orders/:id/verify` | Verifikasi penerimaan PO |
| POST | `/api/sales` | Simpan transaksi penjualan |
| POST | `/api/reconciliations` | Simpan rekonsiliasi kas |

## Backup Data

Data toko tersimpan di MySQL, jadi lakukan backup secara rutin: di phpMyAdmin pilih `toko_berkah_db`, buka tab **Export**, lalu simpan file hasilnya di tempat yang aman.

## Catatan

- Password disimpan dalam bentuk hash bcrypt.
- Stok berkurang otomatis saat transaksi dan bertambah otomatis saat PO diverifikasi sesuai.
- Jika PC dimatikan mendadak, database MySQL berisiko rusak. Matikan komputer dengan benar.