import data from "./blog-data.json";

export type ItemDaftar = string | { tebal: string; teks: string };

export type Blok =
  | { t: "h2" | "h3"; teks: string }
  | { t: "p"; teks: string; tebal?: string }
  | { t: "ul"; item: ItemDaftar[] }
  | { t: "img"; src: string; alt: string };

export type Artikel = {
  slug: string;
  judul: string;
  penulis: string;
  tanggal: string; // contoh: 2026-12-08
  kategori: string[];
  ringkasan: string;
  gambarUtama: string | null;
  blok: Blok[];
};

const BULAN = [
  "Januari", "Februari", "Maret", "April", "Mei", "Juni",
  "Juli", "Agustus", "September", "Oktober", "November", "Desember",
];

// Nanti diganti query ke tabel Post di database
export function semuaArtikel(): Artikel[] {
  return [...(data as unknown as Artikel[])].sort((a, b) => b.tanggal.localeCompare(a.tanggal));
}

export function cariArtikel(slug: string) {
  return semuaArtikel().find((a) => a.slug === slug);
}

export function artikelTetangga(slug: string) {
  const semua = semuaArtikel();
  const i = semua.findIndex((a) => a.slug === slug);
  return {
    sebelumnya: i >= 0 ? semua[i + 1] ?? null : null, // lebih lama
    berikutnya: i > 0 ? semua[i - 1] : null, // lebih baru
  };
}

export function formatTanggal(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  return `${d} ${BULAN[m - 1]} ${y}`;
}

export function badgeTanggal(iso: string) {
  const [, m, d] = iso.split("-").map(Number);
  return { hari: String(d).padStart(2, "0"), bulan: BULAN[m - 1].slice(0, 3) };
}

export function labelBulan(kunci: string) {
  const [y, m] = kunci.split("-").map(Number);
  return m >= 1 && m <= 12 ? `${BULAN[m - 1]} ${y}` : kunci;
}

export function daftarArsip() {
  const kunci = [...new Set(semuaArtikel().map((a) => a.tanggal.slice(0, 7)))];
  return kunci.map((k) => ({ kunci: k, label: labelBulan(k) }));
}

export function daftarKategori() {
  return [...new Set(semuaArtikel().flatMap((a) => a.kategori))].sort();
}