import type { Metadata } from "next";
import Link from "next/link";
import Testimoni from "@/components/layanan/Testimoni";
import { getSettings } from "@/lib/settings";
import { waLink } from "@/lib/whatsapp";
import { prisma } from "@/lib/prisma";

export const metadata: Metadata = { title: "Layanan" };

// [judul, nama gambar, gambar cadangan, deskripsi]
const LAYANAN = [
  ["Konstruksi Baja Gudang Warehouse", "gudang", "proyek-4", "Pembangunan gudang baja dengan struktur kokoh, efisien, dan sesuai standar industri."],
  ["Konstruksi Baja Lapangan Olahraga", "olahraga", "proyek-3", "Konstruksi baja untuk lapangan tenis, padel, futsal, badminton, dan fasilitas olahraga lainnya."],
  ["Konstruksi Baja Pabrik", "pabrik", "proyek-4", "Struktur baja untuk bangunan pabrik yang kuat, aman, dan siap mendukung aktivitas produksi."],
  ["Canopy Baja / Besi", "canopy", "proyek-3", "Pembuatan canopy baja dan besi dengan struktur kokoh, efisien, dan rapi."],
  ["Bangunan Komersial", "komersial", "proyek-1", "Konstruksi baja untuk cafe, restoran, showroom, ruko, supermarket, dan car wash."],
  ["Railing Tangga & Balkon", "railing", "proyek-2", "Railing tangga dan balkon yang aman, elegan, serta menyesuaikan desain bangunan."],
  ["Pintu Besi", "pintu", "proyek-5", "Pintu besi berkualitas dengan desain modern, kuat, dan tahan lama."],
  ["Meja Besi Custom", "meja", "background", "Meja besi custom untuk kebutuhan industri, perkantoran, maupun interior komersial."],
  ["Fasad ACP", "acp", "proyek-1", "Pemasangan fasad ACP modern agar tampilan bangunan lebih elegan dan profesional."],
  ["Fasad Aluminium & Kaca", "kaca", "proyek-1", "Instalasi fasad aluminium dan kaca dengan desain modern dan presisi tinggi."],
  ["Pagar Besi", "pagar", "proyek-5", "Pagar besi yang kuat, aman, dan berdesain modern sesuai kebutuhan properti."],
  ["Gerbang Besi", "gerbang", "proyek-5", "Gerbang besi dengan sistem manual maupun otomatis yang kokoh dan elegan."],
  ["Rak Besi Gudang", "rak", "proyek-4", "Rak besi gudang yang kokoh dan efisien untuk penyimpanan barang."],
];

const KEUNGGULAN = [
  ["Material Berkualitas", "Menggunakan material baja berkualitas tinggi yang memenuhi standar SNI."],
  ["Tim Berpengalaman", "Didukung tenaga profesional dalam perencanaan, fabrikasi, hingga instalasi."],
  ["Pengerjaan Tepat Waktu", "Manajemen proyek terstruktur agar pekerjaan selesai sesuai target."],
  ["Garansi Pekerjaan", "Setiap proyek dikerjakan dengan standar tinggi dan didukung garansi."],
];

const PORTOFOLIO = [
  ["BRI Jambi", "bri", "Pemasangan rangka atap, kanopi, dan tralis tangga."],
  ["Lapangan Padel - Cisauk", "padel", "Struktur baja lapangan padel di Cisauk, Tangerang."],
  ["Patra Jasa Resort", "resort", "Struktur baja untuk resort di Kuta, Bali."],
  ["Patra Jasa Food & Beverage", "fnb", "Struktur baja untuk F&B di Semarang."],
  ["Facade Ruko Green Lake City", "ruko", "Pemasangan facade ruko Green Lake City."],
];

