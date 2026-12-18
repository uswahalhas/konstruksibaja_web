import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { wajibEditor } from "@/lib/admin-guard";
import { hapusTestimoni } from "./actions";
import FormTestimoni from "@/components/admin/FormTestimoni";
import TombolKonfirmasi from "@/components/admin/TombolKonfirmasi";

export const metadata = { title: "Kelola Testimoni" };

export default async function TestimoniAdminPage({ searchParams }: { searchParams: Promise<{ ok?: string; error?: string }> }) {
  await wajibEditor();
  const { ok, error } = await searchParams;
  const items = await prisma.testimonial.findMany({ orderBy: [{ sortOrder: "asc" }, { name: "asc" }] });

  return (
    <div style={{ maxWidth: 900, display: "grid", gap: 16 }}>
      <h1 style={{ margin: 0, fontSize: 28 }}>Kelola Testimoni</h1>
      {ok && <p style={{ margin: 0, padding: 12, background: "#dcfce7", borderRadius: 8, color: "#166534", fontSize: 14 }}>Perubahan berhasil disimpan.</p>}
      {error && <p style={{ margin: 0, padding: 12, background: "#fee2e2", borderRadius: 8, color: "#991b1b", fontSize: 14 }}>Nama, jabatan, dan isi wajib diisi.</p>}

      <h2 style={{ margin: 0, fontSize: 18 }}>Tambah testimoni</h2>
      <FormTestimoni />

      <div style={{ background: "#fff", border: "1px solid #e5e7ef", borderRadius: 12, padding: 20, overflowX: "auto" }}>
        <h2 style={{ margin: "0 0 12px", fontSize: 18 }}>Daftar testimoni ({items.length})</h2>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14 }}>
          <thead>
            <tr style={{ textAlign: "left", color: "#64748b", fontSize: 12 }}>
              <th style={{ padding: 8 }}>Urutan</th><th style={{ padding: 8 }}>Nama</th><th style={{ padding: 8 }}>Jabatan</th><th style={{ padding: 8 }}>Status</th><th style={{ padding: 8 }}>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {items.map((t) => (
              <tr key={t.id} style={{ borderTop: "1px solid #e5e7ef" }}>
                <td style={{ padding: 8 }}>{t.sortOrder}</td>
                <td style={{ padding: 8 }}>{t.name}</td>
                <td style={{ padding: 8 }}>{t.jobTitle}{t.city ? ` – ${t.city}` : ""}</td>
                <td style={{ padding: 8 }}>{t.isPublished ? "Tampil" : "Disembunyikan"}</td>
                <td style={{ padding: 8 }}>
                  <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
                    <Link href={`/admin/testimoni/${t.id}`} style={{ background: "#1e293b", color: "#fff", padding: "6px 12px", borderRadius: 8, textDecoration: "none", fontSize: 13, fontWeight: 600 }}>Ubah</Link>
                    <form action={hapusTestimoni}>
                      <input type="hidden" name="id" value={t.id} />
                      <TombolKonfirmasi label="Hapus" pesan={`Hapus testimoni ${t.name}?`} />
                    </form>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}