import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import bcrypt from "bcryptjs";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import TombolHapus from "@/components/admin/TombolHapus";

export const metadata = { title: "Kelola Pengguna" };

const ROLES = ["ADMINISTRATOR", "EDITOR", "PENULIS", "SUBSCRIBER"] as const;
type Role = (typeof ROLES)[number];

async function wajibAdmin() {
  const sesi = await auth();
  const u = sesi?.user as { id?: string; role?: string } | undefined;
  if (!u?.id) redirect("/login");
  if (u.role !== "ADMINISTRATOR") redirect("/admin");
  return u.id;
}

async function tambah(formData: FormData) {
  "use server";
  await wajibAdmin();
  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const password = String(formData.get("password") ?? "");
  const role = String(formData.get("role") ?? "") as Role;
  if (!name || !email.includes("@")) redirect("/admin/pengguna?error=data");
  if (password.length < 8) redirect("/admin/pengguna?error=password");
  if (!ROLES.includes(role)) redirect("/admin/pengguna?error=data");
  const ada = await prisma.user.findUnique({ where: { email } });
  if (ada) redirect("/admin/pengguna?error=email");
  await prisma.user.create({ data: { name, email, role, passwordHash: await bcrypt.hash(password, 10) } });
  revalidatePath("/admin/pengguna");
  redirect("/admin/pengguna?ok=tambah");
}

async function ubahRole(formData: FormData) {
  "use server";
  const saya = await wajibAdmin();
  const id = String(formData.get("id"));
  const role = String(formData.get("role")) as Role;
  if (id === saya) redirect("/admin/pengguna?error=diri");
  if (!ROLES.includes(role)) redirect("/admin/pengguna?error=data");
  await prisma.user.update({ where: { id }, data: { role } });
  revalidatePath("/admin/pengguna");
  redirect("/admin/pengguna?ok=role");
}

async function ubahStatus(formData: FormData) {
  "use server";
  const saya = await wajibAdmin();
  const id = String(formData.get("id"));
  const aktif = String(formData.get("aktif")) === "1";
  if (id === saya) redirect("/admin/pengguna?error=diri");
  await prisma.user.update({ where: { id }, data: { isActive: aktif } });
  revalidatePath("/admin/pengguna");
  redirect("/admin/pengguna?ok=status");
}

async function hapus(formData: FormData) {
  "use server";
  const saya = await wajibAdmin();
  const id = String(formData.get("id"));
  if (id === saya) redirect("/admin/pengguna?error=diri");
  const jumlah = await prisma.post.count({ where: { authorId: id } });
  if (jumlah > 0) redirect("/admin/pengguna?error=artikel");
  await prisma.user.delete({ where: { id } });
  revalidatePath("/admin/pengguna");
  redirect("/admin/pengguna?ok=hapus");
}

export default async function PenggunaPage({ searchParams }: { searchParams: Promise<{ ok?: string; error?: string }> }) {
  const saya = await wajibAdmin();
  const { ok, error } = await searchParams;
  const users = await prisma.user.findMany({ orderBy: { createdAt: "asc" } });

  const pesanError: Record<string, string> = {
    data: "Data tidak lengkap atau tidak valid.",
    password: "Password minimal 8 karakter.",
    email: "Email sudah terdaftar.",
    diri: "Anda tidak bisa mengubah, menonaktifkan, atau menghapus akun Anda sendiri.",
    artikel: "Akun ini sudah punya artikel, jadi tidak bisa dihapus. Gunakan Nonaktifkan.",
  };

  const box: React.CSSProperties = { padding: "10px 12px", border: "1px solid #cbd5e1", borderRadius: 8, fontSize: 14, background: "#fff" };
  const tombol: React.CSSProperties = { background: "#1e293b", color: "#fff", border: 0, borderRadius: 8, padding: "8px 14px", fontWeight: 600, cursor: "pointer", fontSize: 13 };

  return (
    <div style={{ maxWidth: 900, display: "grid", gap: 16 }}>
      <h1 style={{ margin: 0, fontSize: 28 }}>Kelola Pengguna</h1>
      {ok && <p style={{ margin: 0, padding: 12, background: "#dcfce7", borderRadius: 8, color: "#166534", fontSize: 14 }}>Perubahan berhasil disimpan.</p>}
      {error && <p style={{ margin: 0, padding: 12, background: "#fee2e2", borderRadius: 8, color: "#991b1b", fontSize: 14 }}>{pesanError[error] ?? "Terjadi kesalahan."}</p>}

      <form action={tambah} style={{ display: "grid", gap: 10, background: "#fff", border: "1px solid #e5e7ef", borderRadius: 12, padding: 20 }}>
        <h2 style={{ margin: 0, fontSize: 18 }}>Tambah akun</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 10 }}>
          <input name="name" placeholder="Nama" required style={box} />
          <input name="email" type="email" placeholder="Email" required style={box} />
          <input name="password" type="password" placeholder="Password (min. 8)" required style={box} />
          <select name="role" defaultValue="PENULIS" style={box}>
            {ROLES.map((r) => <option key={r} value={r}>{r}</option>)}
          </select>
        </div>
        <div><button type="submit" style={tombol}>Tambah</button></div>
      </form>

      <div style={{ background: "#fff", border: "1px solid #e5e7ef", borderRadius: 12, padding: 20, overflowX: "auto" }}>
        <h2 style={{ margin: "0 0 12px", fontSize: 18 }}>Daftar akun ({users.length})</h2>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14 }}>
          <thead>
            <tr style={{ textAlign: "left", color: "#64748b", fontSize: 12 }}>
              <th style={{ padding: 8 }}>Nama</th><th style={{ padding: 8 }}>Email</th><th style={{ padding: 8 }}>Role</th><th style={{ padding: 8 }}>Status</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u.id} style={{ borderTop: "1px solid #e5e7ef" }}>
                <td style={{ padding: 8 }}>{u.name}{u.id === saya && " (Anda)"}</td>
                <td style={{ padding: 8 }}>{u.email}</td>
                <td style={{ padding: 8 }}>
                  {u.id === saya ? u.role : (
                    <form action={ubahRole} style={{ display: "flex", gap: 6 }}>
                      <input type="hidden" name="id" value={u.id} />
                      <select name="role" defaultValue={u.role} style={{ ...box, padding: "6px 8px" }}>
                        {ROLES.map((r) => <option key={r} value={r}>{r}</option>)}
                      </select>
                      <button type="submit" style={tombol}>Simpan</button>
                    </form>
                  )}
                </td>
                <td style={{ padding: 8 }}>
                  {u.id === saya ? "Aktif" : (
                    <div style={{ display: "flex", gap: 6 }}><form action={ubahStatus}>
                      <input type="hidden" name="id" value={u.id} />
                      <input type="hidden" name="aktif" value={u.isActive ? "0" : "1"} />
                      <button type="submit" style={{ ...tombol, background: u.isActive ? "#c62828" : "#2e7d32" }}>
                        {u.isActive ? "Nonaktifkan" : "Aktifkan"}
                      </button>
                    </form><form action={hapus}><input type="hidden" name="id" value={u.id} /><TombolHapus nama={u.name} /></form></div>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}