const FAQ = [
  [
    ["Apakah Konstruksi baja melayani proyek di seluruh Indonesia?", "Ya. Kami melayani proyek konstruksi baja di berbagai kota di Indonesia, mulai dari gudang, pabrik, bangunan komersial, hingga fasilitas olahraga."],
    ["Berapa lama proses pengerjaan konstruksi baja?", "Durasi proyek bergantung pada ukuran dan kompleksitas pekerjaan. Setelah survey dan perencanaan, kami akan memberikan estimasi waktu secara rinci."],
    ["Apakah menerima desain custom sesuai kebutuhan?", "Ya. Kami dapat membuat desain struktur baja yang disesuaikan dengan fungsi bangunan, kebutuhan operasional, dan anggaran proyek Anda."],
  ],
  [
    ["Material baja apa yang digunakan?", "Kami menggunakan material baja berkualitas yang memenuhi standar SNI dan disesuaikan dengan spesifikasi teknis setiap proyek."],
    ["Apakah tersedia layanan survey lokasi?", "Ya. Tim kami dapat melakukan survey lokasi untuk menganalisis kondisi lapangan sebelum proses desain dan penawaran."],
    ["Apakah ada garansi untuk setiap proyek?", "Ya. Kami memberikan garansi pekerjaan sesuai kesepakatan kontrak sebagai bentuk komitmen terhadap kualitas konstruksi."],
  ],
];

const hijau = "rounded-md bg-green-500 px-7 py-3 text-sm font-semibold text-white hover:bg-green-600";
const latar = (nama: string, cadangan: string) => ({
  backgroundImage: `url(/images/layanan/${nama}.jpg), url(/images/${cadangan}.${cadangan === "background" ? "webp" : "jpg"})`,
});

