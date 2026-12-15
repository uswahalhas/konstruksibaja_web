import { PrismaClient, Role } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  // Akun admin awal -> SEGERA ganti password setelah login pertama
  const passwordHash = await bcrypt.hash("Admin12345!", 10);
  const admin = await prisma.user.upsert({
    where: { email: "admin@konstruksibaja.local" },
    update: {},
    create: { name: "Administrator", email: "admin@konstruksibaja.local", passwordHash, role: Role.ADMINISTRATOR },
  });

  await prisma.setting.upsert({ where: { id: 1 }, update: {}, create: { id: 1 } });

  const pages = [
    { slug: "beranda", title: "Beranda" },
    { slug: "tentang-kami", title: "Tentang Kami" },
    { slug: "kontak-kami", title: "Kontak Kami" },
    { slug: "jasa-las-tangerang", title: "Jasa Las Tangerang" },
  ];
  for (const p of pages) {
    await prisma.page.upsert({ where: { slug: p.slug }, update: {}, create: p });
  }

  const categories = [
    "Bangunan Komersial",
    "Railing Tangga & Balkon",
    "Konstruksi Baja Lapangan Olahraga",
    "Konstruksi Baja Gudang Warehouse",
    "Pintu Besi",
  ];
  for (const [i, name] of categories.entries()) {
    const slug = name.toLowerCase().replace(/&/g, "dan").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
    await prisma.projectCategory.upsert({ where: { slug }, update: {}, create: { slug, name, sortOrder: i } });
  }

  await prisma.testimonial.createMany({
    data: [
      { name: "Rina Maharani", jobTitle: "Owner Commercial Building", city: "Bandung", quote: "Pengerjaan konstruksi bajanya rapi dan tepat waktu. Hasil akhirnya modern dan sangat kokoh.", sortOrder: 1 },
      { name: "Budi Santoso", jobTitle: "Project Manager Industri", city: "Jakarta", quote: "Tim berpengalaman. Proses fabrikasi sampai pemasangan berjalan lancar.", sortOrder: 2 },
      { name: "Dewi Lestari", jobTitle: "Owner Gudang & Workshop", city: "Surabaya", quote: "Pelayanannya profesional dan detail pengerjaannya sangat presisi.", sortOrder: 3 },
    ],
    skipDuplicates: true,
  });

  const cat = await prisma.postCategory.upsert({ where: { slug: "news" }, update: {}, create: { slug: "news", name: "News" } });
  await prisma.post.upsert({
    where: { slug: "proses-konstruksi-baja" },
    update: {},
    create: {
      slug: "proses-konstruksi-baja",
      title: "Proses Konstruksi Baja dari Awal hingga Bangunan Siap",
      excerpt: "Tahapan pengerjaan konstruksi baja, dari desain hingga serah terima.",
      content: "Isi artikel contoh. Ganti dengan konten asli dari admin.",
      status: "PUBLISHED",
      publishedAt: new Date(),
      authorId: admin.id,
      categoryId: cat.id,
    },
  });

  console.log("Seed selesai. Login: admin@konstruksibaja.local / Admin12345!");
}

main().finally(() => prisma.$disconnect());
