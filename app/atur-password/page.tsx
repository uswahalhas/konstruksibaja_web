import Link from "next/link";
import { createHash } from "node:crypto";
import { redirect } from "next/navigation";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";

export const metadata = { title: "Atur Password Baru - PT Agung Rahayu Indosteel" };

const hash = (t: string) => createHash("sha256").update(t).digest("hex");

async function simpan(formData: FormData) {
  "use server";
  const token = String(formData.get("token") ?? "");
  const baru = String(formData.get("baru") ?? "");
  const ulang = String(formData.get("ulang") ?? "");

  const rec = token ? await prisma.passwordResetToken.findUnique({ where: { tokenHash: hash(token) } }) : null;
  if (!rec || rec.expiresAt < new Date()) redirect("/atur-password?error=token");

  if (baru.length < 8) redirect(`/atur-password?token=${token}&error=pendek`);
  if (baru !== ulang) redirect(`/atur-password?token=${token}&error=beda`);

  await prisma.user.update({ where: { id: rec.userId }, data: { passwordHash: await bcrypt.hash(baru, 10) } });
  await prisma.passwordResetToken.deleteMany({ where: { userId: rec.userId } });
  redirect("/login?reset=1");
}

export default async function AturPasswordPage({
  searchParams,
}: {
  searchParams: Promise<{ token?: string; error?: string }>;
}) {
  const { token, error } = await searchParams;
  const rec = token ? await prisma.passwordResetToken.findUnique({ where: { tokenHash: hash(token) } }) : null;
  const valid = !!rec && rec.expiresAt >= new Date();

  const box: React.CSSProperties = { width: "100%", padding: "12px 14px", border: "1px solid #dfe3ee", borderRadius: 10, fontSize: 14, boxSizing: "border-box" };
  const pesan: Record<string, string> = {
    pendek: "Password baru minimal 8 karakter.",
    beda: "Konfirmasi password tidak sama.",
  };

  return (
    <main style={{ minHeight: "70vh", display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }}>
      <div style={{ width: 360, display: "grid", gap: 16 }}>
        {valid ? (
          <form action={simpan} style={{ border: "1px solid #e5e7ef", borderRadius: 16, padding: 32, display: "grid", gap: 14, background: "#fff" }}>
            <h1 style={{ margin: 0, fontSize: 24 }}>Password Baru</h1>
            {error && pesan[error] && <p style={{ margin: 0, color: "#c62828", fontSize: 14 }}>{pesan[error]}</p>}
            <input type="hidden" name="token" value={token} />
            <input name="baru" type="password" placeholder="Password baru (min. 8)" required autoComplete="new-password" style={box} />
            <input name="ulang" type="password" placeholder="Ulangi password baru" required autoComplete="new-password" style={box} />
            <button type="submit" style={{ background: "#1e293b", color: "#fff", border: 0, borderRadius: 8, padding: 14, fontWeight: 600, cursor: "pointer" }}>
              Simpan password
            </button>
          </form>
        ) : (
          <div style={{ border: "1px solid #e5e7ef", borderRadius: 16, padding: 32, display: "grid", gap: 12, background: "#fff" }}>
            <h1 style={{ margin: 0, fontSize: 24 }}>Tautan tidak valid</h1>
            <p style={{ margin: 0, fontSize: 14, color: "#475569" }}>
              Tautan reset salah, sudah dipakai, atau sudah kedaluwarsa. Silakan minta tautan baru.
            </p>
            <Link href="/lupa-password" style={{ color: "#1a5ba8", fontSize: 14 }}>
              Minta tautan baru
            </Link>
          </div>
        )}
      </div>
    </main>
  );
}