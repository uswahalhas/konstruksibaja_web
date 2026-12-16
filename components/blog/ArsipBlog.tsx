import Image from "next/image";
import Link from "next/link";
import { User } from "lucide-react";
import {
  ARSIP,
  ARTIKEL,
  KATEGORI,
  PER_HALAMAN,
  formatTanggal,
  namaKategori,
  namaPenulis,
  type Artikel,
} from "@/lib/blog-data";

type Props = {
  judul: string;
  tampilkanAvatar?: boolean;
  artikel: Artikel[];
  halaman?: number;
  basePath: string;
};

export default function ArsipBlog({ judul, tampilkanAvatar = false, artikel, halaman = 1, basePath }: Props) {
  const terbaru = ARTIKEL.slice(0, 5);
  const totalHalaman = Math.max(1, Math.ceil(artikel.length / PER_HALAMAN));
  const aktif = Math.min(Math.max(1, halaman), totalHalaman);
  const tampil = artikel.slice((aktif - 1) * PER_HALAMAN, aktif * PER_HALAMAN);
  const hrefHalaman = (n: number) => (n === 1 ? basePath : `${basePath}?halaman=${n}`);

  return (
    <div className="bg-[#eff3f8] py-10">
      <div className="mx-auto grid max-w-[1000px] gap-10 px-4 lg:grid-cols-[1fr_240px]">
        <div>
          <div className="flex flex-col items-start gap-4 bg-white px-8 py-10 lg:flex-row lg:items-center lg:justify-between">
            <h1 className="text-[28px] font-medium text-slate-900">{judul}</h1>
            {tampilkanAvatar && (
              <span className="flex size-6 items-center justify-center overflow-hidden rounded-full bg-slate-300 text-slate-100 lg:size-20">
                <User className="size-5 lg:size-16" fill="currentColor" strokeWidth={0} aria-hidden />
              </span>
            )}
          </div>

          {tampil.length === 0 ? (
            <p className="mt-8 text-slate-600">Belum ada artikel.</p>
          ) : (
            <div className="mt-6 grid items-start gap-6 lg:grid-cols-3">
              {tampil.map((a) => (
                <article key={a.slug} className="overflow-hidden rounded-md bg-white">
                  <Link href={`/blog/${a.slug}`} className="relative block aspect-[7/5] lg:aspect-[16/9]">
                    <Image
                      src={a.gambar}
                      alt={a.judul}
                      fill
                      sizes="(min-width: 1024px) 220px, 100vw"
                      className="object-cover"
                    />
                  </Link>
                  <div className="p-5">
                    <Link
                      href={`/blog/kategori/${a.kategoriSlug}`}
                      className="text-xs font-medium text-tautan hover:underline"
                    >
                      {namaKategori(a.kategoriSlug)}
                    </Link>
                    <h2 className="mt-3 text-[18px] font-semibold leading-snug text-slate-900">
                      <Link href={`/blog/${a.slug}`} className="hover:text-tautan">
                        {a.judul}
                      </Link>
                    </h2>
                    <p className="mt-3 text-[11px] leading-relaxed text-tautan">
                      <Link href={`/blog/penulis/${a.penulisSlug}`} className="hover:underline">
                        {namaPenulis(a.penulisSlug)}
                      </Link>{" "}
                      / {formatTanggal(a.tanggal)} /{" "}
                      <Link href={`/blog/kategori/${a.kategoriSlug}`} className="hover:underline">
                        {namaKategori(a.kategoriSlug)}
                      </Link>
                    </p>
                    <p className="mt-4 line-clamp-5 text-sm leading-relaxed text-slate-700">{a.ringkasan}</p>
                  </div>
                </article>
              ))}
            </div>
          )}

          {totalHalaman > 1 && (
            <nav aria-label="Halaman" className="mt-10 flex items-center justify-between text-sm text-slate-800">
              <div className="w-24">
                {aktif > 1 && (
                  <Link href={hrefHalaman(aktif - 1)} className="font-medium hover:text-tautan">
                    ← Previous
                  </Link>
                )}
              </div>
              <div className="flex items-center gap-1">
                {Array.from({ length: totalHalaman }).map((_, i) => {
                  const n = i + 1;
                  return n === aktif ? (
                    <span
                      key={n}
                      aria-current="page"
                      className="flex size-10 items-center justify-center bg-tautan font-bold text-white"
                    >
                      {n}
                    </span>
                  ) : (
                    <Link
                      key={n}
                      href={hrefHalaman(n)}
                      className="flex size-10 items-center justify-center hover:text-tautan"
                    >
                      {n}
                    </Link>
                  );
                })}
              </div>
              <div className="w-24 text-right">
                {aktif < totalHalaman && (
                  <Link href={hrefHalaman(aktif + 1)} className="font-medium hover:text-tautan">
                    Next →
                  </Link>
                )}
              </div>
            </nav>
          )}
        </div>

        <aside className="space-y-8 text-sm">
          <form action="/blog" method="get">
            <label htmlFor="cari" className="block text-xs text-slate-800">
              Cari
            </label>
            <div className="mt-1 flex gap-2">
              <input
                id="cari"
                name="cari"
                type="search"
                className="min-w-0 flex-1 rounded border border-slate-300 bg-white px-3 py-2"
              />
              <button type="submit" className="rounded bg-tautan px-4 py-2 font-medium text-white hover:bg-blue-700">
                Cari
              </button>
            </div>
          </form>

          <section>
            <h3 className="text-[22px] font-medium text-slate-900">Pos-pos Terbaru</h3>
            <ul className="mt-4 space-y-3">
              {terbaru.map((a) => (
                <li key={a.slug}>
                  <Link href={`/blog/${a.slug}`} className="text-tautan hover:underline">
                    {a.judul}
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h3 className="text-[22px] font-medium text-slate-900">Komentar Terbaru</h3>
            <p className="mt-4 text-slate-800">Tidak ada komentar untuk ditampilkan.</p>
          </section>

          <section>
            <h3 className="text-[22px] font-medium text-slate-900">Arsip</h3>
            <ul className="mt-4 space-y-3">
              {ARSIP.map((bulan) => (
                <li key={bulan}>
                  <span className="text-tautan">{bulan}</span>
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h3 className="text-[22px] font-medium text-slate-900">Kategori</h3>
            <ul className="mt-4 space-y-3">
              {KATEGORI.map((k) => (
                <li key={k.slug}>
                  <Link href={`/blog/kategori/${k.slug}`} className="text-tautan hover:underline">
                    {k.nama}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        </aside>
      </div>
    </div>
  );
}