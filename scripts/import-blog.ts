import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";
import { randomUUID } from "node:crypto";
import { readFileSync } from "node:fs";

const prisma = new PrismaClient();

type Item = string | { tebal: string; teks: string };
type Blok =
  | { t: "h2" | "h3"; teks: string }
  | { t: "p"; teks: string; tebal?: string }
  | { t: "ul"; item: Item[] }
  | { t: "img"; src: string; alt: string };
type Artikel = {
  slug: string;
  judul: string;
  penulis: string;
  tanggal: string;
  kategori: string[];
  ringkasan: string;
  gambarUtama: string | null;
  blok: Blok[];
};

function slugify(s: string) {
  return s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function keTeks(blok: Blok[]) {
  const bagian: string[] = [];
  for (const b of blok) {
    if (b.t === "h2") bagian.push(`## ${b.teks}`);
    else if (b.t === "h3") bagian.push(`### ${b.teks}`);
    else if (b.t === "ul")
      bagian.push(
        b.item.map((i) => (typeof i === "string" ? `- ${i}` : `- **${i.tebal}** ${i.teks}`)).join("\n")
      );
    else if (b.t === "p") bagian.push(b.teks);
  }
  return bagian.join("\n\n");
}

async function main() {
  const data = JSON.parse(readFileSync("lib/blog-data.json", "utf8")) as Artikel[];
  let baru = 0;

  for (const a of data) {
    if (await prisma.post.findUnique({ where: { slug: a.slug } })) continue;

    const email = `${slugify(a.penulis)}@penulis.local`;
    const user = await prisma.user.upsert({
      where: { email },
      update: {},
      create: {
        name: a.penulis,
        email,
        role: "PENULIS",
        isActive: false,
        passwordHash: await bcrypt.hash(randomUUID(), 10),
      },
    });

    let categoryId: string | null = null;
    const namaKat = a.kategori?.[0];
    if (namaKat) {
      const kat = await prisma.postCategory.upsert({
        where: { slug: slugify(namaKat) },
        update: {},
        create: { slug: slugify(namaKat), name: namaKat },
      });
      categoryId = kat.id;
    }

    await prisma.post.create({
      data: {
        slug: a.slug,
        title: a.judul,
        excerpt: a.ringkasan,
        content: keTeks(a.blok),
        coverUrl: a.gambarUtama,
        status: "PUBLISHED",
        publishedAt: new Date(`${a.tanggal}T05:00:00Z`),
        authorId: user.id,
        categoryId,
      },
    });
    baru++;
  }
  console.log(`Selesai. Artikel baru diimpor: ${baru} dari ${data.length}`);
}

main().finally(() => prisma.$disconnect());