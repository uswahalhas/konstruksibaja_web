import Image from "next/image";
import Link from "next/link";
import { Folder, User } from "lucide-react";

// Nanti data ini diambil dari tabel Post di database
const BERITA = [
  {
    judul: "Komponen Konstruksi Baja dan Fungsi Setiap Bagiannya",
    gambar: "/images/berita-1.jpg",
    tanggal: "15",
    bulan: "Des",
    penulis: "Nur Aisyah",
    kategori: "News",
    href: "/blog",
  },
  {
    judul: "Proses Konstruksi Baja dari Awal hingga Bangunan Siap",
    gambar: "/images/berita-2.jpg",
    tanggal: "08",
    bulan: "Des",
    penulis: "Nur Aisyah",
    kategori: "News",
    href: "/blog",
  },
  {
    judul: "Ini dia Kekurangan Konstruksi Baja yang Perlu Dipahami Sebelum Membangun",
    gambar: "/images/berita-3.jpg",
    tanggal: "01",
    bulan: "Des",
    penulis: "Nur Aisyah",
    kategori: "News",
    href: "/blog",
  },
];

export default function BeritaTerbaru() {
  return (
    <section className="bg-[#f7f8fa] py-16 md:py-20">
      <div className="mx-auto max-w-container px-4">
        <div className="text-center">
          <h2 className="font-sistem text-[30px] font-medium text-navy">Berita Terbaru</h2>
          <div className="mt-3 flex items-center justify-center gap-1" aria-hidden>
            <span className="size-1 rounded-full bg-link" />
            <span className="size-1 rounded-full bg-link" />
            <span className="h-1 w-6 rounded-full bg-link" />
          </div>
          <p className="mt-4 text-sm text-slate-700">
            Temukan informasi terbaru seputar konstruksi baja, proyek industri, dan tips pembangunan modern dari
            PT. Agung Rahayu Indosteel.
          </p>
        </div>

        <div className="mt-14 grid items-start gap-6 md:grid-cols-3">
          {BERITA.map((b) => (
            <article key={b.judul} className="group bg-white p-4 shadow-[0_10px_30px_rgba(0,0,0,0.08)]">
              <Link href={b.href} className="relative block aspect-[3/2]">
                <div className="absolute inset-0 overflow-hidden">
                  <Image
                    src={b.gambar}
                    alt={b.judul}
                    fill
                    sizes="(min-width: 768px) 33vw, 100vw"
                    className="object-cover transition-transform duration-500 ease-out group-hover:rotate-3 group-hover:scale-110"
                  />
                </div>
                <span className="absolute -left-7 bottom-0 flex h-10 w-[54px] flex-col items-center justify-center bg-gradient-to-br from-[#1de9b6] to-[#1bc5e0] leading-none text-white">
                  <span className="text-lg font-bold">{b.tanggal}</span>
                  <span className="mt-0.5 text-xs">{b.bulan}</span>
                </span>
              </Link>

              <div className="mt-8 flex items-center gap-8 px-3 text-sm text-link">
                <Link href="/blog/penulis/aisyah" className="flex items-center gap-2 hover:underline">
                  <User size={16} aria-hidden /> {b.penulis}
                </Link>
                <Link href="/blog/kategori/news" className="flex items-center gap-2 hover:underline">
                  <Folder size={16} aria-hidden /> {b.kategori}
                </Link>
              </div>

              <h3 className="mt-5 px-3 pb-5 font-sistem text-base font-semibold leading-snug text-judulkartu">
                <Link href={b.href} className="hover:text-link">
                  {b.judul}
                </Link>
              </h3>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}