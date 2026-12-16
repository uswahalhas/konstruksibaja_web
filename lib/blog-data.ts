// Data sementara. Nanti diganti dengan data Prisma (tabel Post, PostCategory, User).

export const PENULIS = [
  { slug: "aisyah", nama: "Nur Aisyah" },
  { slug: "shafa", nama: "shafa" },
  { slug: "rosihan", nama: "Rosihan" },
];

export const KATEGORI = [
  { slug: "konstruksi", nama: "Konstruksi" },
  { slug: "news", nama: "News" },
];

export const ARSIP = ["Desember 2026", "November 2026", "Oktober 2026", "September 2026"];

export type Artikel = {
  slug: string;
  judul: string;
  gambar: string;
  tanggal: string; // format YYYY-MM-DD
  penulisSlug: string;
  kategoriSlug: string;
  ringkasan: string;
};

export const ARTIKEL: Artikel[] = [
  {
    slug: "komponen-konstruksi-baja",
    judul: "Komponen Konstruksi Baja dan Fungsi Setiap Bagiannya",
    gambar: "/images/berita-1.jpg",
    tanggal: "2026-12-15",
    penulisSlug: "aisyah",
    kategoriSlug: "news",
    ringkasan:
      "Konstruksi baja tersusun dari berbagai komponen yang saling terhubung untuk membentuk bangunan yang kuat dan stabil. Setiap bagian memiliki fungsi",
  },
  {
    slug: "proses-konstruksi-baja",
    judul: "Proses Konstruksi Baja dari Awal hingga Bangunan Siap",
    gambar: "/images/berita-2.jpg",
    tanggal: "2026-12-08",
    penulisSlug: "aisyah",
    kategoriSlug: "news",
    ringkasan:
      "Membangun gudang, pabrik, atau bangunan komersial dengan baja membutuhkan persiapan yang matang. Proses konstruksi baja tidak berhenti pada pemasangan rangka",
  },
  {
    slug: "kekurangan-konstruksi-baja",
    judul: "Ini dia Kekurangan Konstruksi Baja yang Perlu Dipahami Sebelum Membangun",
    gambar: "/images/berita-3.jpg",
    tanggal: "2026-12-01",
    penulisSlug: "aisyah",
    kategoriSlug: "news",
    ringkasan:
      "Memilih material bangunan bukan hanya soal kekuatan dan kecepatan pengerjaan. Pemilik proyek juga perlu memahami kekurangan konstruksi baja agar dapat",
  },
  {
    slug: "kelebihan-konstruksi-baja",
    judul: "Kelebihan Konstruksi Baja dalam Pembangunan Gedung dan Bangunan Usaha",
    gambar: "/images/berita-4.jpg",
    tanggal: "2026-11-24",
    penulisSlug: "aisyah",
    kategoriSlug: "news",
    ringkasan:
      "Menentukan material utama bangunan bukan sekadar memilih bahan yang kuat. Pemilik proyek juga perlu memikirkan durasi pengerjaan, kebutuhan ruang, kemudahan",
  },
  {
    slug: "jenis-konstruksi-baja",
    judul: "Jenis Konstruksi Baja dan Penggunaannya pada Bangunan",
    gambar: "/images/berita-5.jpg",
    tanggal: "2026-11-17",
    penulisSlug: "aisyah",
    kategoriSlug: "news",
    ringkasan:
      "Konstruksi baja menjadi pilihan untuk berbagai kebutuhan pembangunan, mulai dari gudang, pabrik, bengkel, hingga bangunan komersial. Material baja dapat dibentuk",
  },
  {
    slug: "apa-itu-konstruksi-baja",
    judul: "Apa Itu Konstruksi Baja? Ini Dia Pengertian, Fungsi, dan Penerapannya",
    gambar: "/images/berita-6.jpg",
    tanggal: "2026-11-10",
    penulisSlug: "aisyah",
    kategoriSlug: "news",
    ringkasan:
      "Konstruksi baja sering ditemukan pada bangunan seperti gudang, pabrik, bengkel, hingga gedung komersial. Material ini digunakan untuk membentuk rangka bangunan",
  },
  {
    slug: "tips-memilih-kontraktor-gudang-baja",
    judul: "3+ Tips Memilih Kontraktor Gudang Baja yang Tepat",
    gambar: "/images/berita-7.jpg",
    tanggal: "2026-10-29",
    penulisSlug: "shafa",
    kategoriSlug: "news",
    ringkasan:
      "Memilih kontraktor gudang baja menjadi langkah penting bagi perusahaan yang ingin membangun fasilitas penyimpanan, gudang logistik, maupun bangunan industri. Kontraktor",
  },
  {
    slug: "rangka-baja-gudang",
    judul: "Rangka Baja Gudang, Jenis, Komponen, dan Fungsinya",
    gambar: "/images/berita-8.jpg",
    tanggal: "2026-10-22",
    penulisSlug: "shafa",
    kategoriSlug: "news",
    ringkasan:
      "Rangka baja gudang menjadi salah satu elemen penting dalam pembangunan gudang untuk kebutuhan industri, logistik, manufaktur, maupun penyimpanan barang. Penggunaan",
  },
  {
    slug: "struktur-baja-gudang",
    judul: "Struktur Baja Gudang, Komponen, Jenis, dan Cara Merancangnya",
    gambar: "/images/berita-9.jpg",
    tanggal: "2026-10-15",
    penulisSlug: "shafa",
    kategoriSlug: "news",
    ringkasan:
      "Struktur baja gudang merupakan salah satu elemen penting dalam pembangunan bangunan industri, pusat distribusi, dan fasilitas penyimpanan barang. Struktur ini",
  },
  {
    slug: "konstruksi-lapangan-olahraga",
    judul: "Konstruksi Lapangan Olahraga, Struktur, Lapangan Padel, dan Biaya",
    gambar: "/images/berita-10.jpg",
    tanggal: "2026-10-08",
    penulisSlug: "shafa",
    kategoriSlug: "news",
    ringkasan:
      "Konstruksi lapangan olahraga membutuhkan perencanaan yang matang agar fasilitas yang dibangun aman, kuat, nyaman digunakan, dan memiliki umur pakai yang",
  },
  {
    slug: "konstruksi-baja-gudang",
    judul: "Konstruksi Baja Gudang, Struktur, Rangka, Atap, Proses, dan Cara Memilih Kontraktor",
    gambar: "/images/berita-11.jpg",
    tanggal: "2026-10-01",
    penulisSlug: "shafa",
    kategoriSlug: "news",
    ringkasan:
      "Konstruksi baja gudang menjadi salah satu pilihan yang banyak digunakan untuk membangun bangunan penyimpanan, fasilitas logistik, pabrik, workshop, hingga area",
  },
  {
    slug: "konstruksi-baja-pengertian-jenis-komponen",
    judul: "Konstruksi Baja, Pengertian, Jenis, Komponen, Kelebihan, Proses, dan Standar",
    gambar: "/images/berita-12.jpg",
    tanggal: "2026-09-24",
    penulisSlug: "rosihan",
    kategoriSlug: "news",
    ringkasan:
      "Konstruksi baja menjadi salah satu pilihan populer dalam pembangunan berbagai jenis bangunan, mulai dari gudang, pabrik, workshop, gedung komersial, hingga",
  },
];

export const PER_HALAMAN = 9;

const BULAN = [
  "Januari", "Februari", "Maret", "April", "Mei", "Juni",
  "Juli", "Agustus", "September", "Oktober", "November", "Desember",
];

export function formatTanggal(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  return `${d} ${BULAN[m - 1]} ${y}`;
}

export const namaPenulis = (slug: string) => PENULIS.find((p) => p.slug === slug)?.nama ?? slug;
export const namaKategori = (slug: string) => KATEGORI.find((k) => k.slug === slug)?.nama ?? slug;