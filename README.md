# Konstruksibaja.co.id - Rebuild (PT Agung Rahayu Indosteel)

Company profile + CMS ringan dengan role ala WordPress.
Stack: Next.js 15 (React 19), Tailwind CSS, Prisma, PostgreSQL.

## Instalasi
1. Pastikan Node.js 20+ dan PostgreSQL sudah terpasang.
2. `npm install`
3. Salin `.env.example` menjadi `.env`, isi `DATABASE_URL` dan `AUTH_SECRET`.
4. `npx prisma db push` (membuat tabel)
5. `npm run db:seed` (data awal + akun admin)
6. `npm run dev` lalu buka http://localhost:3000

Akun awal: `admin@konstruksibaja.local` / `Admin12345!` (wajib diganti).

## Struktur folder
```
app/            halaman publik & /admin (App Router)
components/     layout/, home/, ui/ (komponen ulang pakai)
lib/            prisma, permissions (role), settings, whatsapp
prisma/         schema.prisma, seed.ts
public/         aset statis
```

## Role
ADMINISTRATOR, EDITOR, PENULIS, SUBSCRIBER. Aturan ada di `lib/permissions.ts`.

## Status
- [x] Scaffold, skema database, seed, layout dasar
- [ ] Halaman publik
- [ ] Auth + dashboard admin
- [ ] SEO, deploy
