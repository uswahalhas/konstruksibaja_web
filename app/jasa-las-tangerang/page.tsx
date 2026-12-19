import fs from "node:fs";
import path from "node:path";
import Link from "next/link";
import type { Metadata } from "next";
import Slider from "@/components/las/Slider";
import { getSettings } from "@/lib/settings";
import { waLink } from "@/lib/whatsapp";

export const metadata: Metadata = { title: "Jasa Las Tangerang", description: "Jasa las dan fabrikasi baja di Tangerang oleh PT Agung Rahayu Indosteel: pagar, kanopi, railing, dan struktur baja dengan hasil rapi dan tepat waktu." };

const L = "/images/layanan/";
const P = "/images/projek/";
const LAYANAN = [
  ["Tralis Pagar Besi", "Pagar-Besi"], ["Kanopy Baja / Besi", "Canopy-Baja-Besi"], ["Gerbang Besi", "Gerbang-Besi"], ["Rak Besi Gudang", "Rak-Besi-Gudang"],
  ["Railing Tangga & Balkon", "Railing-Tangga-Balkon"], ["Konstruksi Baja Gudang Warehouse", "Konstruksi-Baja-Gudang-Warehouse"],
  ["Konstruksi Baja Lapangan Olahraga", "Konstruksi-Baja-Lapangan-Olahraga"], ["Meja Besi Custom", "Meja-Besi-Custom"],
];
const HASIL = [["Pemasangan Rangka Atap BRI", "bri-3"], ["Terre Arena, Lapangan Padel", "padel-2"], ["Patra Jasa Resort", "resort-1"], ["Patra Jasa Food & Beverage", "fnb-2"], ["Facade Ruko Green Lake City", "ruko-3"]];
const merah = "inline-block rounded-full bg-red-700 px-8 py-3 text-sm font-semibold text-white hover:bg-red-800";
const judul = "text-2xl font-bold text-red-700";
const kartu = "border border-slate-300 bg-slate-50 p-2 text-center transition duration-300 hover:-translate-y-2 hover:shadow-xl";
const hero = { backgroundImage: "linear-gradient(90deg,rgba(2,10,20,.6),rgba(2,10,20,0)), url(/images/las/hero.jpg), url(/images/layanan/Meja-Besi-Custom.jpg)" };

