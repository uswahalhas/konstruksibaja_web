"use client";

import { useEffect, useState } from "react";

const ISI = "View some of our work and case studies for clients. We will work to deliver that strategy by building out your existing campaigns, or establishing accounts at new networks. It's important to us that you.";

const DATA = [
  { nama: "Mark Jhon", jabatan: "Designer", foto: "Testimonial_img-1-2.jpeg" },
  { nama: "Stive Smith", jabatan: "Manager", foto: "popular-post_img-2-1.jpeg" },
  { nama: "John Abres", jabatan: "Creative Manager", foto: "testimonial_img-11-1.jpeg" },
];

// [file, kiri %, atas %, ukuran px]
const AVATAR: [string, number, number, number][] = [
  ["testimonial_img-11-1.jpeg", 39.5, 23.5, 64],
  ["avatar-1.png", 78.5, 9, 48],
  ["avatar-2.png", 69.5, 45, 31],
  ["avatar-3.png", 41.5, 71.5, 44],
  ["avatar-4.png", 77.5, 93, 56],
];

// [warna, kiri %, atas %]
const TITIK: [string, number, number][] = [
  ["#10d9a0", 59, 16.5], ["#fb7f9c", 73, 29], ["#6d14d9", 40, 47], ["#fbbf4c", 73, 70], ["#5b8ff9", 60, 83],
];

// bentuk peta: [lebar %, tinggi %, posisi x %, posisi y %]
const PETA = [[24, 20, 22, 34], [30, 18, 55, 24], [20, 24, 14, 55], [28, 30, 46, 52], [18, 26, 34, 78], [26, 22, 76, 46], [20, 20, 82, 74]]
  .map(([w, h, x, y]) => `radial-gradient(ellipse ${w}% ${h}% at ${x}% ${y}%, #000 70%, transparent 100%)`)
  .join(",");

export default function Testimoni() {
  const [aktif, setAktif] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setAktif((a) => (a + 1) % DATA.length), 4000);
    return () => clearInterval(t);
  }, []);

  return (
    <section className="relative overflow-hidden bg-white py-10">
      <h2 className="mx-auto w-[120px] border-b-[3px] border-blue-500 pb-4 text-center text-2xl font-semibold text-black">Testimoni</h2>
      <span aria-hidden className="absolute -right-[180px] top-1/2 hidden h-[310px] w-[310px] rounded-full bg-blue-50/70 md:block" />
      <div className="relative mt-10 grid grid-cols-1 items-center gap-6 md:grid-cols-[44%_minmax(0,1fr)]">
        <div className="relative h-[480px]">
          <div aria-hidden className="absolute inset-0 bg-[radial-gradient(#e5e7eb_1.5px,transparent_1.5px)] [background-size:9px_9px]" style={{ WebkitMaskImage: PETA, maskImage: PETA }} />
          {AVATAR.map(([file, x, y, s]) => (
            <span key={file} className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full bg-indigo-300 bg-cover bg-center shadow-[0_8px_24px_rgba(99,102,241,0.35)]"
              style={{ left: `${x}%`, top: `${y}%`, width: s, height: s, backgroundImage: `url(/images/layanan/${file})` }} />
          ))}
          {TITIK.map(([warna, x, y]) => (
            <span key={warna} className="absolute h-2 w-2 rounded-full" style={{ left: `${x}%`, top: `${y}%`, background: warna, boxShadow: `0 4px 10px ${warna}` }} />
          ))}
        </div>

        <div className="relative min-w-0 px-4 md:px-0">
          <div className="overflow-hidden">
            <div className="flex transition-transform duration-700 ease-out" style={{ transform: `translateX(-${aktif * 100}%)` }}>
              {DATA.map((d) => (
                <figure key={d.nama} className="w-full shrink-0 pb-8 shadow-[-10px_0_20px_-14px_rgba(0,0,0,0.2)]"><div className="relative max-w-[490px]">
                  <blockquote className="text-sm leading-7 text-slate-500">{ISI}</blockquote>
                  <figcaption className="mt-7 flex items-center gap-4">
                    <img src={`/images/layanan/${d.foto}`} alt="" className="h-14 w-14 rounded-full object-cover" />
                    <span>
                      <span className="block text-xl font-bold text-slate-600">{d.nama}</span>
                      <span className="block text-sm text-slate-500">{d.jabatan}</span>
                    </span>
                  </figcaption><span aria-hidden className="absolute -bottom-6 right-0 text-8xl leading-none text-blue-100">&rdquo;</span></div>
                </figure>
              ))}
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
}