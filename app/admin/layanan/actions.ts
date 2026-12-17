"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { wajibEditor } from "@/lib/admin-guard";
import { slugify } from "@/lib/blog-admin";

export async function simpanLayanan(formData: FormData) {
  await wajibEditor();
  const id = String(formData.get("id") ?? "");
  const name = String(formData.get("name") ?? "").trim();
  const excerpt = String(formData.get("excerpt") ?? "").trim() || null;
  const description = String(formData.get("description") ?? "").trim() || null;
  const imageUrl = String(formData.get("imageUrl") ?? "").trim() || null;
  const sortOrder = Number(formData.get("sortOrder")) || 0;
  const isPublished = formData.get("isPublished") === "on";
  const seoTitle = String(formData.get("seoTitle") ?? "").trim() || null;
  const seoDescription = String(formData.get("seoDescription") ?? "").trim() || null;

  if (!name) redirect(`/admin/layanan/${id || "baru"}?error=data`);

  const data = { name, excerpt, description, imageUrl, sortOrder, isPublished, seoTitle, seoDescription };

  if (id) {
    const ada = await prisma.service.findUnique({ where: { id } });
    if (!ada) redirect("/admin/layanan");
    await prisma.service.update({ where: { id }, data });
  } else {
    const dasar = slugify(name);
    let slug = dasar;
    let n = 2;
    while (await prisma.service.findUnique({ where: { slug } })) slug = `${dasar}-${n++}`;
    await prisma.service.create({ data: { ...data, slug } });
  }

  revalidatePath("/admin/layanan");
  revalidatePath("/layanan");
  redirect("/admin/layanan?ok=simpan");
}

export async function hapusLayanan(formData: FormData) {
  await wajibEditor();
  const id = String(formData.get("id") ?? "");
  await prisma.service.delete({ where: { id } }).catch(() => null);
  revalidatePath("/admin/layanan");
  revalidatePath("/layanan");
  redirect("/admin/layanan?ok=hapus");
}