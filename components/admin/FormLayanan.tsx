import Link from "next/link";
import type { Service } from "@prisma/client";
import { simpanLayanan } from "@/app/admin/layanan/actions";

export default function FormLayanan({ layanan }: { layanan?: Service }) {
  const box: React.CSSProperties = { padding: "10px 12px", border: "1px solid #cbd5e1", borderRadius: 8, fontSize: 14, background: "#fff", width: "100%", boxSizing: "border-box", fontFamily: "inherit" };
  const label: React.CSSProperties = { fontSize: 13, fontWeight: 600, color: "#334155", display: "grid", gap: 6 };

  return (
    <form action={simpanLayanan} style={{ display: "grid", gap: 14, background: "#fff", border: "1px solid #e5e7ef", borderRadius: 12, padding: 20 }}>
      {layanan && <input type="hidden" name="id" value={layanan.id} />}

      <label style={label}>
        Nama layanan
        <input name="name" defaultValue={layanan?.name ?? ""} required style={box} />
      </label>

      <label style={label}>
        Ringkasan (tampil di kartu)
        <textarea name="excerpt" defaultValue={layanan?.excerpt ?? ""} rows={3} style={box} />
      </label>

      <label style={label}>
        Deskripsi lengkap
        <textarea name="description" defaultValue={layanan?.description ?? ""} rows={10} style={{ ...box, lineHeight: 1.5 }} />
      </label>

      <label style={label}>
        Gambar (alamat gambar, mis. /images/proyek-1.jpg)
        <input name="imageUrl" defaultValue={layanan?.imageUrl ?? ""} style={box} />
      </label>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 14 }}>
        <label style={label}>
          Urutan tampil (angka kecil tampil lebih dulu)
          <input name="sortOrder" type="number" defaultValue={layanan?.sortOrder ?? 0} style={box} />
        </label>
        <label style={{ ...label, alignContent: "end" }}>
          <span style={{ display: "flex", gap: 8, alignItems: "center", fontWeight: 600 }}>
            <input name="isPublished" type="checkbox" defaultChecked={layanan?.isPublished ?? true} />
            Tampilkan di website
          </span>
        </label>
      </div>

      <label style={label}>
        Judul SEO (opsional)
        <input name="seoTitle" defaultValue={layanan?.seoTitle ?? ""} style={box} />
      </label>
      <label style={label}>
        Deskripsi SEO (opsional)
        <textarea name="seoDescription" defaultValue={layanan?.seoDescription ?? ""} rows={2} style={box} />
      </label>

      <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
        <button type="submit" style={{ background: "#1e293b", color: "#fff", border: 0, borderRadius: 8, padding: "10px 18px", fontWeight: 600, cursor: "pointer", fontSize: 14 }}>
          Simpan
        </button>
        <Link href="/admin/layanan" style={{ fontSize: 14, color: "#475569" }}>Batal</Link>
      </div>
    </form>
  );
}