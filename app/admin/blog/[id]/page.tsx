import { notFound, redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { ambilKategori, bisaKelolaSemua, wajibStaf } from "@/lib/blog-admin";
import FormArtikel from "@/components/admin/FormArtikel";

export const metadata = { title: "Ubah Artikel" };

export default async function UbahArtikelPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ error?: string }>;
}) {
  const saya = await wajibStaf();
  const { id } = await params;
  const { error } = await searchParams;

  const post = await prisma.post.findUnique({ where: { id } });
  if (!post) notFound();
  if (!bisaKelolaSemua(saya.role) && post.authorId !== saya.id) redirect("/admin/blog?error=akses");

  const kategori = await ambilKategori();

  return (
    <div style={{ maxWidth: 800, display: "grid", gap: 16 }}>
      <h1 style={{ margin: 0, fontSize: 28 }}>Ubah Artikel</h1>
      {error && <p style={{ margin: 0, padding: 12, background: "#fee2e2", borderRadius: 8, color: "#991b1b", fontSize: 14 }}>Judul dan isi artikel wajib diisi.</p>}
      <FormArtikel post={post} kategori={kategori} />
    </div>
  );
}