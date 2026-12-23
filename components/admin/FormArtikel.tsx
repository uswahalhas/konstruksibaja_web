"use client";

import { useState } from "react";
import Link from "next/link";
import type { Post, PostCategory } from "@prisma/client";
import { simpanArtikel } from "@/app/admin/blog/actions";

function slugifyLokal(s: string) {
  return s
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export default function FormArtikel({ post, kategori }: { post?: Post; kategori: PostCategory[] }) {
  const [title, setTitle] = useState(post?.title ?? "");
  const [slug, setSlug] = useState(post?.slug ?? "");
  const [slugManual, setSlugManual] = useState(!!post);
  const [seoTitle, setSeoTitle] = useState(post?.seoTitle ?? "");
  const [seoDesc, setSeoDesc] = useState(post?.seoDescription ?? "");
  const [excerpt, setExcerpt] = useState(post?.excerpt ?? "");
  const [cover, setCover] = useState(post?.coverUrl ?? "");
  const [mengunggah, setMengunggah] = useState(false);
  const [pesanUnggah, setPesanUnggah] = useState("");

  async function unggah(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setMengunggah(true);
    setPesanUnggah("");
    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/upload", { method: "POST", body: fd });
      const data = await res.json();
      if (!res.ok || !data.url) setPesanUnggah(data.error ?? "Gagal mengunggah.");
      else setCover(data.url);
    } catch {
      setPesanUnggah("Gagal mengunggah. Coba lagi.");
    } finally {
      setMengunggah(false);
      e.target.value = "";
    }
  }

  const box: React.CSSProperties = { padding: "10px 12px", border: "1px solid #cbd5e1", borderRadius: 8, fontSize: 14, background: "#fff", width: "100%", boxSizing: "border-box", fontFamily: "inherit" };
  const label: React.CSSProperties = { fontSize: 13, fontWeight: 600, color: "#334155", display: "grid", gap: 6 };
  const hitung = (n: number, maks: number): React.CSSProperties => ({
    fontWeight: 400, fontSize: 12, textAlign: "right", color: n > maks ? "#c62828" : "#64748b",
  });

  const slugTampil = slug || slugifyLokal(title) || "slug-artikel";
  const judulPratinjau = seoTitle || title || "Judul artikel";
  const deskPratinjau = seoDesc || excerpt || "Deskripsi artikel akan tampil di sini.";

  return (
    <form action={simpanArtikel} style={{ display: "grid", gap: 14, background: "#fff", border: "1px solid #e5e7ef", borderRadius: 12, padding: 20 }}>
      {post && <input type="hidden" name="id" value={post.id} />}

      <label style={label}>
        Judul
        <input
          name="title"
          value={title}
          maxLength={200}
          required
          style={box}
          onChange={(e) => {
            setTitle(e.target.value);
            if (!slugManual) setSlug(slugifyLokal(e.target.value));
          }}
        />
        <span style={hitung(title.length, 200)}>{title.length}/200</span>
      </label>

      <label style={label}>
        Slug (alamat artikel)
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <span style={{ fontSize: 13, color: "#64748b", whiteSpace: "nowrap" }}>/blog/</span>
          <input
            name="slug"
            value={slug}
            style={box}
            placeholder="slug-artikel"
            onChange={(e) => {
              setSlugManual(true);
              setSlug(slugifyLokal(e.target.value));
            }}
          />
        </div>
        {post && (
          <span style={{ fontWeight: 400, color: "#b45309", fontSize: 12 }}>
            Mengubah slug artikel yang sudah terbit akan mengubah alamatnya, tautan lama tidak akan berfungsi.
          </span>
        )}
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
        <textarea name="excerpt" value={excerpt} onChange={(e) => setExcerpt(e.target.value)} rows={3} maxLength={320} style={box} />
        <span style={hitung(excerpt.length, 320)}>{excerpt.length}/320</span>
      </label>

      <div style={label}>
        Gambar sampul
        <input
          name="coverUrl"
          value={cover}
          onChange={(e) => setCover(e.target.value)}
          placeholder="https://... atau klik Unggah dari komputer"
          style={box}
        />
        <div style={{ display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" }}>
          <label
            style={{ background: "#1e293b", color: "#fff", borderRadius: 8, padding: "8px 14px", fontSize: 13, fontWeight: 600, cursor: mengunggah ? "wait" : "pointer" }}
          >
            {mengunggah ? "Mengunggah..." : "Unggah dari komputer"}
            <input type="file" accept="image/jpeg,image/png,image/webp" onChange={unggah} disabled={mengunggah} style={{ display: "none" }} />
          </label>
          {cover && (
            <button type="button" onClick={() => setCover("")} style={{ background: "none", border: 0, color: "#c62828", fontSize: 13, cursor: "pointer" }}>
              Hapus gambar
            </button>
          )}
          <span style={{ fontWeight: 400, color: "#64748b", fontSize: 12 }}>JPG, PNG, WebP. Maks. 2 MB.</span>
        </div>
        {pesanUnggah && <span style={{ fontWeight: 400, color: "#c62828", fontSize: 13 }}>{pesanUnggah}</span>}
        {cover && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={cover} alt="Pratinjau sampul" style={{ maxWidth: 320, width: "100%", borderRadius: 8, border: "1px solid #e2e8f0" }} />
        )}
      </div>

      <fieldset style={{ border: "1px solid #e5e7ef", borderRadius: 10, padding: 16, display: "grid", gap: 14 }}>
        <legend style={{ fontSize: 13, fontWeight: 700, color: "#1e293b", padding: "0 6px" }}>SEO</legend>

        <label style={label}>
          Judul SEO (saran maks. 60 karakter, kosong = pakai judul)
          <input name="seoTitle" value={seoTitle} onChange={(e) => setSeoTitle(e.target.value)} style={box} />
          <span style={hitung(seoTitle.length, 60)}>{seoTitle.length}/60</span>
        </label>

        <label style={label}>
          Deskripsi SEO (saran maks. 160 karakter, kosong = pakai ringkasan)
          <textarea name="seoDescription" value={seoDesc} onChange={(e) => setSeoDesc(e.target.value)} rows={3} style={box} />
          <span style={hitung(seoDesc.length, 160)}>{seoDesc.length}/160</span>
        </label>

        <div style={{ background: "#f8fafc", border: "1px solid #e2e8f0", borderRadius: 8, padding: 14 }}>
          <div style={{ fontSize: 12, color: "#64748b", marginBottom: 6 }}>Pratinjau di hasil pencarian Google</div>
          <div style={{ fontSize: 12, color: "#475569" }}>konstruksibaja.co.id › blog › {slugTampil}</div>
          <div style={{ fontSize: 18, color: "#1a0dab", lineHeight: 1.3 }}>{judulPratinjau.slice(0, 70)}</div>
          <div style={{ fontSize: 13, color: "#475569", lineHeight: 1.4 }}>{deskPratinjau.slice(0, 170)}</div>
        </div>
      </fieldset>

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
        <button type="submit" disabled={mengunggah} style={{ background: "#1e293b", color: "#fff", border: 0, borderRadius: 8, padding: "10px 18px", fontWeight: 600, cursor: "pointer", fontSize: 14 }}>
          Simpan
        </button>
        <Link href="/admin/blog" style={{ fontSize: 14, color: "#475569" }}>Batal</Link>
      </div>
    </form>
  );
}