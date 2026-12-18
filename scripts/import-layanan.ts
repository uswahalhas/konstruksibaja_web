import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const LAYANAN: [string, string, string][] = [
  ["Konstruksi Baja Gudang Warehouse", "gudang", "Pembangunan gudang baja dengan struktur kokoh, efisien, dan sesuai standar industri."],
  ["Konstruksi Baja Lapangan Olahraga", "olahraga", "Konstruksi baja untuk lapangan tenis, padel, futsal, badminton, dan fasilitas olahraga lainnya."],
  ["Konstruksi Baja Pabrik", "pabrik", "Struktur baja untuk bangunan pabrik yang kuat, aman, dan siap mendukung aktivitas produksi."],
  ["Canopy Baja / Besi", "canopy", "Pembuatan canopy baja dan besi dengan struktur kokoh, efisien, dan rapi."],
  ["Bangunan Komersial", "komersial", "Konstruksi baja untuk cafe, restoran, showroom, ruko, supermarket, dan car wash."],
  ["Railing Tangga & Balkon", "railing", "Railing tangga dan balkon yang aman, elegan, serta menyesuaikan desain bangunan."],
  ["Pintu Besi", "pintu", "Pintu besi berkualitas dengan desain modern, kuat, dan tahan lama."],
  ["Meja Besi Custom", "meja", "Meja besi custom untuk kebutuhan industri, perkantoran, maupun interior komersial."],
  ["Fasad ACP", "acp", "Pemasangan fasad ACP modern agar tampilan bangunan lebih elegan dan profesional."],
  ["Fasad Aluminium & Kaca", "kaca", "Instalasi fasad aluminium dan kaca dengan desain modern dan presisi tinggi."],
  ["Pagar Besi", "pagar", "Pagar besi yang kuat, aman, dan berdesain modern sesuai kebutuhan properti."],
  ["Gerbang Besi", "gerbang", "Gerbang besi dengan sistem manual maupun otomatis yang kokoh dan elegan."],
  ["Rak Besi Gudang", "rak", "Rak besi gudang yang kokoh dan efisien untuk penyimpanan barang."],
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
  let baru = 0;
  for (let i = 0; i < LAYANAN.length; i++) {
    const [name, kode, excerpt] = LAYANAN[i];
    const slug = slugify(name);
    if (await prisma.service.findUnique({ where: { slug } })) continue;
    await prisma.service.create({
      data: {
        slug,
        name,
        excerpt,
        description: excerpt,
        imageUrl: `/images/layanan/${kode}.jpg`,
        sortOrder: i + 1,
        isPublished: true,
      },
    });
    baru++;
  }
  console.log(`Selesai. Layanan baru diimpor: ${baru} dari ${LAYANAN.length}`);
}

main().finally(() => prisma.$disconnect());