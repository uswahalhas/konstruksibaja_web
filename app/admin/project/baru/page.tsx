import { prisma } from "@/lib/prisma";
import { wajibEditor } from "@/lib/admin-guard";
import FormProject from "@/components/admin/FormProject";

export const metadata = { title: "Tambah Project" };

export default async function ProjectBaruPage({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  await wajibEditor();
  const { error } = await searchParams;
  const kategori = await prisma.projectCategory.findMany({ orderBy: { sortOrder: "asc" } });

  return (
    <div style={{ maxWidth: 800, display: "grid", gap: 16 }}>
      <h1 style={{ margin: 0, fontSize: 28 }}>Tambah Project</h1>
      {error && <p style={{ margin: 0, padding: 12, background: "#fee2e2", borderRadius: 8, color: "#991b1b", fontSize: 14 }}>Nama dan kategori wajib diisi.</p>}
      <FormProject kategori={kategori} />
    </div>
  );
}