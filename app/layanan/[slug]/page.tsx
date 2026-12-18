import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { getSettings } from "@/lib/settings";
import { waLink } from "@/lib/whatsapp";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const s = await prisma.service.findFirst({ where: { slug, isPublished: true } });
  if (!s) return { title: "Layanan" };
  return {
    title: s.seoTitle || s.name,
    description: s.seoDescription || s.excerpt || undefined,
  };
}

export default async function DetailLayanan({ params }: Props) {
  const { slug } = await params;
  const s = await prisma.service.findFirst({ where: { slug, isPublished: true } });
  if (!s) notFound();
  const settings = await getSettings();
  const paragraf = (s.description ?? "").split(/\n{2,}/).map((p) => p.trim()).filter(Boolean);

  return (
    <section className="mx-auto max-w-[900px] px-4 py-14 md:py-20">
      <h1 className="font-judul text-3xl font-semibold text-teal md:text-[40px]">{s.name}</h1>

      <div className="relative mt-8 aspect-[3/2] overflow-hidden">
        <Image
          src={s.imageUrl || "/images/tentang.jpg"}
          alt={s.name}
          fill
          sizes="(min-width: 900px) 900px, 100vw"
          className="object-cover"
          priority
        />
      </div>

      <div className="mt-8 space-y-4 leading-relaxed text-slate-700">
        {paragraf.length > 0 ? paragraf.map((p, i) => <p key={i}>{p}</p>) : s.excerpt && <p>{s.excerpt}</p>}
      </div>

      <div className="mt-10 flex flex-wrap items-center gap-6">
        <a
          href={waLink(settings.whatsapp, settings.waMsgConsult)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block rounded-full bg-brand px-8 py-3 text-sm text-white transition-colors hover:bg-brand-dark"
        >
          Konsultasi
        </a>
        <Link href="/layanan" className="text-sm font-medium text-link hover:underline">
          ← Semua layanan
        </Link>
      </div>
    </section>
  );
}