import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { wajibEditor } from "@/lib/admin-guard";
import { hapusProject, tambahKategori, hapusKategori } from "./actions";
import TombolKonfirmasi from "@/components/admin/TombolKonfirmasi";

export const metadata = { title: "Kelola Project" };

export default async function ProjectAdminPage({ searchParams }: { searchParams: Promise<{ ok?: string; error?: string }> }) {
  await wajibEditor();
  const { ok, error } = await searchParams;

  const projects = await prisma.project.findMany({ include: { category: true }, orderBy: { createdAt: "desc" } });
  const kategori = await prisma.projectCategory.findMany({ orderBy: { sortOrder: "asc" }, include: { _count: { select: { projects: true } } } });

  const pesanOk: Record<string, string> = { simpan: "Project berhasil disimpan.", hapus: "Project berhasil dihapus.", kategori: "Kategori berhasil diperbarui." };
  const pesanError: Record<string, string> = {
    kategori: "Nama kategori wajib diisi.",
    kembar: "Kategori dengan nama itu sudah ada.",
    dipakai: "Kategori masih dipakai project, jadi tidak bisa dihapus.",
  };

  const kartu: React.CSSProperties = { background: "#fff", border: "1px solid #e5e7ef", borderRadius: 12, padding: 20, overflowX: "auto" };
  const box: React.CSSProperties = { padding: "10px 12px", border: "1px solid #cbd5e1", borderRadius: 8, fontSize: 14, background: "#fff" };

  return (
    <div style={{ maxWidth: 1000, display: "grid", gap: 16 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 10 }}>
        <h1 style={{ margin: 0, fontSize: 28 }}>Kelola Project</h1>
        <Link href="/admin/project/baru" style={{ background: "#1e293b", color: "#fff", padding: "10px 16px", borderRadius: 8, textDecoration: "none", fontSize: 14, fontWeight: 600 }}>
          + Tambah project
        </Link>
      </div>

      {ok && <p style={{ margin: 0, padding: 12, background: "#dcfce7", borderRadius: 8, color: "#166534", fontSize: 14 }}>{pesanOk[ok] ?? "Tersimpan."}</p>}
      {error && <p style={{ margin: 0, padding: 12, background: "#fee2e2", borderRadius: 8, color: "#991b1b", fontSize: 14 }}>{pesanError[error] ?? "Terjadi kesalahan."}</p>}

      <div style={kartu}>
        <h2 style={{ margin: "0 0 12px", fontSize: 18 }}>Daftar project ({projects.length})</h2>
        {projects.length === 0 ? (
          <p style={{ color: "#64748b", fontSize: 14 }}>Belum ada project.</p>
        ) : (
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14 }}>
            <thead>
              <tr style={{ textAlign: "left", color: "#64748b", fontSize: 12 }}>
                <th style={{ padding: 8 }}>Nama</th>
                <th style={{ padding: 8 }}>Kategori</th>
                <th style={{ padding: 8 }}>Unggulan</th>
                <th style={{ padding: 8 }}>Status</th>
                <th style={{ padding: 8 }}>Aksi</th>
              </tr>
            </thead>
            <tbody>
              {projects.map((p) => (
                <tr key={p.id} style={{ borderTop: "1px solid #e5e7ef" }}>
                  <td style={{ padding: 8 }}>{p.title}</td>
                  <td style={{ padding: 8 }}>{p.category.name}</td>
                  <td style={{ padding: 8 }}>{p.isFeatured ? "Ya" : "-"}</td>
                  <td style={{ padding: 8 }}>
                    <span style={{ padding: "3px 8px", borderRadius: 999, fontSize: 12, fontWeight: 600, background: p.isPublished ? "#dcfce7" : "#fef3c7", color: p.isPublished ? "#166534" : "#92400e" }}>
                      {p.isPublished ? "Tampil" : "Disembunyikan"}
                    </span>
                  </td>
                  <td style={{ padding: 8 }}>
                    <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
                      <Link href={`/admin/project/${p.id}`} style={{ background: "#1e293b", color: "#fff", padding: "6px 12px", borderRadius: 8, textDecoration: "none", fontSize: 13, fontWeight: 600 }}>
                        Ubah
                      </Link>
                      <form action={hapusProject}>
                        <input type="hidden" name="id" value={p.id} />
                        <TombolKonfirmasi label="Hapus" pesan={`Hapus project "${p.title}"?`} />
                      </form>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      <div style={kartu}>
        <h2 style={{ margin: "0 0 12px", fontSize: 18 }}>Kategori project ({kategori.length})</h2>
        <form action={tambahKategori} style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 14 }}>
          <input name="name" placeholder="Nama kategori baru" required style={{ ...box, flex: 1, minWidth: 200 }} />
          <button type="submit" style={{ background: "#1e293b", color: "#fff", border: 0, borderRadius: 8, padding: "10px 16px", fontWeight: 600, cursor: "pointer", fontSize: 14 }}>
            Tambah kategori
          </button>
        </form>
        <ul style={{ margin: 0, padding: 0, listStyle: "none", display: "grid", gap: 8 }}>
          {kategori.map((k) => (
            <li key={k.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderTop: "1px solid #e5e7ef", paddingTop: 8, fontSize: 14 }}>
              <span>{k.name} <span style={{ color: "#94a3b8", fontSize: 12 }}>({k._count.projects} project)</span></span>
              <form action={hapusKategori}>
                <input type="hidden" name="id" value={k.id} />
                <TombolKonfirmasi label="Hapus" pesan={`Hapus kategori "${k.name}"?`} />
              </form>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}