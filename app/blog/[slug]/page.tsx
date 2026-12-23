import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import BlogSidebar from "@/components/blog/BlogSidebar";
import IsiArtikel from "@/components/blog/IsiArtikel";
import { formatTanggal } from "@/lib/blog";
import { artikelTetangga, cariArtikel } from "@/lib/blog-db";
import { prisma } from "@/lib/prisma";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const a = await cariArtikel(slug);
  if (!a) return {};
  const seo = await prisma.post.findUnique({
    where: { slug },
    select: { seoTitle: true, seoDescription: true },
  });
  const judul = seo?.seoTitle || a.judul;
  const deskripsi = seo?.seoDescription || a.ringkasan;
  return {
    title: judul,
    description: deskripsi,
    openGraph: {
      title: judul,
      description: deskripsi,
      images: a.gambarUtama ? [a.gambarUtama] : [],
    },
  };
}

export default async function ArtikelPage({ params }: Props) {
  const { slug } = await params;
  const a = await cariArtikel(slug);
  if (!a) notFound();

  const { sebelumnya, berikutnya } = await artikelTetangga(slug);

  return (
    <div className="bg-[#f0f5fa] py-10">
      <div className="mx-auto grid max-w-container items-start gap-8 px-4 lg:grid-cols-[minmax(0,1fr)_300px]">
        <article>
          {a.gambarUtama && (
            <Image src={a.gambarUtama} alt={a.judul} width={1200} height={800} priority className="h-auto w-full" />
          )}

          <div className={`relative bg-white px-6 py-8 md:px-8 ${a.gambarUtama ? "-mt-16 mx-2" : ""}`}>
            <h1 className="font-sistem text-3xl font-semibold leading-tight text-[#1e293b]">{a.judul}</h1>
            <p className="mb-8 mt-3 font-sistem text-[13px] font-semibold text-[#046bd2]">
              Oleh {a.penulis} / {formatTanggal(a.tanggal)}
            </p>

            <IsiArtikel blok={a.blok} />

            <nav
              className="mt-10 flex justify-between gap-6 border-t pt-6 font-sistem text-sm"
              aria-label="Artikel lainnya"
            >
              <div>
                {sebelumnya && (
                  <Link href={`/blog/${sebelumnya.slug}`} className="block text-[#046bd2] hover:underline">
                    <span className="block text-xs text-slate-500">← Previous</span>
                    {sebelumnya.judul}
                  </Link>
                )}
              </div>
              <div className="text-right">
                {berikutnya && (
                  <Link href={`/blog/${berikutnya.slug}`} className="block text-[#046bd2] hover:underline">
                    <span className="block text-xs text-slate-500">Next →</span>
                    {berikutnya.judul}
                  </Link>
                )}
              </div>
            </nav>
          </div>
        </article>

        <BlogSidebar />
      </div>
    </div>
  );
}