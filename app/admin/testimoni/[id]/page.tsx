import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { wajibEditor } from "@/lib/admin-guard";
import FormTestimoni from "@/components/admin/FormTestimoni";

export const metadata = { title: "Ubah Testimoni" };

export default async function TestimoniUbahPage({ params }: { params: Promise<{ id: string }> }) {
  await wajibEditor();
  const { id } = await params;
  const item = await prisma.testimonial.findUnique({ where: { id } });
  if (!item) notFound();
  return (
    <div style={{ maxWidth: 800, display: "grid", gap: 16 }}>
      <h1 style={{ margin: 0, fontSize: 28 }}>Ubah Testimoni</h1>
      <FormTestimoni item={item} />
    </div>
  );
}