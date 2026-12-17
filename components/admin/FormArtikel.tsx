import Link from "next/link";
import type { Post, PostCategory } from "@prisma/client";
import { simpanArtikel } from "@/app/admin/blog/actions";

export default function FormArtikel({ post, kategori }: { post?: Post; kategori: PostCategory[] }) {
  const box: React.CSSProperties = { padding: "10px 12px", border: "1px solid #cbd5e1", borderRadius: 8, fontSize: 14, background: "#fff", width: "100%", boxSizing: "border-box", fontFamily: "inherit" };
  const label: React.CSSProperties = { fontSize: 13, fontWeight: 600, color: "#334155", display: "grid", gap: 6 };

  return (
    <form action={simpanArtikel} style={{ display: "grid", gap: 14, background: "#fff", border: "1px solid #e5e7ef", borderRadius: 12, padding: 20 }}>
      {post && <input type="hidden" name="id" value={post.id} />}

      <label style={label}>
        Judul
        <input name="title" defaultValue={post?.title ?? ""} required style={box} />
      </label>

      <label style={label}>
        Isi artikel
        <textarea name="content" defaultValue={post?.content ?? ""} required rows={16} style={{ ...box, lineHeight: 1.5 }} />
        <span style={{ fontWeight: 400, color: "#64748b", fontSize: 12 }}>
          Pisahkan paragraf dengan baris kosong. Awali baris dengan "## " untuk subjudul besar, "### " untuk subjudul kecil, dan "- " untuk daftar poin.
        </span>
      </label>

      <label style={label}>
        Ringkasan (opsional, otomatis dari isi bila kosong)
        <textarea name="excerpt" defaultValue={post?.excerpt ?? ""} rows={3} style={box} />
      </label>

      <label style={label}>
        Gambar sampul (alamat gambar, mis. /images/berita-1.jpg)
        <input name="coverUrl" defaultValue={post?.coverUrl ?? ""} style={box} />
      </label>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 14 }}>
        <label style={label}>
          Kategori
          <select name="categoryId" defaultValue={post?.categoryId ?? ""} style={box}>
            <option value="">(tanpa kategori)</option>
            {kategori.map((k) => (
              <option key={k.id} value={k.id}>{k.name}</option>
            ))}
          </select>
        </label>
        <label style={label}>
          Status
          <select name="status" defaultValue={post?.status ?? "DRAFT"} style={box}>
            <option value="DRAFT">Draft (belum tampil)</option>
            <option value="PUBLISHED">Terbit</option>
          </select>
        </label>
      </div>

      <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
        <button type="submit" style={{ background: "#1e293b", color: "#fff", border: 0, borderRadius: 8, padding: "10px 18px", fontWeight: 600, cursor: "pointer", fontSize: 14 }}>
          Simpan
        </button>
        <Link href="/admin/blog" style={{ fontSize: 14, color: "#475569" }}>Batal</Link>
      </div>
    </form>
  );
}