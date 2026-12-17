"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { wajibEditor } from "@/lib/admin-guard";
import { slugify } from "@/lib/blog-admin";

function segarkan() {
  revalidatePath("/admin/project");
  revalidatePath("/project");
  revalidatePath("/");
}

export async function simpanProject(formData: FormData) {
  await wajibEditor();
  const id = String(formData.get("id") ?? "");
  const title = String(formData.get("title") ?? "").trim();
  const categoryId = String(formData.get("categoryId") ?? "");
  const description = String(formData.get("description") ?? "").trim() || null;
  const imageUrl = String(formData.get("imageUrl") ?? "").trim() || null;
  const location = String(formData.get("location") ?? "").trim() || null;
  const yearNum = Number(formData.get("year"));
  const year = Number.isInteger(yearNum) && yearNum > 1900 ? yearNum : null;
  const isFeatured = formData.get("isFeatured") === "on";
  const isPublished = formData.get("isPublished") === "on";

  if (!title || !categoryId) redirect(`/admin/project/${id || "baru"}?error=data`);

  const data = { title, categoryId, description, imageUrl, location, year, isFeatured, isPublished };

  if (id) {
    const ada = await prisma.project.findUnique({ where: { id } });
    if (!ada) redirect("/admin/project");
    await prisma.project.update({ where: { id }, data });
  } else {
    const dasar = slugify(title);
    let slug = dasar;
    let n = 2;
    while (await prisma.project.findUnique({ where: { slug } })) slug = `${dasar}-${n++}`;
    await prisma.project.create({ data: { ...data, slug } });
  }

  segarkan();
  redirect("/admin/project?ok=simpan");
}

export async function hapusProject(formData: FormData) {
  await wajibEditor();
  const id = String(formData.get("id") ?? "");
  await prisma.project.delete({ where: { id } }).catch(() => null);
  segarkan();
  redirect("/admin/project?ok=hapus");
}

export async function tambahKategori(formData: FormData) {
  await wajibEditor();
  const name = String(formData.get("name") ?? "").trim();
  if (!name) redirect("/admin/project?error=kategori");
  const slug = slugify(name);
  const ada = await prisma.projectCategory.findUnique({ where: { slug } });
  if (ada) redirect("/admin/project?error=kembar");
  const jumlah = await prisma.projectCategory.count();
  await prisma.projectCategory.create({ data: { name, slug, sortOrder: jumlah + 1 } });
  segarkan();
  redirect("/admin/project?ok=kategori");
}

export async function hapusKategori(formData: FormData) {
  await wajibEditor();
  const id = String(formData.get("id") ?? "");
  const dipakai = await prisma.project.count({ where: { categoryId: id } });
  if (dipakai > 0) redirect("/admin/project?error=dipakai");
  await prisma.projectCategory.delete({ where: { id } }).catch(() => null);
  segarkan();
  redirect("/admin/project?ok=kategori");
}