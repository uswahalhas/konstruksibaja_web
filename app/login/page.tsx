import Link from "next/link";
import { redirect } from "next/navigation";
import { AuthError } from "next-auth";
import { ArrowLeft, ShieldCheck } from "lucide-react";
import { auth, signIn } from "@/auth";
import KolomPassword from "@/components/admin/KolomPassword";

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

  return (
    <section className="bg-[#eff3f8] px-4 py-16 md:py-20">
      <div className="mx-auto grid w-full max-w-[400px] gap-6">
        <div className="grid justify-items-center gap-2 text-center">
          <h1 className="text-[28px] font-semibold text-ink">Panel Manajemen Konten</h1>
          <span className="inline-flex items-center gap-1.5 text-[13px] text-link">
            <ShieldCheck size={15} aria-hidden /> Area terbatas untuk tim admin
          </span>
        </div>

        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_10px_30px_rgba(0,0,0,0.06)]">
          <form action={masuk} className="grid gap-4 p-6">
            <div className="grid gap-1">
              <h2 className="text-lg font-semibold text-gelap">Login ke akun anda</h2>
              <p className="text-sm text-slate-600">Masukkan email dan password anda untuk masuk ke panel admin.</p>
            </div>

            {error && (
              <p className="rounded-lg bg-red-100 p-3 text-sm text-red-800">Email atau password salah.</p>
            )}

            <div className="grid gap-2">
              <label htmlFor="email" className="text-sm font-semibold text-gelap">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                placeholder="nama@email.com"
                required
                autoComplete="email"
                className="w-full rounded-[10px] border border-slate-300 px-3.5 py-3 text-sm outline-none focus:border-ink"
              />
            </div>

            <KolomPassword />

            <button
              type="submit"
              className="rounded-[10px] bg-brand py-3.5 text-[15px] font-semibold text-white transition-colors hover:bg-brand-dark"
            >
              Login
            </button>
          </form>

          <div className="grid gap-2 border-t border-slate-200 bg-slate-50 px-6 py-4 text-[13px] text-slate-600">
            <span className="flex items-start gap-2">
              <ShieldCheck size={16} aria-hidden className="mt-px shrink-0 text-ink" />
              Akun dikelola oleh Administrator. Hubungi admin jika Anda tidak dapat mengakses akun.
            </span>
          </div>
        </div>

        <Link href="/" className="inline-flex items-center justify-center gap-1.5 text-[13px] text-link hover:underline">
          <ArrowLeft size={14} aria-hidden /> Kembali ke situs
        </Link>
      </div>
    </section>
  );
}