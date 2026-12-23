import { NextResponse } from "next/server";
import { wajibStaf } from "@/lib/blog-admin";
import { unggahGambar } from "@/lib/storage";

export const runtime = "nodejs";

export async function POST(req: Request) {
  try {
    await wajibStaf();
  } catch {
    return NextResponse.json({ error: "Tidak diizinkan." }, { status: 401 });
  }
  const form = await req.formData();
  const file = form.get("file");
  if (!(file instanceof File)) return NextResponse.json({ error: "File tidak ditemukan." }, { status: 400 });

  const hasil = await unggahGambar(file);
  if (hasil.error) return NextResponse.json({ error: hasil.error }, { status: 400 });
  return NextResponse.json({ url: hasil.url });
}