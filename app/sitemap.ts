import type { MetadataRoute } from "next";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, "");
  const statis = ["", "/tentang-kami", "/layanan", "/project", "/jasa-las-tangerang", "/blog", "/kontak-kami"];

  const [posts, layanan] = await Promise.all([
    prisma.post.findMany({ where: { status: "PUBLISHED" }, select: { slug: true, updatedAt: true } }),
    prisma.service.findMany({ where: { isPublished: true }, select: { slug: true, updatedAt: true } }),
  ]);

  return [
    ...statis.map((p) => ({ url: `${base}${p}`, lastModified: new Date() })),
    ...layanan.map((s) => ({ url: `${base}/layanan/${s.slug}`, lastModified: s.updatedAt })),
    ...posts.map((p) => ({ url: `${base}/blog/${p.slug}`, lastModified: p.updatedAt })),
  ];
}