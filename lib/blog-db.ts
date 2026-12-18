import { prisma } from "./prisma";
import { labelBulan } from "./blog";
import type { Artikel, Blok, ItemDaftar } from "./blog";

function keBlok(teks: string): Blok[] {
  const hasil: Blok[] = [];
  for (const bag of teks.replace(/\r/g, "").split(/\n{2,}/)) {
    const b = bag.trim();
    if (!b) continue;
    if (b.startsWith("### ")) hasil.push({ t: "h3", teks: b.slice(4) });
    else if (b.startsWith("## ")) hasil.push({ t: "h2", teks: b.slice(3) });
    else if (b.split("\n").every((l) => l.trim().startsWith("- "))) {
      const item: ItemDaftar[] = b.split("\n").map((l) => {
        const s = l.trim().slice(2);
        const m = s.match(/^\*\*(.+?)\*\*\s*(.*)$/);
        return m ? { tebal: m[1], teks: m[2] } : s;
      });
      hasil.push({ t: "ul", item });
    } else hasil.push({ t: "p", teks: b.replace(/\n/g, " ") });
  }
  return hasil;
}

const sertakan = { author: { select: { name: true } }, category: true } as const;

function ambil() {
  return prisma.post.findMany({
    where: { status: "PUBLISHED" },
    include: sertakan,
    orderBy: { publishedAt: "desc" },
  });
}

type Baris = Awaited<ReturnType<typeof ambil>>[number];

function keArtikel(p: Baris): Artikel {
  return {
    slug: p.slug,
    judul: p.title,
    penulis: p.author.name,
    tanggal: (p.publishedAt ?? p.createdAt).toISOString().slice(0, 10),
    kategori: p.category ? [p.category.name] : [],
    ringkasan: p.excerpt ?? "",
    gambarUtama: p.coverUrl,
    blok: keBlok(p.content),
  };
}

export async function semuaArtikel(): Promise<Artikel[]> {
  return (await ambil()).map(keArtikel);
}

export async function cariArtikel(slug: string) {
  return (await semuaArtikel()).find((a) => a.slug === slug);
}

export async function artikelTetangga(slug: string) {
  const semua = await semuaArtikel();
  const i = semua.findIndex((a) => a.slug === slug);
  return {
    sebelumnya: i >= 0 ? semua[i + 1] ?? null : null,
    berikutnya: i > 0 ? semua[i - 1] : null,
  };
}

export async function daftarArsip() {
  const kunci = [...new Set((await semuaArtikel()).map((a) => a.tanggal.slice(0, 7)))];
  return kunci.map((k) => ({ kunci: k, label: labelBulan(k) }));
}

export async function daftarKategori() {
  return [...new Set((await semuaArtikel()).flatMap((a) => a.kategori))].sort();
}