import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();
const DATA = [
  ["Rina Maharani", "Owner Commercial Building", "Bandung", "/images/avatar-rina.png", "Pengerjaan konstruksi bajanya rapi dan tepat waktu. Hasil akhirnya modern dan sangat kokoh.", 1],
  ["Budi Santoso", "Project Manager Industri", "Jakarta", "/images/avatar-budi.png", "Tim PT. Agung Rahayu Indosteel sangat berpengalaman. Proses fabrikasi sampai pemasangan berjalan lancar.", 2],
  ["Dewi Lestari", "Owner Gudang & Workshop", "Surabaya", "/images/avatar-dewi.png", "Struktur baja gudang kami selesai sesuai jadwal dan hasilnya sangat kuat. Komunikasinya juga jelas dari awal.", 3],
] as const;
async function main() {
  let baru = 0;
  for (const [name, jobTitle, city, photoUrl, quote, sortOrder] of DATA) {
    if (await prisma.testimonial.findFirst({ where: { name } })) continue;
    await prisma.testimonial.create({ data: { name, jobTitle, city, photoUrl, quote, sortOrder } });
    baru++;
  }
  console.log(`Testimoni baru diimpor: ${baru}`);
}
main().finally(() => prisma.$disconnect());