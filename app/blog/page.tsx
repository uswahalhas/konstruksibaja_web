import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import BlogSidebar from "@/components/blog/BlogSidebar";
import { badgeTanggal, labelBulan } from "@/lib/blog";
import { semuaArtikel } from "@/lib/blog-db";

export const metadata: Metadata = {
  title: "Blog",
  description: "Informasi terbaru seputar konstruksi baja, proyek industri, dan tips pembangunan modern.",
};

type Props = { searchParams: Promise<{ s?: string; bulan?: string; kategori?: string }> };

export default async function BlogPage({ searchParams }: Props) {
  const { s, bulan, kategori } = await searchParams;

  let daftar = await semuaArtikel();
  let judul = "Blog";

  if (bulan) {
    daftar = daftar.filter((a) => a.tanggal.startsWith(bulan));
    judul = `Arsip: ${labelBulan(bulan)}`;
  } else if (kategori) {
    daftar = daftar.filter((a) => a.kategori.includes(kategori));
    judul = `Kategori: ${kategori}`;
  } else if (s) {
    const q = s.toLowerCase();
    daftar = daftar.filter((a) => a.judul.toLowerCase().includes(q) || a.ringkasan.toLowerCase().includes(q));
    judul = `Hasil pencarian: ${s}`;
  }

  const disaring = Boolean(bulan || kategori || s);

  return (
    <div className="bg-[#f0f5fa] py-10">
      <div className="mx-auto grid max-w-container items-start gap-8 px-4 lg:grid-cols-[minmax(0,1fr)_300px]">
        <div>
          <div className="mb-1 flex flex-wrap items-baseline justify-between gap-2 font-sistem">
            <h1 className="text-3xl font-semibold text-[#1e293b]">{judul}</h1>
            {disaring && (
              <Link href="/blog" className="text-sm text-[#046bd2] hover:underline">
                Lihat semua artikel
              </Link>
            )}
          </div>
          <p className="mb-6 font-sistem text-sm text-slate-600">{daftar.length} artikel</p>

          {daftar.length === 0 ? (
            <p className="bg-white p-6 text-slate-600">Tidak ada artikel yang cocok.</p>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2">
              {daftar.map((a) => {
                const b = badgeTanggal(a.tanggal);
                return (
                  <article key={a.slug} className="bg-white shadow-sm">
                    <Link href={`/blog/${a.slug}`} className="relative block aspect-[4/3] bg-slate-100">
                      {a.gambarUtama && (
                        <Image
                          src={a.gambarUtama}
                          alt={a.judul}
                          fill
                          sizes="(min-width: 640px) 380px, 100vw"
                          className="object-contain p-2"
                        />
                      )}
                      <span className="absolute bottom-0 left-0 bg-[#2dd4bf] px-3 py-1 text-center leading-tight text-white">
                        <span className="block text-lg font-bold">{b.hari}</span>
                        <span className="block text-xs">{b.bulan}</span>
                      </span>
                    </Link>
                    <div className="p-5 font-sistem">
                      <p className="text-sm text-[#046bd2]">
                        {a.penulis} · {a.kategori.join(", ")}
                      </p>
                      <h2 className="mt-3 text-lg font-semibold leading-snug text-[#1e293b]">
                        <Link href={`/blog/${a.slug}`} className="hover:text-[#046bd2]">
                          {a.judul}
                        </Link>
                      </h2>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>

        <BlogSidebar />
      </div>
    </div>
  );
}