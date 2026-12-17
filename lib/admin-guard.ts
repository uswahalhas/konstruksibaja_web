import { redirect } from "next/navigation";
import { auth } from "@/auth";

// Hanya Administrator dan Editor (menu Layanan, Project, Klien, Testimoni, Halaman)
export async function wajibEditor() {
  const sesi = await auth();
  const u = sesi?.user as { id?: string; role?: string } | undefined;
  if (!u?.id) redirect("/login");
  if (u.role !== "ADMINISTRATOR" && u.role !== "EDITOR") redirect("/admin");
  return { id: u.id, role: u.role };
}