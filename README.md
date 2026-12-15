# SubTrack API

Backend REST API untuk **SubTrack: Aplikasi Pencatat Langganan Digital dan Pengelola Patungan Berbasis Android Menggunakan Jetpack Compose**.

Project Akhir Pengembangan Aplikasi Mobile (PAM) 2026 (individu).

| | |
|---|---|
| Nama | Pasya Achmadinedja Maulana |
| NIM | 20240140035 |
| Kelas | B |
| Repository Mobile | https://github.com/PasyaMaulana/0035_SubTrack |

## 1. Teknologi

| Kebutuhan | Teknologi |
|---|---|
| Server | Node.js, Express 5 |
| ORM dan migration | Sequelize, sequelize-cli |
| Database | MySQL 8 (driver mysql2) |
| Validasi input | Zod |
| Autentikasi | JWT (Access Token dan Refresh Token), bcrypt |
| Pengujian | Node.js test runner (`node:test`) |
| Pendukung | dotenv, nodemon |

## 2. Struktur Repository

```
src/
  config/        konfigurasi database
  controllers/   logika setiap endpoint
  middlewares/   autentikasi, otorisasi role, validasi body dan ID, error handler
  models/        model Sequelize dan relasi
  routes/        definisi endpoint
  utils/         format response, token JWT, tanggal
  validations/   schema validasi Zod
  app.js         konfigurasi Express
  server.js      entry point server
database/
  migrations/    migration 6 tabel
  seeders/       data demo
tests/           pengujian otomatis endpoint API
.env.example     contoh konfigurasi environment
.sequelizerc     konfigurasi sequelize-cli
```

## 3. Cara Menjalankan

```bash
npm install
cp .env.example .env        # Windows PowerShell: Copy-Item .env.example .env
```

Isi `DB_PASSWORD`, `JWT_ACCESS_SECRET`, dan `JWT_REFRESH_SECRET` di file `.env`. Secret JWT bisa dibuat dengan:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

Lalu siapkan database dan jalankan server:

```bash
npx sequelize-cli db:create --charset utf8mb4 --collate utf8mb4_unicode_ci
npx sequelize-cli db:migrate
npx sequelize-cli db:seed:all
npm run dev
```

Cek server di `http://localhost:3000/api/v1/health`.

Untuk mengulang seed: `npx sequelize-cli db:seed:undo:all`, lalu `db:seed:all` lagi.

### Menjalankan Pengujian

```bash
npm test
```

Pengujian memakai test runner bawaan Node.js (`node:test`) dan mencakup 32 skenario: autentikasi, hak akses role, kelima fitur pengelolaan data beserta pencariannya, periode iuran baru, validasi input dan ID, health check, dan dashboard. Server dijalankan otomatis di port acak, dan data yang dibuat selama pengujian dihapus kembali setelah selesai.

## 4. Akun Demo

| Role | Email | Password |
|---|---|---|
| Admin | admin@subtrack.id | Admin123 |
| User | user@subtrack.id | User1234 |

## 5. Daftar Endpoint

Prefix: `/api/v1`. Endpoint selain register, login, refresh, dan health wajib menyertakan header `Authorization: Bearer <accessToken>`.

| Metode | Endpoint | Keterangan | Akses |
|---|---|---|---|
| GET | `/health` | Cek server dan database | Publik |
| POST | `/auth/register` | Daftar akun baru (role USER) | Publik |
| POST | `/auth/login` | Login, mendapat Access dan Refresh Token | Publik |
| POST | `/auth/refresh` | Tukar Refresh Token dengan token baru | Publik |
| POST | `/auth/logout` | Logout, cabut Refresh Token | Login |
| GET | `/auth/me` | Data akun yang login | Login |
| GET | `/services` | Daftar layanan (`?q=`, `?category=`) | Login |
| GET | `/services/:id` | Detail layanan | Login |
| POST, PUT, DELETE | `/services`, `/services/:id` | Kelola katalog layanan | Admin |
| GET, POST | `/subscriptions` | Daftar dan tambah langganan (`?status=`, `?q=`) | Login |
| GET, PUT, DELETE | `/subscriptions/:id` | Detail, ubah, hapus langganan | Pemilik |
| GET, POST | `/subscriptions/:id/payments` | Riwayat dan catat pembayaran (`?q=`, `?month=YYYY-MM`) | Pemilik |
| GET, PUT, DELETE | `/subscriptions/:id/payments/:paymentId` | Detail, ubah, hapus pembayaran | Pemilik |
| GET, POST | `/groups` | Daftar dan buat grup patungan (`?q=`) | Login |
| GET, PUT, DELETE | `/groups/:id` | Detail, ubah, hapus grup | Pemilik |
| POST | `/groups/:id/new-period` | Mulai periode iuran baru, semua anggota kembali belum lunas | Pemilik |
| GET, POST | `/groups/:id/members` | Daftar dan tambah anggota (`?q=`, `?status=`) | Pemilik |
| GET, PUT, DELETE | `/groups/:id/members/:memberId` | Detail, ubah (termasuk status iuran), hapus anggota | Pemilik |
| GET | `/dashboard` | Ringkasan sesuai role (`?days=`) | Login |

