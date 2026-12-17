import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import bcrypt from "bcryptjs";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

export const metadata = { title: "Profil Saya" };

async function wajibLogin() {
  const sesi = await auth();
  const u = sesi?.user as { id?: string } | undefined;
  if (!u?.id) redirect("/login");
  return u.id;
}

async function ubahNama(formData: FormData) {
  "use server";
  const id = await wajibLogin();
  const name = String(formData.get("name") ?? "").trim();
  if (name.length < 2) redirect("/admin/profil?error=nama");
  await prisma.user.update({ where: { id }, data: { name } });
  revalidatePath("/admin/profil");
  redirect("/admin/profil?ok=nama");
}

async function ubahPassword(formData: FormData) {
  "use server";
  const id = await wajibLogin();
  const lama = String(formData.get("lama") ?? "");
  const baru = String(formData.get("baru") ?? "");
  const ulang = String(formData.get("ulang") ?? "");
  if (baru.length < 8) redirect("/admin/profil?error=pendek");
  if (baru !== ulang) redirect("/admin/profil?error=beda");
  const user = await prisma.user.findUnique({ where: { id } });
  if (!user) redirect("/login");
  const cocok = await bcrypt.compare(lama, user.passwordHash);
  if (!cocok) redirect("/admin/profil?error=lama");
  await prisma.user.update({ where: { id }, data: { passwordHash: await bcrypt.hash(baru, 10) } });
  redirect("/admin/profil?ok=password");
}

export default async function ProfilPage({ searchParams }: { searchParams: Promise<{ ok?: string; error?: string }> }) {
  const id = await wajibLogin();
  const { ok, error } = await searchParams;
  const user = await prisma.user.findUnique({ where: { id } });
  if (!user) redirect("/login");

  const pesanOk: Record<string, string> = {
    nama: "Nama berhasil diubah. Nama di sidebar akan ikut berubah setelah Anda Keluar lalu login lagi.",
    password: "Password berhasil diganti.",
  };
  const pesanError: Record<string, string> = {
    nama: "Nama minimal 2 karakter.",
    pendek: "Password baru minimal 8 karakter.",
    beda: "Konfirmasi password tidak sama.",
    lama: "Password lama salah.",
  };

  const box: React.CSSProperties = { padding: "10px 12px", border: "1px solid #cbd5e1", borderRadius: 8, fontSize: 14, background: "#fff", width: "100%", boxSizing: "border-box" };
  const kartu: React.CSSProperties = { display: "grid", gap: 10, background: "#fff", border: "1px solid #e5e7ef", borderRadius: 12, padding: 20 };
  const tombol: React.CSSProperties = { background: "#1e293b", color: "#fff", border: 0, borderRadius: 8, padding: "10px 16px", fontWeight: 600, cursor: "pointer", fontSize: 14, justifySelf: "start" };

  return (
    <div style={{ maxWidth: 560, display: "grid", gap: 16 }}>
      <h1 style={{ margin: 0, fontSize: 28 }}>Profil Saya</h1>
      {ok && <p style={{ margin: 0, padding: 12, background: "#dcfce7", borderRadius: 8, color: "#166534", fontSize: 14 }}>{pesanOk[ok] ?? "Tersimpan."}</p>}
      {error && <p style={{ margin: 0, padding: 12, background: "#fee2e2", borderRadius: 8, color: "#991b1b", fontSize: 14 }}>{pesanError[error] ?? "Terjadi kesalahan."}</p>}

      <div style={kartu}>
        <h2 style={{ margin: 0, fontSize: 18 }}>Akun</h2>
        <div style={{ fontSize: 14, color: "#475569" }}>Email: <strong>{user.email}</strong></div>
        <div style={{ fontSize: 14, color: "#475569" }}>Role: <strong>{user.role}</strong></div>
      </div>

      <form action={ubahNama} style={kartu}>
        <h2 style={{ margin: 0, fontSize: 18 }}>Ubah nama</h2>
        <input name="name" defaultValue={user.name} required style={box} />
        <button type="submit" style={tombol}>Simpan nama</button>
      </form>

      <form action={ubahPassword} style={kartu}>
        <h2 style={{ margin: 0, fontSize: 18 }}>Ganti password</h2>
        <input name="lama" type="password" placeholder="Password lama" required style={box} />
        <input name="baru" type="password" placeholder="Password baru (min. 8)" required style={box} />
        <input name="ulang" type="password" placeholder="Ulangi password baru" required style={box} />
        <button type="submit" style={tombol}>Ganti password</button>
      </form>
    </div>
  );
}