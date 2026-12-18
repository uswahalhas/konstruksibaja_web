import Image from "next/image";
import Link from "next/link";
import { Folder, User } from "lucide-react";
import { badgeTanggal } from "@/lib/blog";
import { semuaArtikel } from "@/lib/blog-db";

export default async function BeritaTerbaru() {
  const berita = (await semuaArtikel()).slice(0, 3);

  return (
    <section className="bg-[#f7f8fa] py-16 md:py-20">
      <div className="mx-auto max-w-container px-4">
        <h2 className="text-center font-sistem text-[30px] font-medium text-[#1e293b]">Berita Terbaru</h2>
        <p className="mx-auto mt-4 max-w-2xl text-center text-sm text-slate-700">
          Temukan informasi terbaru seputar konstruksi baja, proyek industri, dan tips pembangunan modern dari
          PT. Agung Rahayu Indosteel.
        </p>

        <div className="mt-14 grid items-start gap-6 md:grid-cols-3">
          {berita.map((a) => {
            const b = badgeTanggal(a.tanggal);
            return (
              <article key={a.slug} className="bg-white p-4 shadow-[0_10px_30px_rgba(0,0,0,0.08)]">
                <Link href={`/blog/${a.slug}`} className="relative block aspect-[3/2] bg-slate-100">
                  {a.gambarUtama && (
                    <Image
                      src={a.gambarUtama}
                      alt={a.judul}
                      fill
                      sizes="(min-width: 768px) 33vw, 100vw"
                      className="object-cover"
                    />
                  )}
                  <span className="absolute bottom-0 left-0 bg-[#2dd4bf] px-3 py-1 text-center leading-tight text-white">
                    <span className="block text-lg font-bold">{b.hari}</span>
                    <span className="block text-xs">{b.bulan}</span>
                  </span>
                </Link>

                <div className="mt-6 flex flex-wrap items-center gap-6 px-3 text-sm text-[#046bd2]">
                  <span className="flex items-center gap-2">
                    <User size={16} aria-hidden /> {a.penulis}
                  </span>
                  {a.kategori[0] && (
                    <span className="flex items-center gap-2">
                      <Folder size={16} aria-hidden /> {a.kategori[0]}
                    </span>
                  )}
                </div>

                <h3 className="mt-4 px-3 pb-4 font-sistem text-base font-semibold leading-snug text-[#1e293b]">
                  <Link href={`/blog/${a.slug}`} className="hover:text-[#046bd2]">
                    {a.judul}
                  </Link>
                </h3>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}