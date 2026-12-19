import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Montserrat } from "next/font/google";
import { Banknote, Building2, CalendarDays, CheckCircle2, Clock, Gem, HardHat, Layers, ShieldCheck, Target, User, Wrench } from "lucide-react";
import Perjalanan from "@/components/tentang/Perjalanan";
import Angka from "@/components/tentang/Angka";
import { getSettings } from "@/lib/settings";
import { waLink } from "@/lib/whatsapp";

const montserrat = Montserrat({ subsets: ["latin"], weight: "800" });

export const metadata: Metadata = { title: "Tentang Kami", description: "Profil PT Agung Rahayu Indosteel, kontraktor konstruksi baja industri dan komersial di Tangerang: perjalanan, keunggulan, dan komitmen kualitas kami." };

const NILAI = [
  { icon: Building2, judul: "Material Baja Berkualitas", isi: "Menggunakan material baja bersertifikat SNI dan standar internasional." },
  { icon: HardHat, judul: "Tim Profesional", isi: "Tenaga kerja terlatih dan bersertifikat di bidang konstruksi baja." },
  { icon: Clock, judul: "Pengerjaan Tepat Waktu", isi: "Komitmen penyelesaian proyek sesuai timeline yang disepakati." },
  { icon: ShieldCheck, judul: "Safety First", isi: "Menerapkan standar K3 yang ketat di setiap proyek kami." },
];

const LAYANAN = [
  { icon: Building2, judul: "Steel Construction", isi: "Konstruksi baja untuk gudang, pabrik, bangunan industri dan komersial dengan struktur kuat dan efisien.", poin: ["Struktur Gudang & Pabrik", "Bangunan Komersial", "Pekerjaan Struktur Baja"] },
  { icon: Wrench, judul: "Steel Fabrication", isi: "Fabrikasi baja custom untuk kebutuhan industri dan komersial dengan hasil yang presisi.", poin: ["Fabrikasi Rangka Baja", "Kanopi & Tangga Besi"] },
  { icon: Layers, judul: "Interior & Exterior", isi: "Pengerjaan fasad, railing, pagar modern dan kebutuhan interior industrial premium.", poin: ["Fasad Bangunan Modern", "Interior Industrial", "Pagar & Gerbang Premium"] },
];

const ALASAN = [
  { icon: CalendarDays, judul: "30+ Tahun Pengalaman", isi: "Pengalaman panjang di industri konstruksi baja Indonesia." },
  { icon: Gem, judul: "Material Berkualitas", isi: "Menggunakan baja bersertifikat dengan standar SNI & internasional." },
  { icon: User, judul: "Tim Profesional", isi: "Tenaga ahli bersertifikat dan berpengalaman di bidangnya." },
  { icon: Banknote, judul: "Harga Kompetitif", isi: "Harga terbaik tanpa mengorbankan kualitas pekerjaan." },
  { icon: Clock, judul: "Pengerjaan Tepat Waktu", isi: "Disiplin waktu dan komitmen deadline yang ketat." },
  { icon: Target, judul: "Safety & Precision", isi: "Standar K3 tinggi dengan hasil pengerjaan presisi." },
];

const wadah = "mx-auto max-w-container px-4";
const judulSeksi = "text-center text-2xl font-semibold text-[#1b4f8a] md:text-[28px]";
const tombolGaris = "min-w-44 rounded-full border border-white px-8 py-3 text-center text-sm font-bold uppercase transition-colors hover:bg-white hover:text-slate-900";

