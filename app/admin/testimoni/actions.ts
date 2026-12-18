"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { wajibEditor } from "@/lib/admin-guard";

export async function simpanTestimoni(formData: FormData) {
  await wajibEditor();
  const id = String(formData.get("id") ?? "");
  const name = String(formData.get("name") ?? "").trim();
  const jobTitle = String(formData.get("jobTitle") ?? "").trim();
  const quote = String(formData.get("quote") ?? "").trim();
  const city = String(formData.get("city") ?? "").trim() || null;
  const photoUrl = String(formData.get("photoUrl") ?? "").trim() || null;
  const sortOrder = Number(formData.get("sortOrder")) || 0;
  const isPublished = formData.get("isPublished") === "on";

  if (!name || !jobTitle || !quote) redirect(`/admin/testimoni${id ? "/" + id : ""}?error=data`);

  const data = { name, jobTitle, quote, city, photoUrl, sortOrder, isPublished };
  if (id) await prisma.testimonial.update({ where: { id }, data });
  else await prisma.testimonial.create({ data });

  revalidatePath("/admin/testimoni");
  revalidatePath("/");
  redirect("/admin/testimoni?ok=simpan");
}

export async function hapusTestimoni(formData: FormData) {
  await wajibEditor();
  const id = String(formData.get("id") ?? "");
  await prisma.testimonial.delete({ where: { id } }).catch(() => null);
  revalidatePath("/admin/testimoni");
  revalidatePath("/");
  redirect("/admin/testimoni?ok=hapus");
}