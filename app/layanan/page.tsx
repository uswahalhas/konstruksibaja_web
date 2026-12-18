import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { getSettings } from "@/lib/settings";
import { waLink } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Layanan",
  description: "Layanan konstruksi baja PT Agung Rahayu Indosteel: fabrikasi, pemasangan, dan pembangunan struktur baja.",
};

export default async function LayananPage() {
  const settings = await getSettings();
  const items = await prisma.service.findMany({
    where: { isPublished: true },
    orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
  });

  return (
    <section className="mx-auto max-w-container px-4 py-14 md:py-20">
      <div className="text-center">
        <h1 className="font-judul text-3xl font-semibold text-teal md:text-[45px]">Layanan Kami</h1>
        <p className="mx-auto mt-4 max-w-xl text-[15px] leading-relaxed text-slate-600">
          Solusi konstruksi baja untuk kebutuhan industri dan komersial, dari perencanaan sampai pemasangan.
        </p>
      </div>

      {items.length === 0 ? (
        <p className="mt-12 text-center text-slate-500">Layanan belum tersedia.</p>
      ) : (
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {items.map((s) => (
            <article key={s.id} className="overflow-hidden bg-white shadow-[0_10px_30px_rgba(0,0,0,0.08)]">
              <Link href={`/layanan/${s.slug}`} className="relative block aspect-[3/2]">
                <Image
                  src={s.imageUrl || "/images/tentang.jpg"}
                  alt={s.name}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                  className="object-cover"
                />
              </Link>
              <div className="p-6">
                <h2 className="font-sistem text-lg font-semibold text-judulkartu">
                  <Link href={`/layanan/${s.slug}`} className="hover:text-link">
                    {s.name}
                  </Link>
                </h2>
                {s.excerpt && <p className="mt-3 text-sm leading-relaxed text-slate-600">{s.excerpt}</p>}
                <Link href={`/layanan/${s.slug}`} className="mt-4 inline-block text-sm font-medium text-link hover:underline">
                  Selengkapnya
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}

      <div className="mt-14 text-center">
        <a
          href={waLink(settings.whatsapp, settings.waMsgConsult)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block rounded-full bg-brand px-8 py-3 text-sm text-white transition-colors hover:bg-brand-dark"
        >
          Konsultasi
        </a>
      </div>
    </section>
  );
}