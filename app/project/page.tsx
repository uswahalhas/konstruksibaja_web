import type { Metadata } from "next";
import Testimoni from "@/components/home/TestimoniSection";
import { getSettings } from "@/lib/settings";
import { waLink } from "@/lib/whatsapp";
import { prisma } from "@/lib/prisma";

export const metadata: Metadata = { title: "Project", description: "Daftar proyek konstruksi baja PT Agung Rahayu Indosteel: gudang, lapangan olahraga, resort, hingga fasad bangunan komersial." };

const KARTU = [
  ["✪", "Pengalaman Terpercaya", "Lebih dari 30 tahun pengalaman dalam fabrikasi dan konstruksi baja untuk berbagai proyek industri dan komersial."],
  ["✓", "Kualitas Terjamin", "Menggunakan material berkualitas tinggi dan proses fabrikasi presisi untuk menghasilkan konstruksi yang kuat dan tahan lama."],
  ["★", "Pengalaman Terpercaya", "Lebih dari 30 tahun pengalaman dalam fabrikasi dan konstruksi baja untuk berbagai proyek industri dan komersial."],
];

// [judul, foto]
const GALERI = [
  ["Konstruksi Baja Lapangan Olahraga", "Konstruksi-Baja-Lapangan-Olahraga"],
  ["Rak Besi Gudang", "Rak-Besi-Gudang"],
  ["Fabrikasi & Furniture dari Logam Besi", "Fabrikasi-Furniture-dari-Logam-Besi"],
  ["Canopy Baja / Besi", "Canopy-Baja-Besi"],
  ["Railing Tangga & Balkon", "Railing-Tangga-Balkon"],
];

// [judul, kode foto, foto cadangan, deskripsi]
const PROYEK = [
  ["BRI Jambi", "bri", "BRI-Jambi", "Pemasangan Rangka Atap, Kanopi dan Tralis tangga di Proyek BRI Jambi"],
  ["Terre Arena, Lapangan Padel - Cisauk", "padel", "Terre-Arena-Lapangan-Padel-Cisauk", "Konstruksi Struktur Baja untuk Lapangan Padel di daerah Cisauk, Tangerang"],
  ["Patra Jasa Resort - Bali", "resort", "Patra-Jasa-Resort-Bali", "Konstruksi Struktur Baja untuk Resort di daerah Kuta, Bali"],
  ["Patra Jasa Food & Beverage - Semarang", "fnb", "Patra-Jasa-Food-Beverage-Semarang", "Konstruksi Struktur Baja untuk Food & Beverage di daerah Semarang"],
  ["Facade Ruko Green Lake City - Semarang", "ruko", "Facade-Ruko-Green-Lake-City-Semarang", "Pemasangan Facade Ruko Green Lake City"],
];

const tombol = "rounded-full border border-white px-10 py-3 text-sm font-semibold underline hover:bg-white hover:text-slate-900";

