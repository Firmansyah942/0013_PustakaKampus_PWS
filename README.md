# 0013_PustakaKampus_PWS

Backend REST API untuk sistem **PustakaKampus** (Aplikasi E-Library & Peminjaman Buku Perpustakaan Kampus), disusun sebagai Project Akhir mata kuliah **Pengembangan Web Service (2026)**.

## Identitas Mahasiswa
- **Nama**: Firmansyah
- **NIM**: 20240140013
- **Kelas**: A
- **Program Studi**: Teknologi Informasi — Universitas Muhammadiyah Yogyakarta

## Tautan Penting
- **Link Repository GitHub**: `https://github.com/Firmansyah942/0013_PustakaKampus_PWS.git`
- **Link Deployment Vercel**: `https://0013-pustaka-kampus-pws.vercel.app/`
- **Swagger UI Documentation**: `https://0013-pustaka-kampus-pws-qqzo.vercel.app/api-docs/#/`
- **Entity Relationship Diagram (ERD)**: `https://docs.google.com/document/d/18uL97YBO6awHvCRLCbhW0tsw551fba6b5ewCotabfe8/edit?usp=sharing`
- **Use Case Diagram**: `https://docs.google.com/document/d/18uL97YBO6awHvCRLCbhW0tsw551fba6b5ewCotabfe8/edit?usp=sharing`

## Teknologi yang Digunakan
- **Runtime & Framework**: Node.js & Express.js
- **Database & ORM**: PostgreSQL (Supabase Cloud) & Sequelize ORM
- **Keamanan & Autentikasi**: JWT (`accessToken` + `refreshToken`), `bcryptjs`, Role-Based Access Control (`admin`, `mahasiswa`)
- **File Upload**: Multer (`multipart/form-data` untuk cover buku)
- **Dokumentasi API**: Swagger / OpenAPI 3.0 (`/api-docs`)

## Struktur Entitas Database (5 Entitas Utama)
1. `users` — Data anggota perpustakaan & admin (`nim`, `nama`, `email`, `password`, `role`, `refresh_token`)
2. `categories` — Kategori buku perpustakaan (`nama_kategori`, `deskripsi`)
3. `books` — Katalog buku (`kode_buku`, `judul`, `penulis`, `penerbit`, `tahun_terbit`, `stok`, `cover_url`, `category_id`)
4. `loans` — Transaksi peminjaman & pengembalian buku (`user_id`, `book_id`, `tanggal_pinjam`, `tanggal_kembali_rencana`, `tanggal_kembali_aktual`, `status`)
5. `reviews` — Ulasan dan rating buku oleh mahasiswa (`user_id`, `book_id`, `rating`, `komentar`)

## Daftar Fitur Utama (CRUDS Lengkap)
1. **Autentikasi & Otorisasi (`/api/auth`)**: Register, Login, Refresh Token, Logout.
2. **Manajemen Kategori Buku (`/api/categories`)**: Create, Read, Update, Delete, Search (`?search=`).
3. **Manajemen Katalog Buku (`/api/books`)**: Create (+ upload cover), Read, Update, Delete, Search (`?search=&category_id=`).
4. **Manajemen Peminjaman Buku (`/api/loans`)**: Create (otomatis mengurangi stok), Read, Update status pengembalian (otomatis menambah stok), Delete, Search (`?status=&search=`).
5. **Manajemen Ulasan Buku (`/api/reviews`)**: Create, Read, Update, Delete, Search (`?book_id=&search=`).
6. **Manajemen Anggota Perpustakaan (`/api/users`)**: Create, Read, Update, Delete, Search (`?search=`) khusus role `admin`.

## Cara Menjalankan di Lokal
1. Salin file `.env.example` menjadi `.env` dan isi kredensial PostgreSQL/Supabase.
2. Jalankan perintah instalasi dependensi:
   ```bash
   npm install
   ```
3. Jalankan server pengembangan:
   ```bash
   npm run dev
   ```
4. Buka dokumentasi interaktif di `http://localhost:3000/api-docs`.

## Log Progres Mingguan
- **Minggu 1**: Inisialisasi struktur proyek Express.js, konfigurasi PostgreSQL & Sequelize, dan pembuatan 5 model relasional.
- **Minggu 2**: Implementasi autentikasi JWT (`accessToken` & `refreshToken`), hashing `bcrypt`, serta middleware RBAC (`admin` & `mahasiswa`).
- **Minggu 3**: Pengembangan 5 fitur utama dengan endpoint CRUDS lengkap serta fitur upload cover buku menggunakan Multer.
- **Minggu 4**: Integrasi Swagger UI (`/api-docs`), pengujian endpoint, dan deployment ke Vercel + Supabase.
