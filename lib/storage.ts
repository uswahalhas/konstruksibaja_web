const TIPE: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
};
export const MAKS_BYTE = 2 * 1024 * 1024;

export async function unggahGambar(file: File): Promise<{ url?: string; error?: string }> {
  const base = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!base || !key) return { error: "Penyimpanan belum dikonfigurasi (.env)." };

  const ext = TIPE[file.type];
  if (!ext) return { error: "Format harus JPG, PNG, atau WebP." };
  if (file.size > MAKS_BYTE) return { error: "Ukuran maksimal 2 MB." };

  const nama = `${new Date().getFullYear()}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
  const res = await fetch(`${base}/storage/v1/object/media/${nama}`, {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, apikey: key, "Content-Type": file.type },
    body: new Uint8Array(await file.arrayBuffer()),
  });
  if (!res.ok) {
    console.error("Gagal unggah ke Supabase:", res.status, await res.text());
    return { error: "Gagal menyimpan gambar. Pastikan bucket 'media' ada dan Public." };
  }
  return { url: `${base}/storage/v1/object/public/media/${nama}` };
}