"use client";

import Link from "next/link";
import { useState } from "react";

// Nanti data ini diambil dari tabel ProjectCategory di database
const PROYEK = [
  { nama: "Bangunan Komersial", gambar: "/images/proyek-1.jpg" },
  { nama: "Railing Tangga & Balkon", gambar: "/images/proyek-2.jpg" },
  { nama: "Konstruksi Baja Lapangan Olahraga", gambar: "/images/proyek-3.jpg" },
  { nama: "Konstruksi Baja Gudang Warehouse", gambar: "/images/proyek-4.jpg" },
  { nama: "Pintu Besi", gambar: "/images/proyek-5.jpg" },
];

const DEFAULT_AKTIF = 2;

export default function ProyekUnggulan() {
  const [aktif, setAktif] = useState(DEFAULT_AKTIF);

  return (
    <section className="pb-16 pt-8">
      <div className="mx-auto max-w-container px-4">
        <div className="relative text-center">
          <span
            aria-hidden
            className="pointer-events-none absolute inset-x-0 -top-14 select-none font-judul text-7xl font-bold text-[#f4f4f4] md:text-8xl"
            style={{ WebkitTextStroke: "1.5px #dcdcdc" }}
          >
            Terbaik
          </span>
          <h2 className="relative font-judul text-3xl font-semibold text-teal md:text-[45px]">Proyek Unggulan Kami</h2>
          <p className="relative mx-auto mt-4 max-w-[540px] text-[15px] leading-relaxed text-slate-600">
            Berbagai proyek konstruksi baja telah kami kerjakan dengan hasil yang berkualitas, kokoh, dan
            terpercaya untuk berbagai sektor industri.
          </p>
        </div>

        <div
          className="mt-[104px] flex h-[640px] flex-col gap-1.5 md:h-[560px] md:flex-row"
          onMouseLeave={() => setAktif(DEFAULT_AKTIF)}
        >
          {PROYEK.map((p, i) => {
            const isAktif = i === aktif;
            return (
              <div
                key={p.nama}
                tabIndex={0}
                onMouseEnter={() => setAktif(i)}
                onFocus={() => setAktif(i)}
                onClick={() => setAktif(i)}
                className="relative cursor-pointer overflow-hidden bg-slate-300 bg-cover bg-center transition-[flex-grow] duration-500 ease-out"
                style={{ backgroundImage: `url(${p.gambar})`, flexGrow: isAktif ? 3 : 1, flexBasis: 0 }}
                aria-label={p.nama}
              >
                <div
                  className={`absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent transition-opacity duration-500 ${
                    isAktif ? "opacity-100" : "opacity-0"
                  }`}
                />
                <div
                  className={`absolute inset-x-0 bottom-0 p-6 text-center text-white transition-opacity duration-500 ${
                    isAktif ? "opacity-100" : "pointer-events-none opacity-0"
                  }`}
                >
                  <h3 className="text-xl font-bold md:text-2xl">{p.nama}</h3>
                  <Link
                    href="/project"
                    className="mt-4 inline-block rounded border border-yellow-400 px-6 py-2 text-sm hover:bg-yellow-400 hover:text-black"
                  >
                    Lihat lainnya
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}