export default async function TentangKamiPage() {
  const settings = await getSettings();

  return (
    <>
      <section className="mx-auto max-w-container">
        <div className="relative isolate flex min-h-[700px] flex-col items-center justify-center bg-cover bg-center px-6 py-16 text-center text-white" style={{ backgroundImage: "url(/images/Tentang-Kami-1.jpg)" }}>
          <div className="absolute inset-0 -z-10 bg-black/10" />
          <p className="text-2xl font-semibold text-amber-400">About Us</p>
          <h1 className={`${montserrat.className} mt-3 text-4xl md:text-[64px]`}>Tentang Kami</h1>
          <p className="mt-5 max-w-3xl text-[17px] leading-snug">
            PT Agung Rahayu Indosteel merupakan perusahaan yang bergerak di bidang fabrikasi dan konstruksi baja untuk kebutuhan industri maupun komersial. Dengan pengalaman bertahun-tahun, kami menghadirkan solusi konstruksi yang kuat, presisi, dan terpercaya.
          </p>
          <p className="mt-3 max-w-3xl text-[17px] leading-snug">
            Kami melayani pengerjaan struktur baja, workshop fabrication, pemasangan konstruksi, hingga pengembangan fasilitas industri dengan standar kualitas terbaik.
          </p>
        </div>
      </section>

      <section className={`${wadah} py-16`}>
        <h2 className={judulSeksi}>TENTANG KAMI</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <div className="text-[15px] leading-relaxed text-slate-500">
            <p>PT Agung Rahayu Indosteel merupakan perusahaan yang bergerak di bidang fabrikasi dan konstruksi baja industri dan komersial. Kami melayani pengerjaan struktur baja, pemasangan, fabrikasi custom, hingga pembangunan fasilitas industri dengan standar kualitas terbaik.</p>
            <p className="mt-5">Membawa pengalaman sejak awal 1990-an, kami telah berkembang dari sebuah bengkel sederhana menjadi perusahaan konstruksi yang dipercaya menangani berbagai proyek strategis. Bagi kami, konstruksi bukan sekadar mendirikan struktur, melainkan membangun keandalan dan kepercayaan.</p>
            <div className="mt-8 flex items-center gap-3 rounded-lg bg-slate-100 p-4">
              <Target className="shrink-0 rounded-lg bg-[#1b4f8a] p-2 text-white" size={40} aria-hidden />
              <div>
                <h3 className="font-semibold text-[#1b4f8a]">Misi Kami</h3>
                <p className="text-xs">Menghadirkan solusi konstruksi baja yang kokoh, presisi, dan efisien dengan standar kualitas internasional.</p>
              </div>
            </div>
          </div>
          <div className="relative min-h-[430px] overflow-hidden rounded-lg">
            <Image src="/images/Tentang-kami-rrjdha55qtkll30yv6svkfdkwes5rvpayx07jh14m0.jpg" alt="Pekerja di proyek konstruksi baja" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
          </div>
        </div>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 md:grid-cols-4">
          {NILAI.map(({ icon: Icon, judul, isi }) => (
            <li key={judul} className="group rounded-2xl border-2 border-slate-100 p-3 transition duration-300 hover:-translate-y-2 hover:border-slate-400 hover:shadow-lg">
              <span className="inline-flex rounded-lg bg-blue-50 p-2 text-[#1b4f8a] transition-colors group-hover:bg-[#1b4f8a] group-hover:text-white"><Icon size={22} aria-hidden /></span>
              <h3 className="mt-2 text-lg font-semibold text-slate-600">{judul}</h3>
              <p className="mt-2 text-xs text-slate-500">{isi}</p>
            </li>
          ))}
        </ul>
      </section>

      <Perjalanan />

      <section className={wadah}>
        <div className="px-4 py-10" style={{ background: "radial-gradient(ellipse 12% 6% at 31% 0%, #22d3ee 0%, transparent 100%), radial-gradient(circle at 30% 8%, #0047d9 0 17%, transparent 17.5%), radial-gradient(circle at 0% 62%, #0050ff 0 10%, transparent 24%), linear-gradient(105deg, #00146b 0%, #00279c 45%, #003db5 100%)" }}>
          <h2 className="text-center text-2xl font-semibold text-white">LAYANAN KAMI</h2>
          <p className="mt-3 text-center text-sm text-white">Kami menyediakan layanan konstruksi baja terlengkap untuk kebutuhan industri dan komersial Anda.</p>
          <ul className="mt-10 grid gap-6 md:grid-cols-3">
            {LAYANAN.map(({ icon: Icon, judul, isi, poin }) => (
              <li key={judul} className="flex flex-col rounded-3xl bg-white p-4 transition duration-300 hover:-translate-y-2 hover:shadow-xl">
                <span className="inline-flex w-fit rounded-xl bg-blue-50 p-2.5 text-[#1b4f8a]"><Icon size={22} aria-hidden /></span>
                <h3 className="mt-3 text-xl font-semibold text-[#1b4f8a]">{judul}</h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-500">{isi}</p>
                <ul className="my-5 space-y-1 text-xs text-slate-600">
                  {poin.map((x) => (
                    <li key={x} className="flex items-center gap-2"><CheckCircle2 size={13} className="text-[#1b4f8a]" aria-hidden />{x}</li>
                  ))}
                </ul>
                <Link href="/layanan" className="mt-auto text-sm font-semibold text-[#1b4f8a] underline mx-6 mb-2">Selengkapnya &rarr;</Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={wadah}>
        <div className="bg-slate-50 px-6 py-10">
          <h2 className="text-center text-2xl font-semibold text-slate-700">Kenapa Memilih Kami</h2>
          <p className="mt-4 text-center text-sm text-slate-500">ini jawaban kenapa kamu harus memilih kami</p>
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 md:grid-cols-3">
            {ALASAN.map(({ icon: Icon, judul, isi }) => (
              <li key={judul} className="flex items-start gap-2 rounded-2xl border-x border-slate-300 bg-transparent p-3 transition duration-300 hover:-translate-y-2 hover:bg-white hover:shadow-xl">
                <span className="mt-1 shrink-0 rounded-lg bg-blue-50 p-1.5 text-[#1b4f8a]"><Icon size={18} aria-hidden /></span>
                <div>
                  <h3 className="text-lg font-semibold leading-snug text-slate-600">{judul}</h3>
                  <p className="mt-1 text-[13px] leading-relaxed text-slate-500">{isi}</p>
                </div>
              </li>
            ))}
          </ul>
          <Angka />
        </div>
      </section>

      <section className={wadah}>
        <div className="relative isolate bg-cover bg-center px-6 py-24 text-center text-white" style={{ backgroundImage: "url(/images/pexels-photo-36397980-36397980-scaled.jpg)" }}>
          <div className="absolute inset-0 -z-10 bg-black/60" />
          <p className="text-sm">Create your own</p>
          <h2 className="mx-auto mt-2 max-w-xl text-3xl font-bold md:text-4xl">Wujudkan Proyek Konstruksi Baja Anda Bersama Kami</h2>
          <p className="mx-auto mt-6 max-w-xl text-sm">Konsultasikan kebutuhan proyek konstruksi baja Anda dengan tim ahli kami. Kami siap memberikan solusi terbaik untuk setiap kebutuhan Anda.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link href="/layanan" className={tombolGaris}>Selengkapnya</Link>
            <a href={waLink(settings.whatsapp, settings.waMsgConsult)} target="_blank" rel="noopener noreferrer" className={tombolGaris}>Konsultasi</a>
          </div>
        </div>
      </section>
    </>
  );
}