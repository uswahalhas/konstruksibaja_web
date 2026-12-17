"use client";
import { useEffect, useState } from "react";

export default function Slider({ foto }: { foto: string[] }) {
  const [i, setI] = useState(0);
  const n = foto.length;
  const geser = (arah: number) => setI((a) => (a + arah + n) % n);

  useEffect(() => {
    const t = setTimeout(() => setI((i + 1) % n), 3500);
    return () => clearTimeout(t);
  }, [i, n]);

  return (
    <div className="min-w-0">
      <div className="flex items-center gap-2">
        <button onClick={() => geser(-1)} aria-label="Sebelumnya" className="text-4xl">&#8249;</button>
        <div className="flex-1 overflow-hidden">
          <div className="flex transition-transform duration-700" style={{ transform: `translateX(-${i * 100}%)` }}>
            {foto.map((f) => (<img key={f} src={f} alt="" className="h-64 w-full shrink-0 object-cover" />))}
          </div>
        </div>
        <button onClick={() => geser(1)} aria-label="Berikutnya" className="text-4xl">&#8250;</button>
      </div>
      <div className="mt-4 flex flex-wrap justify-center gap-2">
        {foto.map((f, k) => (<button key={f} onClick={() => setI(k)} aria-label={`Foto ${k + 1}`} className={`h-1.5 w-1.5 rounded-full ${k === i ? "bg-slate-800" : "bg-slate-300"}`} />))}
      </div>
    </div>
  );
}