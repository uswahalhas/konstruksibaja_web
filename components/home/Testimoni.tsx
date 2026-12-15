"use client";

import Image from "next/image";
import { Quote } from "lucide-react";
import { useEffect, useState } from "react";

// Nanti data ini diambil dari tabel Testimonial di database
const TESTIMONI = [
  {
    nama: "Rina Maharani",
    jabatan: "Owner Commercial Building – Bandung",
    avatar: "/images/avatar-rina.png",
    isi: "Pengerjaan konstruksi bajanya rapi dan tepat waktu. Hasil akhirnya modern dan sangat kokoh.",
  },
  {
    nama: "Budi Santoso",
    jabatan: "Project Manager Industri – Jakarta",
    avatar: "/images/avatar-budi.png",
    isi: "Tim PT. Agung Rahayu Indosteel sangat berpengalaman. Proses fabrikasi sampai pemasangan berjalan lancar.",
  },
  {
    nama: "Dewi Lestari",
    jabatan: "Owner Gudang & Workshop – Surabaya",
    avatar: "/images/avatar-dewi.png",
    isi: "Struktur baja gudang kami selesai sesuai jadwal dan hasilnya sangat kuat. Komunikasinya juga jelas dari awal.",
  },
];

const INTERVAL_MS = 5000;

export default function Testimoni() {
  const [perView, setPerView] = useState(1);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  // Layar lebar (>= 1024px): 2 kartu di samping judul. Di bawah itu: 1 kartu di bawah judul
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const update = () => setPerView(mq.matches ? 2 : 1);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const maxIndex = TESTIMONI.length - perView;

  useEffect(() => {
    if (index > maxIndex) setIndex(0);
  }, [index, maxIndex]);

  // Geser otomatis
  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setIndex((i) => (i >= maxIndex ? 0 : i + 1));
    }, INTERVAL_MS);
    return () => clearInterval(timer);
  }, [paused, maxIndex]);

  return (
    <section className="px-4 py-16 md:py-20">
      <div
        className="relative mx-auto min-h-[545px] max-w-[912px] overflow-hidden bg-slate-100 bg-cover bg-center lg:min-h-[455px] lg:bg-left"
        style={{ backgroundImage: "url(/images/testimoni-bg.jpg)" }}
      >
        {/* Kartu judul: di atas (tengah) pada layar sempit, di kiri pada layar lebar */}
        <div className="relative mx-auto mt-[50px] w-[75%] max-w-[316px] bg-white px-10 py-9 shadow-[0_8px_24px_rgba(0,0,0,0.05)] lg:absolute lg:left-[12%] lg:top-[34%] lg:mt-0 lg:w-[290px] lg:max-w-none">
          <p className="text-lg font-medium text-navy">Customer</p>
          <h2 className="mt-2 font-kondensed text-[42px] font-semibold leading-tight text-black">Testimoni</h2>
        </div>

        {/* Slider */}
        <div
          className="relative px-3 pb-20 pt-10 lg:ml-auto lg:w-[56%] lg:px-0 lg:pb-14 lg:pt-12"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div className="overflow-hidden">
            <div
              className="flex items-start transition-transform duration-700 ease-in-out"
              style={{ transform: `translateX(-${(index * 100) / perView}%)` }}
            >
              {TESTIMONI.map((t) => (
                <article key={t.nama} className="w-full flex-none px-0 lg:w-1/2 lg:px-1.5">
                  <div className="min-h-[207px] bg-white px-6 pb-12 pt-8 text-center shadow-[0_2px_10px_rgba(0,0,0,0.04)] lg:min-h-0 lg:shadow-none">
                    <Quote className="mx-auto text-slate-800" size={52} strokeWidth={1.25} aria-hidden />
                    <p className="mt-6 text-base leading-[1.45] text-slate-800">“{t.isi}”</p>
                  </div>
                  <div className="-mt-6 text-center">
                    <Image
                      src={t.avatar}
                      alt={t.nama}
                      width={44}
                      height={44}
                      className="mx-auto size-11 rounded-full border-2 border-white object-cover"
                    />
                    <h3 className="mt-3 font-kondensed text-lg font-bold text-black">{t.nama}</h3>
                    <p className="mt-1 text-[13px] text-slate-500">{t.jabatan}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Titik penanda */}
          <div className="mt-6 flex justify-center gap-2">
            {Array.from({ length: maxIndex + 1 }).map((_, i) => (
              <button
                key={i}
                type="button"
                aria-label={`Lihat testimoni ${i + 1}`}
                onClick={() => setIndex(i)}
                className={`h-2 rounded-full transition-all ${
                  i === index ? "w-6 bg-navy" : "w-2 bg-slate-400/60"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}