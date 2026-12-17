import { redirect } from "next/navigation";
import { auth, signOut } from "@/auth";

export const metadata = { title: "Dashboard Admin" };

export default async function AdminPage() {
  const sesi = await auth();
  if (!sesi?.user) redirect("/login");
  const user = sesi.user as { name?: string | null; email?: string | null; role?: string };

  async function keluar() {
    "use server";
    await signOut({ redirectTo: "/login" });
  }

  return (
    <main style={{ maxWidth: 1000, margin: "0 auto", padding: "40px 20px", display: "grid", gap: 16 }}>
      <h1 style={{ margin: 0, fontSize: 28 }}>Dashboard Admin</h1>
      <p style={{ margin: 0 }}>
        Halo, <b>{user.name}</b> ({user.email}). Role: <b>{user.role}</b>
      </p>
      <form action={keluar}>
        <button type="submit" style={{ background: "#c62828", color: "#fff", border: 0, borderRadius: 8, padding: "10px 18px", fontWeight: 600, cursor: "pointer" }}>
          Keluar
        </button>
      </form>
    </main>
  );
}