import { prisma } from "@/lib/prisma";
import Testimoni from "@/components/home/Testimoni";

export default async function TestimoniSection() {
  const rows = await prisma.testimonial.findMany({
    where: { isPublished: true },
    orderBy: [{ sortOrder: "asc" }, { name: "asc" }],
  });
  if (rows.length === 0) return null;
  return (
    <Testimoni
      data={rows.map((r) => ({
        nama: r.name,
        jabatan: r.city ? `${r.jobTitle} – ${r.city}` : r.jobTitle,
        avatar: r.photoUrl || "/images/avatar-rina.png",
        isi: r.quote,
      }))}
    />
  );
}