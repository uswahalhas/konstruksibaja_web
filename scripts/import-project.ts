import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const PROYEK: [string, string, string, string, string, string][] = [
  ["BRI Jambi", "bri", "Pemasangan Rangka Atap, Kanopi dan Tralis tangga di Proyek BRI Jambi", "Jambi", "2024", "false"],
  ["Terre Arena, Lapangan Padel - Cisauk", "padel", "Konstruksi Struktur Baja untuk Lapangan Padel di daerah Cisauk, Tangerang", "Cisauk, Tangerang", "2024", "true"],
  ["Patra Jasa Resort - Bali", "resort", "Konstruksi Struktur Baja untuk Resort di daerah Kuta, Bali", "Kuta, Bali", "2024", "true"],
  ["Patra Jasa Food & Beverage - Semarang", "fnb", "Konstruksi Struktur Baja untuk Food & Beverage di daerah Semarang", "Semarang", "2024", "true"],
  ["Facade Ruko Green Lake City - Semarang", "ruko", "Pemasangan Facade Ruko Green Lake City", "Semarang", "2024", "false"],
];

function slugify(s: string) {
  return s
    .toLowerCase()
    .replace(/&/g, "dan")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

async function main() {
  const kat = await prisma.projectCategory.findFirst({ orderBy: { sortOrder: "asc" } });
  if (!kat) throw new Error("Belum ada kategori project.");
  let baru = 0;
  for (const [title, kode, description, location, year, unggulan] of PROYEK) {
    const slug = slugify(title);
    if (await prisma.project.findUnique({ where: { slug } })) continue;
    await prisma.project.create({
      data: {
        slug,
        title,
        description,
        location,
        year: Number(year),
        imageUrl: `/images/projek/${kode}-1.jpg`,
        isFeatured: unggulan === "true",
        isPublished: true,
        categoryId: kat.id,
      },
    });
    baru++;
  }
  console.log(`Selesai. Project baru diimpor: ${baru} dari ${PROYEK.length}`);
}

main().finally(() => prisma.$disconnect());