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
    <div className="fixed inset-0 z-[2147483000] overflow-y-auto bg-[#eef2f7]">
      {/* Pita aksen merah di atas, seperti identitas brand */}
      <div className="h-1.5 w-full bg-brand" aria-hidden />

      <div className="flex min-h-[calc(100%-6px)] items-center justify-center px-4 py-12 md:py-16">
        <div className="grid w-full max-w-[400px] gap-6">
          <div className="grid justify-items-center gap-4 text-center">
            <Image src="/images/logo.webp" alt="PT Agung Rahayu Indosteel" width={120} height={75} className="h-[72px] w-auto" priority />
            <h1 className="text-[26px] font-semibold text-ink">Login Admin</h1>
            <span className="inline-flex items-center gap-1.5 text-[13px] text-slate-600">
              <ShieldCheck size={15} aria-hidden className="text-brand" /> Area terbatas untuk tim admin
            </span>
          </div>

          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_10px_30px_rgba(15,23,42,0.08)]">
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

            <div className="flex items-start gap-2 border-t border-slate-200 bg-slate-50 px-6 py-4 text-[13px] text-slate-600">
              <ShieldCheck size={16} aria-hidden className="mt-px shrink-0 text-ink" />
              Akun dikelola oleh Administrator. Hubungi admin jika Anda tidak dapat mengakses akun.
            </div>
          </div>

          <Link href="/" className="inline-flex items-center justify-center gap-1.5 text-[13px] text-link hover:underline">
            <ArrowLeft size={14} aria-hidden /> Kembali ke situs
          </Link>
        </div>
      </div>
    </div>
  );
}