Format response:

```json
{ "success": true, "message": "...", "data": { } }
{ "success": false, "message": "...", "errors": [ { "field": "...", "message": "..." } ] }
```

Catatan: ID di URL harus bilangan bulat positif. Jika tidak, server mengembalikan 400 dengan pesan `ID tidak valid`.

## 6. Status Endpoint

| Modul | Status |
|---|---|
| Health check | ✅ Selesai |
| Autentikasi (register, login, refresh, logout, me) | ✅ Selesai |
| Katalog Layanan | ✅ Selesai |
| Langganan | ✅ Selesai |
| Catatan Pembayaran | ✅ Selesai |
| Grup Patungan | ✅ Selesai |
| Anggota dan Iuran | ✅ Selesai |
| Dashboard | ✅ Selesai |
| Penyimpanan nama file bukti pembayaran (`proof_file_name`) | ✅ Selesai |
| Pengujian otomatis (32 skenario) | ✅ Selesai |

> Foto bukti dan ekspor laporan CSV disimpan di penyimpanan lokal perangkat Android, sehingga dikerjakan di repository Mobile.

## 7. Progress Mingguan (Weekly Progress)

Berikut linimasa pengembangan yang disusun dari riwayat git commit:

### 📅 Minggu 1 (12 November - 18 November 2026)

- **Inisialisasi Repository** (`e89a013`): struktur folder awal dan `.gitignore`. Dikerjakan pada 22 November 2026 (commit minggu 1 terlambat dengan izin dosen).

### 📅 Minggu 2 (19 November - 25 November 2026)

- **Perancangan Skema Database** (`77b5880`, `e868531`): skema 6 tabel `subtrack_db` beserta seed awal akun demo dan katalog layanan.
- **Setup Express dan Sequelize** (`8c5fc34`, `dba079b`): konfigurasi dotenv, nodemon, koneksi database, dan endpoint health check.
- **Migration, Model, dan Seeder** (`a5babb6`, `3ec1734`, `1302e3f`, `bb2899f`): migration 6 tabel, model Sequelize beserta relasi, seeder data contoh, serta penggantian script SQL manual dengan migration dan seeder.

### 📅 Minggu 3 (26 November - 2 Desember 2026)

- **Pemisahan Repository dan Dokumentasi** (`e163217`, `320bf30`, `b44d82b`): backend dipisah dari repository Mobile ke repository API sendiri, ditambah `.gitignore`, README, dan daftar endpoint.
- **Fondasi API** (`131b30f`): format response seragam, utilitas token JWT, middleware validasi Zod, dan error handler terpusat.
- **Sistem Autentikasi** (`31f0dc2`, `b541ee7`): register, login, refresh token dengan rotasi, logout, profil akun, serta middleware autentikasi dan otorisasi role Admin/User.
- **Katalog Layanan** (`5167a6d`): CRUDS katalog layanan digital dengan pencarian dan filter kategori, pengelolaan khusus Admin.
- **Langganan dan Pembayaran** (`5319892`, `05cda25`): CRUDS langganan milik user dengan perhitungan tanggal tagihan otomatis, serta CRUDS catatan pembayaran per langganan beserta total.
- **Grup Patungan dan Anggota** (`4c8602d`, `2282f81`): CRUDS grup patungan dengan ringkasan iuran, serta CRUDS anggota dengan status lunas dan pembagian iuran otomatis.
- **Dashboard** (`4968f7f`): ringkasan pengeluaran, tagihan terdekat, dan iuran untuk User, serta statistik sistem dan layanan terpopuler untuk Admin.
- **Pengujian Otomatis** (`293366e`): 27 skenario pengujian endpoint dengan `node:test`, mencakup autentikasi, hak akses role, CRUDS, validasi, dan dashboard.

### 📅 Minggu 4 (3 Desember - 9 Desember 2026)

- **Keamanan Health Check** (`b669a9c`, `38581d2`): detail error database tidak lagi dikirim ke client, hanya dicatat di server. Status saat database tidak terhubung tetap 500.
- **Validasi Parameter ID** (`415ba24`): ID di URL wajib bilangan bulat positif, selain itu dikembalikan 400.
- **Penyesuaian dengan SRS** (`48ecef2`, `38581d2`): rate limiting login dan register sempat ditambahkan, lalu dihapus kembali karena tidak tercantum di SRS.
- **Pengujian Otomatis** (`eeee821`, `f6844d4`): total 28 skenario sesuai SRS, termasuk validasi ID dan kondisi database tidak terhubung pada health check.

### 📅 Minggu 5 (10 Desember - 16 Desember 2026)

- **Pencarian Pembayaran** (`99a8724`): cari berdasarkan metode atau catatan dan filter bulan. Total tetap dihitung dari seluruh pembayaran langganan.
- **Pencarian Anggota** (`647a421`): cari nama anggota dan filter status iuran.
- **Pencarian Grup dan Periode Baru** (`83f6449`): cari nama grup atau layanan, serta endpoint untuk memulai periode iuran baru.
- **Pengujian Otomatis** (`dd07bb6`): total 32 skenario, termasuk pencarian dan periode iuran baru.
