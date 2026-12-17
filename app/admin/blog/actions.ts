"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { bisaKelolaSemua, slugify, wajibStaf } from "@/lib/blog-admin";

export async function simpanArtikel(formData: FormData) {
  const saya = await wajibStaf();
  const id = String(formData.get("id") ?? "");
  const title = String(formData.get("title") ?? "").trim();
  const content = String(formData.get("content") ?? "").trim();
  const excerptInput = String(formData.get("excerpt") ?? "").trim();
  const coverUrl = String(formData.get("coverUrl") ?? "").trim() || null;
  const categoryId = String(formData.get("categoryId") ?? "") || null;
  const status = formData.get("status") === "PUBLISHED" ? "PUBLISHED" : "DRAFT";

  if (!title || !content) redirect(`/admin/blog/${id || "baru"}?error=data`);

  const excerpt = excerptInput || content.replace(/[#\-\n]+/g, " ").replace(/\s+/g, " ").trim().slice(0, 160);

  if (id) {
    const ada = await prisma.post.findUnique({ where: { id } });
    if (!ada) redirect("/admin/blog");
    if (!bisaKelolaSemua(saya.role) && ada.authorId !== saya.id) redirect("/admin/blog?error=akses");
    const publishedAt = status === "PUBLISHED" ? ada.publishedAt ?? new Date() : ada.publishedAt;
    await prisma.post.update({
      where: { id },
      data: { title, content, excerpt, coverUrl, categoryId, status, publishedAt },
    });
  } else {
    const dasar = slugify(title);
    let slug = dasar;
    let n = 2;
    while (await prisma.post.findUnique({ where: { slug } })) slug = `${dasar}-${n++}`;
    await prisma.post.create({
      data: {
        slug,
        title,
        content,
        excerpt,
        coverUrl,
        categoryId,
        status,
        publishedAt: status === "PUBLISHED" ? new Date() : null,
        authorId: saya.id,
      },
    });
  }

  revalidatePath("/admin/blog");
  revalidatePath("/blog");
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