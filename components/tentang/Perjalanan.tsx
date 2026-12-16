"use client";

import { useEffect, useRef, useState } from "react";

const PERJALANAN = [
  { tahun: "1991", judul: "Awal Berdirinya Agung Rahayu", isi: "Agung Rahayu memulai perjalanan sebagai usaha bengkel las yang berlokasi di Bekasi." },
  { tahun: "1996", judul: "Ekspansi dan Peningkatan Produksi", isi: "Seiring pertumbuhan dan meningkatnya skala proyek, Agung Rahayu melakukan ekspansi untuk menjaring pasar dengan meningkatkan skala produksi dan kualitas dalam industri konstruksi baja." },
  { tahun: "2000", judul: "Memperkuat Bisnis Konstruksi", isi: "CV. Agung Rahayu dibentuk sebagai langkah untuk memperkuat komitmen di bidang konstruksi baja serta meningkatkan mutu dan kualitas pelayanan." },
  { tahun: "2000 – 2025", judul: "Berpengalaman dalam Berbagai Proyek", isi: "Agung Rahayu turut berpartisipasi dan menyukseskan beberapa proyek konstruksi baja, fasad, dan fabrikasi baja dan logam lainnya." },
  { tahun: "Now Future", judul: "Menuju Masa Depan", isi: "PT. Agung Rahayu Indosteel menjaga komitmen, meningkatkan integritas sebagai solusi mitra industri konstruksi baja." },
];

export default function Perjalanan() {
  const ref = useRef<HTMLOListElement>(null);
  const [isi, setIsi] = useState(0);
  const [aktif, setAktif] = useState(0);

  useEffect(() => {
    const hitung = () => {
      const el = ref.current;
      if (!el) return;
      const tinggi = Math.min(Math.max(window.innerHeight * 0.6 - el.getBoundingClientRect().top, 0), el.offsetHeight);
      setIsi(tinggi);
      setAktif(Array.from(el.querySelectorAll("li")).filter((li) => li.offsetTop + 72 <= tinggi).length);
    };
    hitung();
    window.addEventListener("scroll", hitung, { passive: true });
    window.addEventListener("resize", hitung);
    return () => {
      window.removeEventListener("scroll", hitung);
      window.removeEventListener("resize", hitung);
    };
  }, []);

  return (
    <section className="mx-auto max-w-container">
      <div className="bg-[#f5f7fb] px-6 py-12">
        <h2 className="text-center text-[28px] font-semibold text-slate-700">PERJALANAN KAMI</h2>
        <ol ref={ref} className="relative mt-12 space-y-6">
          <span aria-hidden className="absolute inset-y-0 left-1 w-0.5 bg-slate-200 lg:left-1/2 lg:-translate-x-1/2" />
          <span aria-hidden className="absolute left-1 top-0 w-0.5 bg-blue-500 lg:left-1/2 lg:-translate-x-1/2" style={{ height: isi }} />
          {PERJALANAN.map((p, i) => {
            const kanan = i % 2 === 1;
            return (
              <li key={p.tahun} className={`relative pl-8 lg:w-[calc(50%-30px)] lg:pl-0 ${kanan ? "lg:ml-auto" : "lg:text-right"}`}>
                <span className={`absolute left-0 top-[66px] h-3 w-3 rounded-full transition-colors lg:-translate-x-1/2 ${i < aktif ? "bg-blue-500" : "bg-slate-800"} ${kanan ? "lg:left-[-30px]" : "lg:left-[calc(100%+30px)]"}`} />
                <span className={`absolute top-[62px] hidden whitespace-nowrap text-sm text-slate-500 lg:block ${kanan ? "right-[calc(100%+58px)]" : "left-[calc(100%+58px)]"}`}>{p.tahun}</span>
                <span aria-hidden className={`absolute left-6 top-16 h-4 w-4 rotate-45 bg-white ${kanan ? "lg:-left-2" : "lg:-right-2 lg:left-auto"}`} />
                <div className="min-h-36 bg-white p-6 shadow-md shadow-slate-200/60">
                  <p className="text-sm text-slate-500 lg:hidden">{p.tahun}</p>
                  <h3 className="text-xl font-semibold text-[#5b4a7d]">{p.judul}</h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-slate-500">{p.isi}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}