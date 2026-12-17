import Link from "next/link";
import type { Project, ProjectCategory } from "@prisma/client";
import { simpanProject } from "@/app/admin/project/actions";

export default function FormProject({ project, kategori }: { project?: Project; kategori: ProjectCategory[] }) {
  const box: React.CSSProperties = { padding: "10px 12px", border: "1px solid #cbd5e1", borderRadius: 8, fontSize: 14, background: "#fff", width: "100%", boxSizing: "border-box", fontFamily: "inherit" };
  const label: React.CSSProperties = { fontSize: 13, fontWeight: 600, color: "#334155", display: "grid", gap: 6 };
  const cek: React.CSSProperties = { display: "flex", gap: 8, alignItems: "center", fontSize: 14, fontWeight: 600, color: "#334155" };

  return (
    <form action={simpanProject} style={{ display: "grid", gap: 14, background: "#fff", border: "1px solid #e5e7ef", borderRadius: 12, padding: 20 }}>
      {project && <input type="hidden" name="id" value={project.id} />}

      <label style={label}>
        Nama project
        <input name="title" defaultValue={project?.title ?? ""} required style={box} />
      </label>

      <label style={label}>
        Kategori
        <select name="categoryId" defaultValue={project?.categoryId ?? kategori[0]?.id ?? ""} required style={box}>
          {kategori.map((k) => (
            <option key={k.id} value={k.id}>{k.name}</option>
          ))}
        </select>
      </label>

      <label style={label}>
        Deskripsi
        <textarea name="description" defaultValue={project?.description ?? ""} rows={8} style={{ ...box, lineHeight: 1.5 }} />
      </label>

      <label style={label}>
        Gambar (alamat gambar, mis. /images/proyek-1.jpg)
        <input name="imageUrl" defaultValue={project?.imageUrl ?? ""} style={box} />
      </label>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 14 }}>
        <label style={label}>
          Lokasi
          <input name="location" defaultValue={project?.location ?? ""} style={box} />
        </label>
        <label style={label}>
          Tahun
          <input name="year" type="number" defaultValue={project?.year ?? ""} style={box} />
        </label>
      </div>

      <label style={cek}>
        <input name="isFeatured" type="checkbox" defaultChecked={project?.isFeatured ?? false} />
        Jadikan Proyek Unggulan (tampil di Beranda)
      </label>
      <label style={cek}>
        <input name="isPublished" type="checkbox" defaultChecked={project?.isPublished ?? true} />
        Tampilkan di website
      </label>

      <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
        <button type="submit" style={{ background: "#1e293b", color: "#fff", border: 0, borderRadius: 8, padding: "10px 18px", fontWeight: 600, cursor: "pointer", fontSize: 14 }}>
          Simpan
        </button>
        <Link href="/admin/project" style={{ fontSize: 14, color: "#475569" }}>Batal</Link>
      </div>
    </form>
  );
}