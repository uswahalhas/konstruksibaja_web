import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { wajibEditor } from "@/lib/admin-guard";
import FormLayanan from "@/components/admin/FormLayanan";

export const metadata = { title: "Ubah Layanan" };

export default async function LayananUbahPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ error?: string }>;
}) {
  await wajibEditor();
  const { id } = await params;
  const { error } = await searchParams;
  const layanan = await prisma.service.findUnique({ where: { id } });
  if (!layanan) notFound();

  return (
    <div style={{ maxWidth: 800, display: "grid", gap: 16 }}>
      <h1 style={{ margin: 0, fontSize: 28 }}>Ubah Layanan</h1>
      {error && <p style={{ margin: 0, padding: 12, background: "#fee2e2", borderRadius: 8, color: "#991b1b", fontSize: 14 }}>Nama layanan wajib diisi.</p>}
      <FormLayanan layanan={layanan} />
    </div>
  );
}