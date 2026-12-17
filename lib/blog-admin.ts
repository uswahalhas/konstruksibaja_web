import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

export async function wajibStaf() {
  const sesi = await auth();
  const u = sesi?.user as { id?: string; role?: string } | undefined;
  if (!u?.id) redirect("/login");
  const role = u.role ?? "";
  if (!["ADMINISTRATOR", "EDITOR", "PENULIS"].includes(role)) redirect("/admin");
  return { id: u.id, role };
}

export const bisaKelolaSemua = (role: string) => role === "ADMINISTRATOR" || role === "EDITOR";

export function slugify(teks: string) {
  return (
    teks
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 80) || "artikel"
  );
}

export async function ambilKategori() {
  for (const k of [
    { slug: "konstruksi", name: "Konstruksi" },
    { slug: "news", name: "News" },
  ]) {
    await prisma.postCategory.upsert({ where: { slug: k.slug }, update: {}, create: k });
  }
  return prisma.postCategory.findMany({ orderBy: { name: "asc" } });
}