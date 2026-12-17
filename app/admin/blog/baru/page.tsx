import { wajibStaf, ambilKategori } from "@/lib/blog-admin";
import FormArtikel from "@/components/admin/FormArtikel";

export const metadata = { title: "Tulis Artikel" };

export default async function ArtikelBaruPage({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  await wajibStaf();
  const { error } = await searchParams;
  const kategori = await ambilKategori();

  return (
    <div style={{ maxWidth: 800, display: "grid", gap: 16 }}>
      <h1 style={{ margin: 0, fontSize: 28 }}>Tulis Artikel</h1>
      {error && <p style={{ margin: 0, padding: 12, background: "#fee2e2", borderRadius: 8, color: "#991b1b", fontSize: 14 }}>Judul dan isi artikel wajib diisi.</p>}
      <FormArtikel kategori={kategori} />
    </div>
  );
}