export default async function Page() {
  const s = await getSettings();
  const wa = waLink(s.whatsapp, s.waMsgConsult);
  const dir = path.join(process.cwd(), "public/images/las/slide");
  const isi = fs.existsSync(dir) ? fs.readdirSync(dir).filter((f) => /\.(jpe?g|png|webp)$/i.test(f)) : [];
  const slide = isi.length ? isi.map((f) => `/images/las/slide/${encodeURIComponent(f)}`) : HASIL.map(([, f]) => `${P}${f}.jpg`);
  const tombol = (teks: string) => (<a href={wa} target="_blank" rel="noopener noreferrer" className={merah}>{teks}</a>);

  return (
    <>
      <section className="bg-cover bg-center px-4 py-10 text-white" style={hero}>
        <div className="mx-auto max-w-4xl">
          <h1 className="text-5xl font-bold">Bengkel Las<span className="block text-red-600">Tangerang</span></h1>
          <p className="mt-3 text-xl font-semibold">Cepat, Rapi, Bergaransi</p>
          <p className="mb-8 mt-4 max-w-md text-sm leading-6">Jasa las panggilan yang mengerjakan pembuatan, pemasangan, hingga perbaikan berbagai kebutuhan berbahan besi dan stainless steel. Mulai dari las pagar, tralis, kanopi, pintu besi, railing tangga, hingga konstruksi sederhana.</p>
          {tombol("Konsultasi & Minta Estimasi Harga")}
          <ul className="mt-10 flex flex-wrap gap-8 text-xs">
            {["Survey Lokasi", "Bisa Custom", "Berpengalaman", "Material Berkualitas"].map((t) => (<li key={t} className="font-semibold"><span className="mr-1 text-red-600">&#9679;</span>{t}</li>))}
          </ul>
        </div>
      </section>

      <section className="mx-auto grid max-w-4xl items-center gap-8 px-4 py-10 md:grid-cols-3">
        <div>
          <h2 className={judul}>Jasa Las Tangerang untuk Berbagai Kebutuhan</h2>
          <p className="mt-4 text-xs leading-5 text-slate-600">Mencari Jasa Las Tangerang terdekat yang bisa mengerjakan pembuatan, pemasangan, hingga perbaikan berbagai kebutuhan berbahan besi atau stainless steel?</p>
          <p className="mt-4 text-xs leading-5 text-slate-600">Memilih penyedia jasa las yang tepat menjadi langkah penting agar hasil pekerjaan tidak hanya kuat, tetapi juga rapi dan sesuai kebutuhan.</p>
        </div>
        <img src={`${P}bri-1.jpg`} alt="" className="h-52 w-full object-cover" />
        <ul className="space-y-8 text-sm">
          {[["Pengerjaan Profesional", "Hasil rapi & berkualitas"], ["Layanan Panggilan", "Langsung ke lokasi"], ["Harga Transparan", "Sesuai kebutuhan"]].map(([a, b]) => (<li key={a}><b className="block text-red-700">&#9733; {a}</b><span className="text-xs text-slate-500">{b}</span></li>))}
        </ul>
      </section>

      <section className="bg-[#0f1922] px-4 py-6 text-white">
        <div className="mx-auto grid max-w-4xl items-center gap-6 md:grid-cols-3">
          <div>
            <h2 className="text-lg font-bold">Sudah Dipercaya Untuk Berbagai Pekerjaan Las</h2>
            <div className="mt-4 flex justify-between text-center text-xs">
              {["Proyek Selesai", "Pelanggan Puas", "Angka Keren"].map((t) => (<p key={t}><b className="block text-3xl text-red-600">200+</b>{t}</p>))}
            </div>
          </div>
          <img src={`${P}fnb-2.jpg`} alt="" className="h-40 w-full object-cover" />
          <div className="bg-white p-5 text-slate-600">
            <p className="text-amber-400">&#9733;&#9733;&#9733;&#9733;&#9733;</p>
            <p className="my-4 text-sm">Tulis ulasan pelanggan di sini.</p>
            <b className="text-sm text-slate-900">Nama Pelanggan</b>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 py-10">
        <h2 className={judul}>Layanan Jasa Las Tangerang</h2>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2 md:grid-cols-4">
          {LAYANAN.map(([nama, foto]) => (
            <li key={nama} className={kartu}>
              <img src={`${L}${foto}.jpg`} alt="" className="h-28 w-full object-cover" />
              <h3 className="my-3 text-sm font-semibold">{nama}</h3>
              <a href={wa} target="_blank" rel="noopener noreferrer" className="text-xs font-semibold text-green-600">Selengkapnya &rarr;</a>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-[#0f1922] px-4 py-10 text-white">
        <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-between gap-6">
          <h2 className="max-w-xs text-2xl font-bold">Kenapa Harus Jasa Las Tangerang?</h2>
          <ul className="flex flex-wrap gap-6 text-center text-xs">
            {[["Pengerjaan Rapi", "Rapi & presisi"], ["Bisa Custom", "Sesuai kebutuhan"], ["Survey Lokasi", "Pengukuran akurat"], ["Area Layanan Luas", "Tangerang & sekitarnya"]].map(([a, b]) => (<li key={a}><b className="block">{a}</b>{b}</li>))}
          </ul>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 py-10">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 className={`${judul} max-w-xs`}>Hasil Pengerjaan Jasa Las Tangerang</h2>
          <Link href="/project" className="rounded bg-red-700 px-5 py-2.5 text-xs text-white">Lihat Semua Portofolio &rarr;</Link>
        </div>
        <ul className="mt-6 grid gap-4 sm:grid-cols-3 md:grid-cols-5">
          {HASIL.map(([nama, foto]) => (
            <li key={nama} className={kartu}>
              <img src={`${P}${foto}.jpg`} alt="" className="h-24 w-full object-cover" />
              <h3 className="my-3 text-sm font-semibold">{nama}</h3>
              <Link href="/project" className="text-xs font-semibold text-green-600">Projek Lainnya &rarr;</Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="mx-auto grid max-w-4xl items-center gap-8 px-4 py-10 md:grid-cols-2">
        <Slider foto={slide} />
        <div>
          <p className="text-xs font-semibold text-red-700">Cepat, Rapi, Bergaransi</p>
          <h2 className={`${judul} mt-3`}>Kenapa Harus Memilih Agung Rahayu Indosteel?</h2>
          <p className="mt-4 text-xs leading-5 text-slate-600">Setiap pengerjaan kami utamakan dengan hasil yang rapi, kuat, dan sesuai kebutuhan. Mulai dari pengukuran, pemilihan material, hingga proses pemasangan dikerjakan dengan teliti.</p>
          <ul className="mt-8 flex justify-between gap-4 text-xs">
            {[["Pengerjaan Cepat", "Tepat waktu & efisien."], ["Hasil Rapi", "Hasil rapi & berkualitas."], ["Bergaransi", "Aman & terpercaya."]].map(([a, b]) => (<li key={a}><b className="block text-red-700">{a}</b>{b}</li>))}
          </ul>
        </div>
      </section>

      <section className="bg-sky-50 px-4 py-8">
        <div className="mx-auto grid max-w-4xl items-center gap-8 md:grid-cols-3">
          <img src={`${L}Bangunan-Komersial.jpg`} alt="" className="h-80 w-full object-cover" />
          <div>
            <h2 className="font-bold text-red-700">Berapa harga Jasa Las Tangerang?</h2>
            <p className="my-4 text-xs text-slate-500">Harga menyesuaikan dengan:</p>
            <ul className="grid grid-cols-2 gap-2 text-xs">
              {["Jenis Pekerjaan", "Tingkat Kesulitan", "Ukuran", "Lokasi Pemasangan", "Material", "Finishing"].map((t) => (<li key={t}><span className="text-red-600">&#10003;</span> {t}</li>))}
            </ul>
          </div>
          <div className="text-center">
            <div className="mx-auto h-52 bg-contain bg-center bg-no-repeat" style={{ backgroundImage: "url(/images/las/tukang.png)" }} />
            <a href={wa} target="_blank" rel="noopener noreferrer" className="inline-block rounded bg-red-700 px-6 py-3 text-sm font-semibold text-white">Minta Estimasi Harga &rarr;</a>
          </div>
        </div>
      </section>

      <section className="mt-4 bg-cover bg-center px-4 py-12 text-white" style={hero}>
        <div className="mx-auto max-w-4xl">
          <h2 className="text-2xl font-bold">Butuh Jasa Las di Tangerang?</h2>
          <p className="mb-8 mt-4 max-w-md text-sm leading-6">Kirim foto, ukuran atau desain pekerjaan yang Anda butuhkan. Kami akan membantu memberikan informasi dan estimasi sesuai kebutuhan.</p>
          {tombol("Konsultasi & Minta Estimasi Harga")}
        </div>
      </section>
    </>
  );
}