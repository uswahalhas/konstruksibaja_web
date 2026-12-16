import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ArsipBlog from "@/components/blog/ArsipBlog";
import { ARTIKEL, PENULIS } from "@/lib/blog-data";

type Props = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ halaman?: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const penulis = PENULIS.find((p) => p.slug === slug);
  return { title: penulis ? `${penulis.nama}, Pengarang di PT Agung Rahayu Indosteel` : "Penulis" };
}

export default async function HalamanPenulis({ params, searchParams }: Props) {
  const { slug } = await params;
  const { halaman } = await searchParams;
  const penulis = PENULIS.find((p) => p.slug === slug);
  if (!penulis) notFound();

  const artikel = ARTIKEL.filter((a) => a.penulisSlug === slug);
  return (
    <ArsipBlog
      judul={`Author name: ${penulis.nama}`}
      tampilkanAvatar
      artikel={artikel}
      halaman={Number(halaman) || 1}
      basePath={`/blog/penulis/${slug}`}
    />
  );
}