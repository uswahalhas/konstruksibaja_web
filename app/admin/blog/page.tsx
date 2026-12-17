import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { bisaKelolaSemua, wajibStaf } from "@/lib/blog-admin";
import { hapusArtikel } from "./actions";
import TombolKonfirmasi from "@/components/admin/TombolKonfirmasi";

export const metadata = { title: "Kelola Blog" };

export default async function BlogAdminPage({ searchParams }: { searchParams: Promise<{ ok?: string; error?: string }> }) {
  const saya = await wajibStaf();
  const semua = bisaKelolaSemua(saya.role);
  const { ok, error } = await searchParams;

  const posts = await prisma.post.findMany({
    where: semua ? {} : { authorId: saya.id },
    include: { author: true, category: true },
    orderBy: { updatedAt: "desc" },
  });

  const pesanOk: Record<string, string> = { simpan: "Artikel berhasil disimpan.", hapus: "Artikel berhasil dihapus." };
  const pesanError: Record<string, string> = { akses: "Anda hanya bisa mengubah atau menghapus artikel milik Anda sendiri." };

  return (
    <div style={{ maxWidth: 1000, display: "grid", gap: 16 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 10 }}>
        <h1 style={{ margin: 0, fontSize: 28 }}>Kelola Blog</h1>
        <Link href="/admin/blog/baru" style={{ background: "#1e293b", color: "#fff", padding: "10px 16px", borderRadius: 8, textDecoration: "none", fontSize: 14, fontWeight: 600 }}>
          + Tulis artikel
        </Link>
      </div>
      <p style={{ margin: 0, fontSize: 14, color: "#64748b" }}>
        {semua ? "Anda dapat mengelola semua artikel." : "Anda hanya melihat dan mengelola artikel milik Anda sendiri."}
      </p>

      {ok && <p style={{ margin: 0, padding: 12, background: "#dcfce7", borderRadius: 8, color: "#166534", fontSize: 14 }}>{pesanOk[ok] ?? "Tersimpan."}</p>}
      {error && <p style={{ margin: 0, padding: 12, background: "#fee2e2", borderRadius: 8, color: "#991b1b", fontSize: 14 }}>{pesanError[error] ?? "Terjadi kesalahan."}</p>}

      <div style={{ background: "#fff", border: "1px solid #e5e7ef", borderRadius: 12, padding: 20, overflowX: "auto" }}>
        <h2 style={{ margin: "0 0 12px", fontSize: 18 }}>Daftar artikel ({posts.length})</h2>
        {posts.length === 0 ? (
          <p style={{ color: "#64748b", fontSize: 14 }}>Belum ada artikel.</p>
        ) : (
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14 }}>
            <thead>
              <tr style={{ textAlign: "left", color: "#64748b", fontSize: 12 }}>
                <th style={{ padding: 8 }}>Judul</th>
                <th style={{ padding: 8 }}>Penulis</th>
                <th style={{ padding: 8 }}>Kategori</th>
                <th style={{ padding: 8 }}>Status</th>
                <th style={{ padding: 8 }}>Diubah</th>
                <th style={{ padding: 8 }}>Aksi</th>
              </tr>
            </thead>
            <tbody>
              {posts.map((p) => {
                const boleh = semua || p.authorId === saya.id;
                return (
                  <tr key={p.id} style={{ borderTop: "1px solid #e5e7ef" }}>
                    <td style={{ padding: 8, maxWidth: 320 }}>{p.title}</td>
                    <td style={{ padding: 8 }}>{p.author.name}</td>
                    <td style={{ padding: 8 }}>{p.category?.name ?? "-"}</td>
                    <td style={{ padding: 8 }}>
                      <span style={{ padding: "3px 8px", borderRadius: 999, fontSize: 12, fontWeight: 600, background: p.status === "PUBLISHED" ? "#dcfce7" : "#fef3c7", color: p.status === "PUBLISHED" ? "#166534" : "#92400e" }}>
                        {p.status === "PUBLISHED" ? "Terbit" : "Draft"}
                      </span>
                    </td>
                    <td style={{ padding: 8, whiteSpace: "nowrap" }}>{p.updatedAt.toLocaleDateString("id-ID")}</td>
                    <td style={{ padding: 8 }}>
                      {boleh ? (
                        <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
                          <Link href={`/admin/blog/${p.id}`} style={{ background: "#1e293b", color: "#fff", padding: "6px 12px", borderRadius: 8, textDecoration: "none", fontSize: 13, fontWeight: 600 }}>
                            Ubah
                          </Link>
                          <form action={hapusArtikel}>
                            <input type="hidden" name="id" value={p.id} />
                            <TombolKonfirmasi label="Hapus" pesan={`Hapus artikel "${p.title}"? Tindakan ini tidak bisa dibatalkan.`} />
                          </form>
                        </div>
                      ) : (
                        <span style={{ color: "#94a3b8", fontSize: 12 }}>Hanya lihat</span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}