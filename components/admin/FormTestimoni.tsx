import Link from "next/link";
import type { Testimonial } from "@prisma/client";
import { simpanTestimoni } from "@/app/admin/testimoni/actions";

export default function FormTestimoni({ item }: { item?: Testimonial }) {
  const box: React.CSSProperties = { padding: "10px 12px", border: "1px solid #cbd5e1", borderRadius: 8, fontSize: 14, background: "#fff", width: "100%", boxSizing: "border-box", fontFamily: "inherit" };
  const label: React.CSSProperties = { fontSize: 13, fontWeight: 600, color: "#334155", display: "grid", gap: 6 };

  return (
    <form action={simpanTestimoni} style={{ display: "grid", gap: 12, background: "#fff", border: "1px solid #e5e7ef", borderRadius: 12, padding: 20 }}>
      {item && <input type="hidden" name="id" value={item.id} />}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 12 }}>
        <label style={label}>Nama<input name="name" defaultValue={item?.name ?? ""} required style={box} /></label>
        <label style={label}>Jabatan / usaha<input name="jobTitle" defaultValue={item?.jobTitle ?? ""} required style={box} /></label>
        <label style={label}>Kota<input name="city" defaultValue={item?.city ?? ""} style={box} /></label>
        <label style={label}>Foto (mis. /images/avatar-rina.png)<input name="photoUrl" defaultValue={item?.photoUrl ?? ""} style={box} /></label>
        <label style={label}>Urutan<input name="sortOrder" type="number" defaultValue={item?.sortOrder ?? 0} style={box} /></label>
      </div>
      <label style={label}>Isi testimoni<textarea name="quote" defaultValue={item?.quote ?? ""} required rows={4} style={box} /></label>
      <label style={{ display: "flex", gap: 8, alignItems: "center", fontSize: 14, fontWeight: 600, color: "#334155" }}>
        <input name="isPublished" type="checkbox" defaultChecked={item?.isPublished ?? true} /> Tampilkan di website
      </label>
      <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
        <button type="submit" style={{ background: "#1e293b", color: "#fff", border: 0, borderRadius: 8, padding: "10px 18px", fontWeight: 600, cursor: "pointer", fontSize: 14 }}>Simpan</button>
        {item && <Link href="/admin/testimoni" style={{ fontSize: 14, color: "#475569" }}>Batal</Link>}
      </div>
    </form>
  );
}