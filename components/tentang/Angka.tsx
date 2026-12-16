"use client";

import { useEffect, useRef, useState } from "react";
import { Poppins } from "next/font/google";

const poppins = Poppins({ subsets: ["latin"], weight: ["600", "700"] });

const ANGKA = [
  { nilai: 256, akhiran: "+", label: "Projects" },
  { nilai: 30, akhiran: "+", label: "Years Experience" },
  { nilai: 99, akhiran: "%", label: "Satisfaction" },
  { nilai: 100, akhiran: "%", label: "commitment" },
];

export default function Angka() {
  const ref = useRef<HTMLDListElement>(null);
  const [maju, setMaju] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let frame = 0;
    const pengamat = new IntersectionObserver(([masuk]) => {
      cancelAnimationFrame(frame);
      if (!masuk.isIntersecting) {
        setMaju(0);
        return;
      }
      let mulai = 0;
      const jalan = (waktu: number) => {
        if (!mulai) mulai = waktu;
        const t = Math.min((waktu - mulai) / 2000, 1);
        setMaju(1 - Math.pow(1 - t, 3));
        if (t < 1) frame = requestAnimationFrame(jalan);
      };
      frame = requestAnimationFrame(jalan);
    });
    pengamat.observe(el);
    return () => {
      pengamat.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <dl ref={ref} className={`${poppins.className} mt-6 grid grid-cols-2 gap-6 rounded-lg bg-gradient-to-b from-[#0f4c8f] to-[#1d62b5] p-6 text-center text-white md:grid-cols-4`}>
      {ANGKA.map((a) => (
        <div key={a.label} className="flex flex-col-reverse">
          <dt className="mt-1 text-base font-semibold">{a.label}</dt>
          <dd className="text-4xl font-bold tabular-nums">{Math.round(a.nilai * maju)}{a.akhiran}</dd>
        </div>
      ))}
    </dl>
  );
}