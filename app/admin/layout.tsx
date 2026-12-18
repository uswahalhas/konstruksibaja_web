import Link from "next/link";
import { redirect } from "next/navigation";
import { auth, signOut } from "@/auth";

type Role = "ADMINISTRATOR" | "EDITOR" | "PENULIS" | "SUBSCRIBER";

const MENU: { label: string; href: string; roles: Role[]; siap: boolean }[] = [
  { label: "Dashboard", href: "/admin", roles: ["ADMINISTRATOR", "EDITOR", "PENULIS", "SUBSCRIBER"], siap: true },
  { label: "Pengaturan Situs", href: "/admin/pengaturan", roles: ["ADMINISTRATOR", "EDITOR"], siap: true },
  { label: "Layanan", href: "/admin/layanan", roles: ["ADMINISTRATOR", "EDITOR"], siap: true },
  { label: "Project", href: "/admin/project", roles: ["ADMINISTRATOR", "EDITOR"], siap: true },
  { label: "Testimoni", href: "/admin/testimoni", roles: ["ADMINISTRATOR", "EDITOR"], siap: true },
  { label: "Blog", href: "/admin/blog", roles: ["ADMINISTRATOR", "EDITOR", "PENULIS"], siap: true },
  { label: "Pengguna", href: "/admin/pengguna", roles: ["ADMINISTRATOR"], siap: true },
  { label: "Profil Saya", href: "/admin/profil", roles: ["ADMINISTRATOR", "EDITOR", "PENULIS", "SUBSCRIBER"], siap: true },
];

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const sesi = await auth();
  if (!sesi?.user) redirect("/login");
  const user = sesi.user as { name?: string | null; email?: string | null; role?: Role };
  const role = (user.role ?? "SUBSCRIBER") as Role;

  async function keluar() {
    "use server";
    await signOut({ redirectTo: "/login" });
  }

  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 2147483000, background: "#f1f5f9", display: "flex", overflow: "auto" }}>
      <aside style={{ width: 240, flexShrink: 0, background: "#1e293b", color: "#fff", padding: 20, display: "flex", flexDirection: "column", gap: 6, minHeight: "100%" }}>
        <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 2 }}>PT Agung Rahayu</div>
        <div style={{ fontSize: 12, color: "#94a3b8", marginBottom: 16 }}>Panel Admin</div>
        {MENU.filter((m) => m.roles.includes(role)).map((m) =>
          m.siap ? (
            <Link key={m.href} href={m.href} style={{ color: "#fff", padding: "10px 12px", borderRadius: 8, textDecoration: "none", fontSize: 14 }}>
              {m.label}
            </Link>
          ) : (
            <span key={m.href} style={{ color: "#64748b", padding: "10px 12px", fontSize: 14 }}>
              {m.label} <small>(segera)</small>
            </span>
          )
        )}
        <div style={{ marginTop: "auto", paddingTop: 20, borderTop: "1px solid #334155", fontSize: 13 }}>
          <div style={{ fontWeight: 600 }}>{user.name}</div>
          <div style={{ color: "#94a3b8", fontSize: 12, marginBottom: 10 }}>{role}</div>
          <Link href="/" target="_blank" style={{ color: "#cbd5e1", fontSize: 13, display: "block", marginBottom: 10 }}>
            Lihat website
          </Link>
          <form action={keluar}>
            <button type="submit" style={{ width: "100%", background: "#c62828", color: "#fff", border: 0, borderRadius: 8, padding: "10px", fontWeight: 600, cursor: "pointer" }}>
              Keluar
            </button>
          </form>
        </div>
      </aside>
      <section style={{ flex: 1, padding: 32, minWidth: 0 }}>{children}</section>
    </div>
  );
}