import { redirect } from "next/navigation";
import { revalidatePath, revalidateTag } from "next/cache";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

export const metadata = { title: "Pengaturan Situs" };

const BOLEH = ["ADMINISTRATOR", "EDITOR"];

async function simpan(formData: FormData) {
  "use server";
  const sesi = await auth();
  const role = (sesi?.user as { role?: string } | undefined)?.role;
  if (!sesi?.user || !role || !BOLEH.includes(role)) redirect("/login");

  const teks = (k: string) => String(formData.get(k) ?? "").trim();
  let wa = teks("whatsapp").replace(/\D/g, "");
  if (wa.startsWith("0")) wa = "62" + wa.slice(1);
  if (wa.length < 10) redirect("/admin/pengaturan?error=wa");

  const data = {
    siteName: teks("siteName") || "PT Agung Rahayu Indosteel",
    tagline: teks("tagline") || undefined,
    whatsapp: wa,
    waMsgConsult: teks("waMsgConsult") || undefined,
    waMsgOrder: teks("waMsgOrder") || undefined,
    phone: teks("phone") || null,
    email: teks("email") || null,
    address: teks("address") || null,
    mapsUrl: teks("mapsUrl") || null,
    footerText: teks("footerText") || null,
  };

  await prisma.setting.upsert({ where: { id: 1 }, update: data, create: { id: 1, ...data } });
  revalidateTag("settings");
  revalidatePath("/", "layout");
  redirect("/admin/pengaturan?ok=1");
}

export default async function PengaturanPage({ searchParams }: { searchParams: Promise<{ ok?: string; error?: string }> }) {
  const sesi = await auth();
  const role = (sesi?.user as { role?: string } | undefined)?.role;
  if (!sesi?.user) redirect("/login");
  if (!role || !BOLEH.includes(role)) redirect("/admin");

  const { ok, error } = await searchParams;
  const s = (await prisma.setting.findUnique({ where: { id: 1 } })) ?? (await prisma.setting.create({ data: { id: 1 } }));

  const box: React.CSSProperties = { width: "100%", padding: "10px 12px", border: "1px solid #cbd5e1", borderRadius: 8, fontSize: 14, boxSizing: "border-box", background: "#fff" };
  const label: React.CSSProperties = { display: "grid", gap: 6, fontSize: 13, fontWeight: 600, color: "#334155" };

  return (
    <div style={{ maxWidth: 640, display: "grid", gap: 16 }}>
      <h1 style={{ margin: 0, fontSize: 28 }}>Pengaturan Situs</h1>
      {ok && <p style={{ margin: 0, padding: 12, background: "#dcfce7", borderRadius: 8, color: "#166534", fontSize: 14 }}>Pengaturan berhasil disimpan. Refresh website untuk melihat perubahannya.</p>}
      {error && <p style={{ margin: 0, padding: 12, background: "#fee2e2", borderRadius: 8, color: "#991b1b", fontSize: 14 }}>Nomor WhatsApp tidak valid. Contoh: 085282031808 atau 6285282031808.</p>}
      <form action={simpan} style={{ display: "grid", gap: 14, background: "#fff", border: "1px solid #e5e7ef", borderRadius: 12, padding: 24 }}>
        <label style={label}>Nama perusahaan<input name="siteName" defaultValue={s.siteName} style={box} /></label>
        <label style={label}>Tagline<input name="tagline" defaultValue={s.tagline} style={box} /></label>
        <label style={label}>Nomor WhatsApp<input name="whatsapp" defaultValue={s.whatsapp} style={box} /></label>
        <label style={label}>Pesan WA: konsultasi<textarea name="waMsgConsult" defaultValue={s.waMsgConsult} rows={3} style={box} /></label>
        <label style={label}>Pesan WA: pemesanan<textarea name="waMsgOrder" defaultValue={s.waMsgOrder} rows={3} style={box} /></label>
        <label style={label}>Telepon<input name="phone" defaultValue={s.phone ?? ""} style={box} /></label>
        <label style={label}>Email<input name="email" type="email" defaultValue={s.email ?? ""} style={box} /></label>
        <label style={label}>Alamat<textarea name="address" defaultValue={s.address ?? ""} rows={3} style={box} /></label>
        <label style={label}>Link Google Maps (opsional)<input name="mapsUrl" defaultValue={s.mapsUrl ?? ""} style={box} /></label>
        <label style={label}>Teks footer (opsional)<textarea name="footerText" defaultValue={s.footerText ?? ""} rows={2} style={box} /></label>
        <button type="submit" style={{ background: "#1e293b", color: "#fff", border: 0, borderRadius: 8, padding: 14, fontWeight: 600, cursor: "pointer" }}>Simpan</button>
      </form>
    </div>
  );
}