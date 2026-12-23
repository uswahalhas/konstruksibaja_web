import Link from "next/link";
import { createHash, randomBytes } from "node:crypto";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { kirimEmail } from "@/lib/email";

export const metadata = { title: "Lupa Password - PT Agung Rahayu Indosteel" };

async function minta(formData: FormData) {
  "use server";
  const email = String(formData.get("email") ?? "").trim().toLowerCase();

  if (email) {
    const user = await prisma.user.findUnique({ where: { email } });
    if (user && user.isActive) {
      const token = randomBytes(32).toString("hex");
      const tokenHash = createHash("sha256").update(token).digest("hex");
      await prisma.passwordResetToken.deleteMany({ where: { userId: user.id } });
      await prisma.passwordResetToken.create({
        data: { userId: user.id, tokenHash, expiresAt: new Date(Date.now() + 60 * 60 * 1000) },
      });

      const base = (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, "");
      const tautan = `${base}/atur-password?token=${token}`;
      try {
        await kirimEmail(
          user.email,
          "Atur ulang password akun Anda",
          `<p>Halo ${user.name},</p><p>Kami menerima permintaan untuk mengatur ulang password akun Anda. Klik tautan berikut (berlaku 1 jam):</p><p><a href="${tautan}">${tautan}</a></p><p>Jika Anda tidak merasa meminta ini, abaikan email ini.</p>`,
          `Halo ${user.name},\n\nBuka tautan berikut untuk mengatur ulang password (berlaku 1 jam):\n${tautan}\n\nJika Anda tidak merasa meminta ini, abaikan email ini.`,
        );
      } catch (e) {
        console.error("Gagal mengirim email reset:", e);
      }
    }
  }

  // Respons sama untuk email terdaftar maupun tidak
  redirect("/lupa-password?ok=1");
}

export default async function LupaPasswordPage({ searchParams }: { searchParams: Promise<{ ok?: string }> }) {
  const { ok } = await searchParams;
  const box: React.CSSProperties = { width: "100%", padding: "12px 14px", border: "1px solid #dfe3ee", borderRadius: 10, fontSize: 14, boxSizing: "border-box" };

  return (
    <main style={{ minHeight: "70vh", display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }}>
      <div style={{ width: 360, display: "grid", gap: 16 }}>
        <form action={minta} style={{ border: "1px solid #e5e7ef", borderRadius: 16, padding: 32, display: "grid", gap: 14, background: "#fff" }}>
          <h1 style={{ margin: 0, fontSize: 24 }}>Lupa Password</h1>
          <p style={{ margin: 0, fontSize: 14, color: "#475569" }}>
            Masukkan email akun Anda. Kami akan mengirim tautan untuk membuat password baru.
          </p>
          {ok && (
            <p style={{ margin: 0, padding: 12, background: "#dcfce7", borderRadius: 8, color: "#166534", fontSize: 14 }}>
              Jika email terdaftar, tautan reset sudah dikirim. Periksa kotak masuk dan folder spam.
            </p>
          )}
          <input name="email" type="email" placeholder="Email" required autoComplete="email" style={box} />
          <button type="submit" style={{ background: "#1e293b", color: "#fff", border: 0, borderRadius: 8, padding: 14, fontWeight: 600, cursor: "pointer" }}>
            Kirim tautan reset
          </button>
        </form>
        <div style={{ textAlign: "center", fontSize: 13 }}>
          <Link href="/login" style={{ color: "#1a5ba8" }}>
            ← Kembali ke login
          </Link>
        </div>
      </div>
    </main>
  );
}