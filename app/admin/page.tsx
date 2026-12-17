import { redirect } from "next/navigation";
import { auth } from "@/auth";

export const metadata = { title: "Dashboard Admin" };

const AKSES: Record<string, string> = {
  ADMINISTRATOR: "Anda dapat mengelola seluruh isi website, artikel, dan akun pengguna.",
  EDITOR: "Anda dapat mengubah pengaturan, layanan, project, dan semua artikel blog.",
  PENULIS: "Anda dapat menulis dan mengedit artikel milik Anda sendiri.",
  SUBSCRIBER: "Anda dapat melihat dan mengubah profil Anda sendiri.",
};

export default async function AdminPage() {
  const sesi = await auth();
  if (!sesi?.user) redirect("/login");
  const user = sesi.user as { name?: string | null; role?: string };
  return (
    <div style={{ display: "grid", gap: 12 }}>
      <h1 style={{ margin: 0, fontSize: 28 }}>Dashboard</h1>
      <p style={{ margin: 0 }}>Selamat datang, <b>{user.name}</b>.</p>
      <div style={{ background: "#fff", border: "1px solid #e5e7ef", borderRadius: 12, padding: 20, maxWidth: 560 }}>
        <div style={{ fontSize: 12, color: "#64748b" }}>ROLE ANDA</div>
        <div style={{ fontSize: 20, fontWeight: 700, margin: "4px 0 8px" }}>{user.role}</div>
        <div style={{ fontSize: 14 }}>{AKSES[user.role ?? "SUBSCRIBER"]}</div>
      </div>
    </div>
  );
}