export default async function ProjectPage() {
  const settings = await getSettings();
  const wa = waLink(settings.whatsapp, settings.waMsgConsult);
  const daftarProyek = await prisma.project.findMany({ where: { isPublished: true }, orderBy: [{ createdAt: "asc" }] });

  return (
    <>
      <section className="bg-[#0b1f3f] bg-cover bg-center px-4 py-44 text-white"
        style={{ backgroundImage: "linear-gradient(90deg,#0b1f3f 15%,rgba(11,31,63,0.3)), url(/images/projek/hero.jpg), url(/images/layanan/Konstruksi-Baja-Pabrik.jpg)" }}>
        <div className="mx-auto max-w-5xl">
          <h1 className="text-5xl font-bold">Proyek kami</h1>
          <p className="mt-5 max-w-3xl text-sm leading-6">Kami telah menyelesaikan berbagai proyek konstruksi baja untuk gudang, pabrik, bangunan komersial, hingga fasilitas olahraga di berbagai wilayah Indonesia. Setiap proyek dikerjakan dengan standar kualitas tinggi, presisi, dan tepat waktu.</p>
          <div className="mt-10 flex flex-wrap gap-8">
            <a href={wa} target="_blank" rel="noopener noreferrer" className={tombol}>Hubungi Kami</a>
            <a href="#galeri" className={tombol}>Selengkapnya</a>
          </div>
        </div>
      </section>

      <div className="relative mx-auto -mt-12 max-w-5xl px-4">
        <svg aria-hidden viewBox="0 0 900 10" preserveAspectRatio="none" className="absolute -top-2 left-4 h-2.5 w-[calc(100%-2rem)] fill-white">
          <path d={"M0 10V7" + Array.from({ length: 300 }, (_, i) => `L${i * 3 + 1 + (i % 3) / 2} ${((i * i * 13 + i * 7) % 11) * 0.6}L${i * 3 + 3} ${5 + ((i * 7) % 4)}`).join("") + "V10Z"} />
        </svg>
        <ul className="grid gap-4 bg-white p-4 py-12 shadow-2xl md:grid-cols-3">
          {KARTU.map(([ikon, judul, isi], i) => (
            <li key={i} className="p-4 text-center transition duration-300 hover:-translate-y-3 hover:shadow-xl">
              <span aria-hidden className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-red-600 text-2xl text-white">{ikon}</span>
              <h3 className="mt-2 text-lg font-semibold text-blue-900">{judul}</h3>
              <p className="mt-2 text-xs leading-5 text-slate-500">{isi}</p>
            </li>
          ))}
        </ul>
      </div>

      <section id="galeri" className="scroll-mt-24 px-4 py-12">
        <h2 className="relative isolate text-center text-3xl font-bold text-teal-900"><span aria-hidden className="pointer-events-none absolute left-1/2 top-1/2 -z-10 ml-9 -translate-x-1/2 -translate-y-[70%] text-7xl font-bold text-transparent [-webkit-text-stroke:1px_#e5e7eb]">Travel</span>Projek <em className="font-serif text-red-400">Realize</em> Terbaik Kami</h2>
        <p className="mx-auto mt-4 max-w-md text-center text-xs leading-5 text-slate-500">From banking and insurance to wealth management and securities distribution, we dedicated financial services the teams serve</p>
        <ul className="mx-auto mt-12 flex max-w-4xl flex-col gap-1 md:h-[368px] md:flex-row">
          {GALERI.map(([judul, foto], i) => (
            <li key={judul} className={`group relative h-52 overflow-hidden bg-cover bg-center transition-all duration-500 md:h-auto [ul:hover>&]:flex-1 [ul>&:hover]:!flex-[3] ${i === 2 ? "md:flex-[3]" : "md:flex-1"}`}
              style={{ backgroundImage: `url(/images/layanan/${foto}.jpg)` }}>
              <div className={`absolute inset-0 flex flex-col items-center justify-end bg-gradient-to-t from-black/90 to-transparent p-6 text-center text-white transition-opacity duration-500 group-hover:!opacity-100 ${i === 2 ? "" : "md:opacity-0"}`}>
                <h3 className="font-bold">{judul}</h3>
                <a href={wa} target="_blank" rel="noopener noreferrer" className="mt-3 rounded border border-amber-400 px-6 py-2 text-xs font-semibold underline">Lainnya</a>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {daftarProyek.map((p, i) => { const judul = p.title; const isi = p.description ?? ""; const kode = (p.imageUrl ?? "").replace(/^\/images\/projek\//, "").replace(/-\d+\.\w+$/, ""); const cadangan = "Konstruksi-Baja-Pabrik"; return (
        <section key={p.id} className={`px-4 py-4 ${i % 2 === 0 ? "bg-slate-100" : "bg-white"}`}>
          <div className="mx-auto max-w-4xl">
            <div className="grid gap-4 sm:grid-cols-3">
              {[1, 2, 3].map((n) => (
                <div key={n} className="h-[168px] rounded bg-cover bg-center"
                  style={{ backgroundImage: `url(/images/projek/${kode}-${n}.jpg), url(/images/layanan/${cadangan}.jpg)` }} />
              ))}
            </div>
            <h2 className="mt-6 text-2xl font-semibold text-blue-900">{judul}</h2>
            <p className="mb-4 mt-4 font-serif text-sm text-slate-500">{isi}</p>
          </div>
        </section>
      ); })}

      <Testimoni />

      <section className="px-4 py-20">
        <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-between gap-6 bg-[#5a5ebd] bg-[url(/images/projek/Call_to_Actions1.jpg)] bg-cover px-12 py-16 text-white shadow-2xl">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-bold">Hubungi Kami untuk Pemesanan</h2>
            <p className="mt-6 text-xs leading-5">Diskusikan kebutuhan konstruksi baja Anda bersama tim profesional kami dan dapatkan solusi terbaik untuk proyek industri maupun komersial.</p>
          </div>
          <a href={wa} target="_blank" rel="noopener noreferrer" className="rounded-full bg-white px-11 py-4 text-xs font-semibold text-[#5a5ebd] underline">KLIK DISINI</a>
        </div>
      </section>
    </>
  );
}