export default async function LayananPage() {
  const settings = await getSettings();
  const wa = (pesan: string) => waLink(settings.whatsapp, pesan);
  const umum = wa(settings.waMsgConsult);
  const daftarLayanan = await prisma.service.findMany({ where: { isPublished: true }, orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }] });

  return (
    <>
      <section className="bg-slate-900 bg-cover bg-center px-4 py-20 text-white" style={latar("hero", "background")}>
        <div className="mx-auto max-w-container">
          <h1 className="text-4xl font-bold md:text-5xl">
            Jasa<span className="block text-orange-500">Konstruksi Baja</span>Profesional
          </h1>
          <p className="mt-6 max-w-md text-sm leading-relaxed">Solusi konstruksi baja yang kuat, presisi, dan efisien untuk gudang, pabrik, bangunan komersial, serta berbagai kebutuhan industri di Indonesia.</p>
          <div className="mt-10 flex flex-wrap gap-6">
            <a href="#daftar" className="rounded-full bg-green-500 px-6 py-3 text-sm hover:bg-green-600">Selengkapnya &rarr;</a>
            <a href={umum} target="_blank" rel="noopener noreferrer" className="rounded-full border border-white px-6 py-3 text-sm font-semibold hover:bg-white hover:text-slate-900">Hubungi Kami</a>
          </div>
        </div>
      </section>

      <section id="daftar" className="scroll-mt-24 bg-blue-50 px-4 py-12">
        <h2 className="mx-auto w-fit border-b-2 border-amber-500 px-4 pb-3 text-2xl font-semibold">Layanan Kami</h2>
        <ul className="mx-auto mt-8 flex max-w-5xl flex-wrap justify-center gap-4">
          {daftarLayanan.map((s) => { const judul = s.name; const isi = s.excerpt ?? ""; const kode = (s.imageUrl ?? "").replace(/^\/images\/layanan\//, "").replace(/\.\w+$/, ""); return (
            <li key={s.id} className="flex w-44 flex-col border border-slate-300 bg-white p-2 transition duration-300 hover:-translate-y-2 hover:shadow-xl">
              <div className="h-24 rounded bg-slate-200 bg-cover bg-center" style={s.imageUrl && !s.imageUrl.startsWith("/images/layanan/") ? { backgroundImage: `url(${s.imageUrl})` } : latar(kode || "gudang", "proyek-4")} />
              <h3 className="mt-3 text-sm font-semibold text-slate-700">{judul}</h3>
              <p className="mt-2 text-[11px] leading-relaxed text-slate-500">{isi}</p>
              <a href={wa(`Halo, saya ingin konsultasi mengenai ${judul}.`)} target="_blank" rel="noopener noreferrer" className="mt-auto pt-4 text-center text-xs font-semibold text-green-600">Selengkapnya &rarr;</a>
            </li>
          ); })}
        </ul>
      </section>

      <section className="bg-[#0b172a] px-4 py-6 text-white">
        <ul className="mx-auto grid max-w-container gap-4 sm:grid-cols-2 md:grid-cols-4">
          {KEUNGGULAN.map(([judul, isi]) => (
            <li key={judul} className="border-2 border-white p-3">
              <h3 className="text-sm font-semibold text-orange-400">{judul}</h3>
              <p className="mt-2 text-xs leading-relaxed">{isi}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-slate-50 px-4 py-12">
        <div className="mx-auto grid max-w-container grid-cols-2 gap-4 md:grid-cols-6">
          <div className="col-span-2 md:col-span-1">
            <h2 className="text-2xl font-semibold">Portofolio Terpilih</h2>
            <p className="mt-3 text-xs leading-relaxed text-slate-500">Berbagai proyek konstruksi baja telah kami selesaikan di berbagai wilayah Indonesia.</p>
            <Link href="/project" className="mt-4 inline-block bg-orange-500 px-4 py-2 text-xs text-white">Selengkapnya &rarr;</Link>
          </div>
          {PORTOFOLIO.map(([judul, gambar, isi], i) => (
            <div key={judul} className="flex h-64 flex-col justify-end rounded bg-slate-700 bg-cover bg-center p-2 text-white [text-shadow:0_1px_4px_rgba(0,0,0,0.9)]" style={latar(gambar, `proyek-${i + 1}`)}>
              <h3 className="font-semibold leading-tight">{judul}</h3>
              <p className="mt-1 text-[11px]">{isi}</p>
            </div>
          ))}
        </div>
      </section>

      <Testimoni />

      <section className="bg-[#0b172a] px-4 py-4 text-white">
        <div className="grid items-start gap-6 md:grid-cols-[200px_1fr]">
          <h2 className="text-2xl font-semibold">Pertanyaan umum</h2>
          <div>
            <div className="grid items-start gap-x-4 gap-y-2 md:grid-cols-2">
              {FAQ.map((kolom, k) => (
                <div key={k} className="space-y-2">
                  {kolom.map(([tanya, jawab]) => (
                    <details key={tanya} name={`faq-${k}`} className="group border border-slate-300 px-3 py-2.5">
                      <summary className="flex cursor-pointer list-none gap-2 text-[13px] font-semibold text-slate-200">
                        <span aria-hidden className="transition-transform group-open:rotate-90">&rsaquo;</span>
                        {tanya}
                      </summary>
                      <p className="mt-4 text-[13px] leading-relaxed">{jawab}</p>
                    </details>
                  ))}
                </div>
              ))}
            </div>
            <div className="mt-8 grid items-center justify-items-center gap-6 pb-6 md:grid-cols-[1.4fr_1fr_1fr]">
              <div>
                <h2 className="text-center text-2xl font-semibold">Siap Memulai Proyek Anda?</h2>
                <p className="mt-1 text-[13px] leading-relaxed">Konsultasikan Kebutuhan Konstruksi baja Anda Sekarang juga.<br />Tim kami siap membantu mewujudkan proyek anda.</p>
              </div>
              <a href={umum} target="_blank" rel="noopener noreferrer" className={hijau}>Konsultasi Gratis &rarr;</a>
              <a href={umum} target="_blank" rel="noopener noreferrer" className={hijau}>Hubungi Whatsapp</a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}