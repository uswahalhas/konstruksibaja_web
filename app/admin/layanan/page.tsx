import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { wajibEditor } from "@/lib/admin-guard";
import { hapusLayanan } from "./actions";
import TombolKonfirmasi from "@/components/admin/TombolKonfirmasi";

export const metadata = { title: "Kelola Layanan" };

export default async function LayananAdminPage({ searchParams }: { searchParams: Promise<{ ok?: string }> }) {
  await wajibEditor();
  const { ok } = await searchParams;
  const items = await prisma.service.findMany({ orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }] });
  const pesanOk: Record<string, string> = { simpan: "Layanan berhasil disimpan.", hapus: "Layanan berhasil dihapus." };

  return (
    <div style={{ maxWidth: 900, display: "grid", gap: 16 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 10 }}>
        <h1 style={{ margin: 0, fontSize: 28 }}>Kelola Layanan</h1>
        <Link href="/admin/layanan/baru" style={{ background: "#1e293b", color: "#fff", padding: "10px 16px", borderRadius: 8, textDecoration: "none", fontSize: 14, fontWeight: 600 }}>
          + Tambah layanan
        </Link>
      </div>
      {ok && <p style={{ margin: 0, padding: 12, background: "#dcfce7", borderRadius: 8, color: "#166534", fontSize: 14 }}>{pesanOk[ok] ?? "Tersimpan."}</p>}

      <div style={{ background: "#fff", border: "1px solid #e5e7ef", borderRadius: 12, padding: 20, overflowX: "auto" }}>
        <h2 style={{ margin: "0 0 12px", fontSize: 18 }}>Daftar layanan ({items.length})</h2>
        {items.length === 0 ? (
          <p style={{ color: "#64748b", fontSize: 14 }}>Belum ada layanan.</p>
        ) : (
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14 }}>
            <thead>
              <tr style={{ textAlign: "left", color: "#64748b", fontSize: 12 }}>
                <th style={{ padding: 8 }}>Urutan</th>
                <th style={{ padding: 8 }}>Nama</th>
                <th style={{ padding: 8 }}>Status</th>
                <th style={{ padding: 8 }}>Aksi</th>
              </tr>
            </thead>
            <tbody>
              {items.map((s) => (
                <tr key={s.id} style={{ borderTop: "1px solid #e5e7ef" }}>
                  <td style={{ padding: 8 }}>{s.sortOrder}</td>
                  <td style={{ padding: 8 }}>{s.name}</td>
                  <td style={{ padding: 8 }}>
                    <span style={{ padding: "3px 8px", borderRadius: 999, fontSize: 12, fontWeight: 600, background: s.isPublished ? "#dcfce7" : "#fef3c7", color: s.isPublished ? "#166534" : "#92400e" }}>
                      {s.isPublished ? "Tampil" : "Disembunyikan"}
                    </span>
                  </td>
                  <td style={{ padding: 8 }}>
                    <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
                      <Link href={`/admin/layanan/${s.id}`} style={{ background: "#1e293b", color: "#fff", padding: "6px 12px", borderRadius: 8, textDecoration: "none", fontSize: 13, fontWeight: 600 }}>
                        Ubah
                      </Link>
                      <form action={hapusLayanan}>
                        <input type="hidden" name="id" value={s.id} />
                        <TombolKonfirmasi label="Hapus" pesan={`Hapus layanan "${s.name}"?`} />
                      </form>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}