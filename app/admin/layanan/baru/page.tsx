import { wajibEditor } from "@/lib/admin-guard";
import FormLayanan from "@/components/admin/FormLayanan";

export const metadata = { title: "Tambah Layanan" };

export default async function LayananBaruPage({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  await wajibEditor();
  const { error } = await searchParams;
  return (
    <div style={{ maxWidth: 800, display: "grid", gap: 16 }}>
      <h1 style={{ margin: 0, fontSize: 28 }}>Tambah Layanan</h1>
      {error && <p style={{ margin: 0, padding: 12, background: "#fee2e2", borderRadius: 8, color: "#991b1b", fontSize: 14 }}>Nama layanan wajib diisi.</p>}
      <FormLayanan />
    </div>
  );
}