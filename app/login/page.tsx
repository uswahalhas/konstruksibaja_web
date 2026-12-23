import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";
import { AuthError } from "next-auth";
import { ArrowLeft, ShieldCheck } from "lucide-react";
import { auth, signIn } from "@/auth";
import KolomPassword from "@/components/admin/KolomPassword";
import TombolLogin from "@/components/admin/TombolLogin";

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
    <div
      className="fixed inset-0 z-[2147483000] flex items-center justify-center overflow-auto px-4 py-10"
      style={{
        background:
          "radial-gradient(circle at 12% 8%, #0b2d6b 0%, rgba(11,45,107,0) 45%), radial-gradient(circle at 90% 95%, #0a3a73 0%, rgba(10,58,115,0) 40%), #020617",
      }}
    >
      <div className="grid w-full max-w-[400px] gap-6">
        <div className="grid justify-items-center gap-3 text-center">
          <div className="rounded-2xl bg-white p-2 shadow-[0_6px_20px_rgba(0,0,0,0.3)]">
            <Image src="/images/logo.webp" alt="PT Agung Rahayu Indosteel" width={90} height={56} className="h-14 w-auto" priority />
          </div>
          <h1 className="font-serif text-[30px] font-bold text-white">Panel Manajemen Konten</h1>
          <span className="inline-flex items-center gap-1.5 text-[13px] text-sky-300">
            <ShieldCheck size={15} aria-hidden /> Area terbatas untuk tim admin
          </span>
        </div>

        <div className="overflow-hidden rounded-2xl bg-white">
          <form action={masuk} className="grid gap-4 p-6">
            <div className="grid gap-1">
              <h2 className="text-lg font-semibold text-gelap">Login ke akun anda</h2>
              <p className="text-sm text-slate-600">Masukkan email dan password anda untuk masuk ke panel admin.</p>
            </div>

            {error && <p className="rounded-lg bg-red-100 p-3 text-sm text-red-800">Email atau password salah.</p>}

            <div className="grid gap-2">
              <label htmlFor="email" className="text-sm font-semibold text-gelap">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                placeholder="admin@example.com"
                required
                autoComplete="email"
                className="w-full rounded-[10px] border border-slate-300 bg-slate-50 px-3.5 py-3 text-sm outline-none focus:border-ink focus:bg-white"
              />
            </div>

            <KolomPassword />

            <TombolLogin />
          </form>

          <div className="grid gap-2 border-t border-slate-200 bg-slate-50 px-6 py-4 text-[13px] text-slate-600">
            <span className="flex items-start gap-2">
              <ShieldCheck size={16} aria-hidden className="mt-px shrink-0 text-ink" />
              Akun dikelola oleh Administrator. Hubungi admin jika Anda tidak dapat mengakses akun.
            </span>
            <Link href="/" className="text-link hover:underline">
              Kembali ke situs
            </Link>
          </div>
        </div>

        <Link href="/" className="inline-flex items-center justify-center gap-1.5 text-[13px] text-slate-400 hover:text-white">
          <ArrowLeft size={14} aria-hidden /> Kembali ke situs
        </Link>
      </div>
    </div>
  );
}