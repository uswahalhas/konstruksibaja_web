import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ArsipBlog from "@/components/blog/ArsipBlog";
import { ARTIKEL, KATEGORI } from "@/lib/blog-data";

type Props = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ halaman?: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const kategori = KATEGORI.find((k) => k.slug === slug);
  return { title: kategori ? `${kategori.nama} Arsip` : "Kategori" };
}

export default async function HalamanKategori({ params, searchParams }: Props) {
  const { slug } = await params;
  const { halaman } = await searchParams;
  const kategori = KATEGORI.find((k) => k.slug === slug);
  if (!kategori) notFound();

  const artikel = ARTIKEL.filter((a) => a.kategoriSlug === slug);
  return (
    <ArsipBlog
      judul={kategori.nama}
      artikel={artikel}
      halaman={Number(halaman) || 1}
      basePath={`/blog/kategori/${slug}`}
    />
  );
}