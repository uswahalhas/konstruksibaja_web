"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { bisaKelolaSemua, slugify, wajibStaf } from "@/lib/blog-admin";

async function slugUnik(dasar: string, kecualiId?: string) {
  const awal = dasar || "artikel";
  let slug = awal;
  let n = 2;
  for (;;) {
    const ada = await prisma.post.findUnique({ where: { slug } });
    if (!ada || ada.id === kecualiId) return slug;
    slug = `${awal}-${n++}`;
  }
}

export async function simpanArtikel(formData: FormData) {
  const saya = await wajibStaf();
  const id = String(formData.get("id") ?? "");
  const title = String(formData.get("title") ?? "").trim();
  const content = String(formData.get("content") ?? "").trim();
  const excerptInput = String(formData.get("excerpt") ?? "").trim();
  const coverUrl = String(formData.get("coverUrl") ?? "").trim() || null;
  const categoryId = String(formData.get("categoryId") ?? "") || null;
  const status = formData.get("status") === "PUBLISHED" ? "PUBLISHED" : "DRAFT";
  const slugInput = String(formData.get("slug") ?? "").trim();
  const seoTitle = String(formData.get("seoTitle") ?? "").trim() || null;
  const seoDescription = String(formData.get("seoDescription") ?? "").trim() || null;

  if (!title || !content) redirect(`/admin/blog/${id || "baru"}?error=data`);

  const excerpt = excerptInput || content.replace(/[#\-\n]+/g, " ").replace(/\s+/g, " ").trim().slice(0, 160);

  let slugAkhir = "";
  if (id) {
    const ada = await prisma.post.findUnique({ where: { id } });
    if (!ada) redirect("/admin/blog");
    if (!bisaKelolaSemua(saya.role) && ada.authorId !== saya.id) redirect("/admin/blog?error=akses");
    const publishedAt = status === "PUBLISHED" ? ada.publishedAt ?? new Date() : ada.publishedAt;
    slugAkhir = slugInput ? await slugUnik(slugify(slugInput), id) : ada.slug;
    await prisma.post.update({
      where: { id },
      data: { slug: slugAkhir, title, content, excerpt, coverUrl, categoryId, status, publishedAt, seoTitle, seoDescription },
    });
    if (slugAkhir !== ada.slug) revalidatePath(`/blog/${ada.slug}`);
  } else {
    slugAkhir = await slugUnik(slugify(slugInput || title));
    await prisma.post.create({
      data: {
        slug: slugAkhir,
        title,
        content,
        excerpt,
        coverUrl,
        categoryId,
        status,
        publishedAt: status === "PUBLISHED" ? new Date() : null,
        authorId: saya.id,
        seoTitle,
        seoDescription,
      },
    });
  }

  revalidatePath("/admin/blog");
  revalidatePath("/blog");
  revalidatePath(`/blog/${slugAkhir}`);
  redirect("/admin/blog?ok=simpan");
}

export async function hapusArtikel(formData: FormData) {
  const saya = await wajibStaf();
  const id = String(formData.get("id") ?? "");
  const ada = await prisma.post.findUnique({ where: { id } });
  if (!ada) redirect("/admin/blog");
  if (!bisaKelolaSemua(saya.role) && ada.authorId !== saya.id) redirect("/admin/blog?error=akses");
  await prisma.post.delete({ where: { id } });
  revalidatePath("/admin/blog");
  revalidatePath("/blog");
  redirect("/admin/blog?ok=hapus");
}