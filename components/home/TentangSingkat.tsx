import Image from "next/image";
import Link from "next/link";
import { ShieldCheck, HardHat, Clock } from "lucide-react";

const KEUNGGULAN = [
  { icon: ShieldCheck, judul: "Material Baja Berkualitas", isi: "Material baja berkualitas tinggi untuk konstruksi yang kuat dan tahan lama." },
  { icon: HardHat, judul: "Tim Profesional & Berpengalaman", isi: "Didukung tenaga ahli berpengalaman di bidang konstruksi baja." },
  { icon: Clock, judul: "Pengerjaan Tepat Waktu", isi: "Pengerjaan cepat, efisien, dan sesuai target proyek." },
];

export default function TentangSingkat() {
  return (
    <section id="tentang" className="mx-auto grid max-w-container gap-10 px-4 py-14 md:grid-cols-2 md:py-20">
      <div>
        <h2 className="text-2xl font-semibold leading-snug text-tentang md:text-[30px]">
          Mitra Konstruksi Baja Profesional untuk Proyek Industri Modern
        </h2>
        <p className="mt-5 leading-relaxed text-slate-500">
          PT. Agung Rahayu Indosteel merupakan perusahaan yang bergerak di bidang fabrikasi dan konstruksi baja
          industri dan komersial. Kami melayani pengerjaan struktur baja, pemasangan, fabrikasi custom, hingga
          pembangunan fasilitas industri dengan standar kualitas terbaik.
        </p>

        <ul className="mt-10 grid gap-8 text-center sm:grid-cols-3">
          {KEUNGGULAN.map(({ icon: Icon, judul, isi }) => (
            <li key={judul}>
              <Icon className="mx-auto text-ink" size={40} strokeWidth={1.5} aria-hidden />
              <h3 className="mt-4 text-sm font-semibold text-slate-800">{judul}</h3>
              <p className="mt-3 text-xs leading-relaxed text-slate-500">{isi}</p>
            </li>
          ))}
        </ul>

        <Link
          href="/tentang-kami"
          className="mt-10 inline-block rounded-full bg-brand px-8 py-3 text-sm text-white transition-colors hover:bg-brand-dark"
        >
          Selengkapnya tentang kami
        </Link>
      </div>

      <div className="relative min-h-72 overflow-hidden rounded-xl">
        <Image
          src="/images/tentang.jpg"
          alt="Pekerja di proyek konstruksi baja"
          fill
          sizes="(min-width: 768px) 50vw, 100vw"
          className="object-cover"
        />
      </div>
    </section>
  );
}