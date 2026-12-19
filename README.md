# Rebuild konstruksibaja.co.id

Website company profile **PT Agung Rahayu Indosteel** (kontraktor konstruksi baja) beserta panel admin dengan hak akses berbasis role. Dibuat sebagai tugas magang di Wivi Digital.

## Teknologi

- Next.js 15 (React 19, App Router, TypeScript), dipilih karena SEO lewat server-side rendering
- Tailwind CSS 3
- Prisma 6 + PostgreSQL (Supabase)
- Auth.js (next-auth) dengan sesi JWT dan bcryptjs

## Fitur

**Website publik** (tanpa login): Beranda, Tentang Kami, Layanan, Project, Jasa Las Tangerang, Blog (daftar, detail, arsip penulis dan kategori, pencarian, paginasi), Kontak Kami. Tombol WhatsApp melayang dan CTA mengarah ke WhatsApp. `sitemap.xml` dan `robots.txt` dibuat otomatis.

**Panel admin** di `/admin`, menu mengikuti role:

| Role | Hak akses |
|---|---|
| Administrator | Semua menu, termasuk kelola pengguna dan role |
| Editor | Pengaturan situs, Layanan, Project, Testimoni, dan semua artikel |
| Penulis | Hanya membuat dan mengubah artikel miliknya sendiri |
| Subscriber | Hanya profil sendiri |

Isi yang diubah dari panel admin langsung tampil di website: pengaturan situs (nomor WhatsApp, kontak, alamat), layanan, project, testimoni, dan artikel blog (status Draft/Terbit).

## Instalasi

Prasyarat: Node.js 20 atau lebih baru, npm, dan database PostgreSQL (misalnya project Supabase).

1. Pasang dependensi: `npm install`
2. Salin `.env.example` menjadi `.env`, lalu isi `DATABASE_URL`, `AUTH_SECRET`, dan `NEXT_PUBLIC_SITE_URL`.
   Membuat `AUTH_SECRET`:
   `node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"`
3. `npx prisma generate`
4. `npm run db:push` (membuat tabel)
5. `npm run db:seed` (data awal)
6. `npm run dev`, lalu buka http://localhost:3000. Login admin di http://localhost:3000/login.

Melihat isi database lewat antarmuka web: `npm run db:studio`.

Mode produksi (lebih cepat, dipakai saat demo):

```
npm run build
npm run start
```

## Akun

Seed membuat satu akun Administrator awal (lihat `prisma/seed.ts`). Segera ganti passwordnya atau buat akun Administrator baru lewat menu **Pengguna**, lalu nonaktifkan akun bawaan. Tambahkan akun Editor, Penulis, dan Subscriber dari menu yang sama.

## Struktur folder

```
app/            Halaman (publik, /admin, /login, /api/auth), sitemap, robots
components/     Komponen UI (home, blog, layout, admin)
lib/            Prisma, pengaturan situs, WhatsApp, hak akses, helper admin
prisma/         schema.prisma dan seed.ts
public/images/  Gambar
scripts/        Skrip impor data awal (sekali pakai)
auth.ts         Konfigurasi login dan sesi
middleware.ts   Proteksi rute /admin
```

## Catatan keamanan

- `.env` tidak boleh di-commit (sudah ada di `.gitignore`).
- Sebelum publikasi: ganti `AUTH_SECRET`, reset password database, dan hapus atau nonaktifkan akun bawaan seed.

## Belum dikerjakan

Unggah gambar (gambar saat ini diisi lewat alamat file), komentar blog yang berfungsi, section Client kami, dan sidebar admin yang responsif di HP.