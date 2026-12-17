import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { wajibEditor } from "@/lib/admin-guard";
import FormProject from "@/components/admin/FormProject";

export const metadata = { title: "Ubah Project" };

export default async function ProjectUbahPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ error?: string }>;
}) {
  await wajibEditor();
  const { id } = await params;
  const { error } = await searchParams;
  const project = await prisma.project.findUnique({ where: { id } });
  if (!project) notFound();
  const kategori = await prisma.projectCategory.findMany({ orderBy: { sortOrder: "asc" } });

  return (
    <div style={{ maxWidth: 800, display: "grid", gap: 16 }}>
      <h1 style={{ margin: 0, fontSize: 28 }}>Ubah Project</h1>
      {error && <p style={{ margin: 0, padding: 12, background: "#fee2e2", borderRadius: 8, color: "#991b1b", fontSize: 14 }}>Nama dan kategori wajib diisi.</p>}
      <FormProject project={project} kategori={kategori} />
    </div>
  );
}