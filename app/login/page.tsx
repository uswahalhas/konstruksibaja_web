import { redirect } from "next/navigation";
import { AuthError } from "next-auth";
import { auth, signIn } from "@/auth";

export const metadata = { title: "Login - PT Agung Rahayu Indosteel" };

async function masuk(formData: FormData) {
  "use server";
  try {
    await signIn("credentials", {
      email: formData.get("email"),
      password: formData.get("password"),
      redirectTo: "/admin",
    });
  } catch (e) {
    if (e instanceof AuthError) redirect("/login?error=1");
    throw e;
  }
}

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const sesi = await auth();
  if (sesi) redirect("/admin");
  const { error } = await searchParams;
  const box: React.CSSProperties = { width: "100%", padding: "12px 14px", border: "1px solid #dfe3ee", borderRadius: 10, fontSize: 14, boxSizing: "border-box" };
  return (
    <main style={{ minHeight: "70vh", display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }}>
      <form action={masuk} style={{ width: 360, border: "1px solid #e5e7ef", borderRadius: 16, padding: 32, display: "grid", gap: 14, background: "#fff" }}>
        <h1 style={{ margin: 0, fontSize: 24 }}>Login Admin</h1>
        {error && <p style={{ margin: 0, color: "#c62828", fontSize: 14 }}>Email atau password salah.</p>}
        <input name="email" type="email" placeholder="Email" required style={box} />
        <input name="password" type="password" placeholder="Password" required style={box} />
        <button type="submit" style={{ background: "#1e293b", color: "#fff", border: 0, borderRadius: 8, padding: 14, fontWeight: 600, cursor: "pointer" }}>Masuk</button>
      </form>
    </main>
  );
}